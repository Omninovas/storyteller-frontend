import React, { useCallback, useEffect, useState } from "react";
import {
  faBarsStaggered,
  faEdit,
  faEye,
  faMemo,
  faMemoCircleInfo,
  faMessages,
  faRightLeft,
  faTrash,
  faWaveformLines,
} from "@fortawesome/pro-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Panel from "components/common/Panel/Panel";
import { Link } from "react-router-dom";
import { SessionSubscriptionsWrapper } from "@storyteller/components/src/session/SessionSubscriptionsWrapper";
import PageHeaderModelView from "components/layout/PageHeaderModelView/PageHeaderModelView";
import { CommentComponent } from "v2/view/_common/comments/CommentComponent";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { RatingButtons } from "v2/view/_common/ratings/RatingButtons";
import { RatingStats } from "v2/view/_common/ratings/RatingStats";
import ShareButton from "components/common/ShareButton/ShareButton";
import PageContainer from "components/common/PageContainer/PageContainer";
import { VcModelListSearch } from "../vc_model_list/components/VcModelListSearchComponent";
import {
  ListVoiceConversionModels,
  VoiceConversionModelListItem,
} from "@storyteller/components/src/api/voice_conversion/ListVoiceConversionModels";
import {
  FrontendInferenceJobType,
  InferenceJob,
} from "@storyteller/components/src/jobs/InferenceJob";
import LoadingIcon from "components/common/FileActions/LoadingIcon";
import { SessionVoiceConversionResultsList } from "v2/view/_common/SessionVoiceConversionResultsList";
import PitchEstimateMethodComponent from "../vc_model_list/components/PitchEstimateMethodComponent";
import PitchShiftComponent from "../vc_model_list/components/PitchShiftComponent";
import RecordComponent from "../vc_model_list/components/RecordComponent";
import UploadComponent from "../vc_model_list/components/UploadComponent";
import { v4 as uuidv4 } from "uuid";
import {
  EnqueueVoiceConversion,
  EnqueueVoiceConversionFrequencyMethod,
  EnqueueVoiceConversionIsSuccess,
  EnqueueVoiceConversionRequest,
} from "@storyteller/components/src/api/voice_conversion/EnqueueVoiceConversion";
import { Analytics } from "common/Analytics";
import { usePrefixedDocumentTitle } from "common/UsePrefixedDocumentTitle";
import MenuToggle from "components/layout/SideNav/MenuToggle";

interface VcModelViewPageProps {
  sessionWrapper: SessionWrapper;
  sessionSubscriptionsWrapper: SessionSubscriptionsWrapper;

  voiceConversionModels: Array<VoiceConversionModelListItem>;
  setVoiceConversionModels: (
    ttsVoices: Array<VoiceConversionModelListItem>
  ) => void;

  maybeSelectedVoiceConversionModel?: VoiceConversionModelListItem;
  setMaybeSelectedVoiceConversionModel: (
    maybeSelectedVoiceConversionModel: VoiceConversionModelListItem
  ) => void;

  enqueueInferenceJob: (
    jobToken: string,
    frontendInferenceJobType: FrontendInferenceJobType
  ) => void;
  inferenceJobs: Array<InferenceJob>;
  inferenceJobsByCategory: Map<FrontendInferenceJobType, Array<InferenceJob>>;
}

export default function VcModelViewPage(props: VcModelViewPageProps) {
  usePrefixedDocumentTitle("Voice to Voice");

  const [convertLoading, setConvertLoading] = useState(false);
  const [canConvert, setCanConvert] = useState(false);

  const [mediaUploadToken, setMediaUploadToken] = useState<string | undefined>(
    undefined
  );

  const [convertIdempotencyToken, setConvertIdempotencyToken] = useState(
    uuidv4()
  );

  const [autoConvertF0, setAutoConvertF0] = useState(false);

  const [maybeF0MethodOverride, setMaybeF0MethodOverride] = useState<
    EnqueueVoiceConversionFrequencyMethod | undefined
  >(undefined);

  const [semitones, setSemitones] = useState(0);

  // NB: Something of a UI hack here.
  // The 3rd party microphone component doesn't let you clear it, so we emulate form clearing
  // with this variable.
  const [formIsCleared, setFormIsCleared] = useState(false);

  let {
    setVoiceConversionModels,
    voiceConversionModels,
    maybeSelectedVoiceConversionModel,
    setMaybeSelectedVoiceConversionModel,
  } = props;

  const vcModelsLoaded = voiceConversionModels.length > 0;

  const listModels = useCallback(async () => {
    if (vcModelsLoaded) {
      return; // Already queried.
    }
    const models = await ListVoiceConversionModels();
    if (models) {
      setVoiceConversionModels(models);
      if (!maybeSelectedVoiceConversionModel && models.length > 0) {
        let model = models[0];
        const featuredModels = models.filter((m) => m.is_front_page_featured);
        if (featuredModels.length > 0) {
          // Random featured model
          model =
            featuredModels[Math.floor(Math.random() * featuredModels.length)];
        }
        setMaybeSelectedVoiceConversionModel(model);
      }
    }
  }, [
    setVoiceConversionModels,
    maybeSelectedVoiceConversionModel,
    setMaybeSelectedVoiceConversionModel,
    vcModelsLoaded,
  ]);

  useEffect(() => {
    listModels();
  }, [listModels]);

  const changeConvertIdempotencyToken = () => {
    setConvertIdempotencyToken(uuidv4());
  };

  const interceptModelChange = (
    maybeSelectedVoiceConversionModel: VoiceConversionModelListItem
  ) => {
    if (
      maybeSelectedVoiceConversionModel !==
      props.maybeSelectedVoiceConversionModel
    ) {
      changeConvertIdempotencyToken();
    }
    props.setMaybeSelectedVoiceConversionModel(
      maybeSelectedVoiceConversionModel
    );
  };

  const handleVoiceConversion = async () => {
    if (
      props.maybeSelectedVoiceConversionModel === undefined ||
      mediaUploadToken === undefined
    ) {
      return;
    }

    setConvertLoading(true);

    let request: EnqueueVoiceConversionRequest = {
      uuid_idempotency_token: convertIdempotencyToken,
      voice_conversion_model_token:
        props.maybeSelectedVoiceConversionModel.token,
      source_media_upload_token: mediaUploadToken,
    };

    if (semitones !== 0) {
      request.transpose = semitones;
    }

    if (maybeF0MethodOverride !== undefined) {
      request.override_f0_method = maybeF0MethodOverride;
    }

    if (autoConvertF0) {
      request.auto_predict_f0 = true;
    }

    Analytics.voiceConversionGenerate(
      props.maybeSelectedVoiceConversionModel.token
    );

    let result = await EnqueueVoiceConversion(request);

    if (EnqueueVoiceConversionIsSuccess(result)) {
      props.enqueueInferenceJob(
        result.inference_job_token,
        FrontendInferenceJobType.VoiceConversion
      );
    }

    setConvertLoading(false);
  };

  const handleFormSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
  };

  const handlePitchChange = (value: any) => {
    setSemitones(value);
    changeConvertIdempotencyToken();
  };

  const handlePitchMethodChange = (value: any) => {
    setMaybeF0MethodOverride(value);
    changeConvertIdempotencyToken();
  };

  const handleAutoF0Change = (ev: React.FormEvent<HTMLInputElement>) => {
    const value = (ev.target as HTMLInputElement).checked;
    setAutoConvertF0(value);
    changeConvertIdempotencyToken();
  };

  const speakButtonClass = convertLoading
    ? "btn btn-primary w-100 disabled"
    : "btn btn-primary w-100";

  const enableConvertButton =
    canConvert &&
    mediaUploadToken !== undefined &&
    props.maybeSelectedVoiceConversionModel !== undefined;

  let title: string = `Voice to Voice - ${
    maybeSelectedVoiceConversionModel?.title || "Loading..."
  }`;

  let modelCreatorLink = <Link to="">Creator Name</Link>;
  let modelTitle: string =
    `${maybeSelectedVoiceConversionModel?.title || "Loading..."}` ||
    "Model name";
  let modelDescription = "This is a description of the model";
  let modelUseCount = 10000;
  let modelLanguage = "English";
  let modelType: string =
    `${maybeSelectedVoiceConversionModel?.model_type || "Loading..."}` ||
    "Model type";
  let modelUploadDate = "2021-09-10T06:15:04Z";
  let modelVisibility = (
    <div>
      <FontAwesomeIcon icon={faEye} className="me-2" />
      Public
    </div>
  );
  let modelCreatorBanned = "good standing";
  let modelCreationIp = "0.0.0.0.0";
  let modelUpdateIp = "0.0.0.0.0";
  let frontPageFeatured = "no";
  let moderatorDeletedAt = "not deleted";
  let userDeletedAt = "not deleted";

  const voiceDetails = [
    { label: "Creator", value: modelCreatorLink },
    { label: "Title", value: modelTitle },
    { label: "Use count", value: modelUseCount },
    { label: "Spoken language", value: modelLanguage },
    { label: "Model type", value: modelType },
    { label: "Upload date (UTC)", value: modelUploadDate },
    { label: "Visibility", value: modelVisibility },
  ];

  const voiceDetailsModerator = [
    { label: "Creator is banned?", value: modelCreatorBanned },
    { label: "Creation IP address", value: modelCreationIp },
    { label: "Update IP address", value: modelUpdateIp },
    { label: "Mod deleted at (UTC)", value: moderatorDeletedAt },
    { label: "User deleted at (UTC)", value: userDeletedAt },
    { label: "Front page featured?", value: frontPageFeatured },
  ];

  let ratingButtons = <></>;
  if (props.sessionWrapper.isLoggedIn()) {
    ratingButtons = (
      <div className="me-3">
        <RatingButtons entity_type="v2v_model" entity_token="test" />
      </div>
    );
  }

  let ratingStats = (
    <RatingStats positive_votes={100} negative_votes={0} total_votes={100} />
  );

  const shareUrl = window.location.href;
  const shareButton = <ShareButton url={shareUrl} />;

  return (
    <div>
      <PageHeaderModelView
        title={title}
        ratingBtn={ratingButtons}
        ratingStats={ratingStats}
        extras={shareButton}
        search={
          <VcModelListSearch
            voiceConversionModels={props.voiceConversionModels}
            setVoiceConversionModels={props.setVoiceConversionModels}
            maybeSelectedVoiceConversionModel={
              props.maybeSelectedVoiceConversionModel
            }
            setMaybeSelectedVoiceConversionModel={interceptModelChange}
          />
        }
      />

      <Panel padding mb fw>
        <form className="w-100 d-flex flex-column" onSubmit={handleFormSubmit}>
          <div className="row gx-5 gy-5">
            <div className="col-12 col-lg-6 d-flex flex-column gap-4">
              <h4>
                <FontAwesomeIcon icon={faWaveformLines} className="me-3" />
                Use Voice
              </h4>
              <ul className="nav nav-tabs nav-vc" id="myTab" role="tablist">
                <li className="nav-item w-100" role="presentation">
                  <button
                    className="nav-link active w-100 pt-0"
                    id="prerecorded-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#prerecorded"
                    type="button"
                    role="tab"
                    aria-controls="prerecorded"
                    aria-selected="true"
                  >
                    Upload
                  </button>
                </li>
                <li className="nav-item w-100" role="presentation">
                  <button
                    className="nav-link w-100 pt-0"
                    id="recordaudio-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#recordaudio"
                    type="button"
                    role="tab"
                    aria-controls="recordaudio"
                    aria-selected="false"
                  >
                    Microphone
                  </button>
                </li>
              </ul>
              <div className="tab-content" id="myTabContent">
                <div
                  className="tab-pane fade show active"
                  id="prerecorded"
                  role="tabpanel"
                  aria-labelledby="prerecorded-tab"
                >
                  <div className="d-flex flex-column gap-4 h-100">
                    <div>
                      <label className="sub-title">Upload Input Audio</label>
                      <div className="d-flex flex-column gap-3 upload-component">
                        <UploadComponent
                          setMediaUploadToken={setMediaUploadToken}
                          formIsCleared={formIsCleared}
                          setFormIsCleared={setFormIsCleared}
                          setCanConvert={setCanConvert}
                          changeConvertIdempotencyToken={
                            changeConvertIdempotencyToken
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className="sub-title">Pitch Control</label>
                      <div className="d-flex flex-column gap-3">
                        <div>
                          <PitchEstimateMethodComponent
                            pitchMethod={maybeF0MethodOverride}
                            onMethodChange={handlePitchMethodChange}
                          />
                        </div>
                        <div>
                          <PitchShiftComponent
                            min={-36}
                            max={36}
                            step={1}
                            value={semitones}
                            onPitchChange={handlePitchChange}
                          />
                        </div>
                        <div className="form-check">
                          <input
                            id="autoF0Checkbox"
                            className="form-check-input"
                            type="checkbox"
                            checked={autoConvertF0}
                            onChange={handleAutoF0Change}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="autoF0Checkbox"
                          >
                            Auto F0 (off for singing, on for speech)
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="sub-title">Convert Audio</label>

                      <div className="d-flex gap-3">
                        <button
                          className={speakButtonClass}
                          onClick={handleVoiceConversion}
                          type="submit"
                          disabled={!enableConvertButton}
                        >
                          <FontAwesomeIcon
                            icon={faRightLeft}
                            className="me-2"
                          />
                          Convert
                          {convertLoading && <LoadingIcon />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="recordaudio"
                  role="tabpanel"
                  aria-labelledby="recordaudio-tab"
                >
                  <div className="d-flex flex-column gap-4 h-100">
                    <div>
                      <label className="sub-title">Record Audio</label>
                      <div className="d-flex flex-column gap-3 upload-component">
                        <RecordComponent
                          setMediaUploadToken={setMediaUploadToken}
                          formIsCleared={formIsCleared}
                          setFormIsCleared={setFormIsCleared}
                          setCanConvert={setCanConvert}
                          changeConvertIdempotencyToken={
                            changeConvertIdempotencyToken
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className="sub-title">Pitch Control</label>
                      <div className="d-flex flex-column gap-3">
                        <div>
                          <PitchEstimateMethodComponent
                            pitchMethod={maybeF0MethodOverride}
                            onMethodChange={handlePitchMethodChange}
                          />
                        </div>
                        <div>
                          <PitchShiftComponent
                            min={-36}
                            max={36}
                            step={1}
                            value={semitones}
                            onPitchChange={handlePitchChange}
                          />
                        </div>
                        <div className="form-check">
                          <input
                            id="autoF0CheckboxMic"
                            className="form-check-input"
                            type="checkbox"
                            checked={autoConvertF0}
                            onChange={handleAutoF0Change}
                          />
                          <label
                            className="form-check-label"
                            htmlFor="autoF0CheckboxMic"
                          >
                            Auto F0 (off for singing, on for speech)
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="sub-title">Convert Audio</label>

                      <div className="d-flex gap-3">
                        <button
                          className={speakButtonClass}
                          onClick={handleVoiceConversion}
                          type="submit"
                          disabled={!enableConvertButton}
                        >
                          <FontAwesomeIcon
                            icon={faRightLeft}
                            className="me-2"
                          />
                          Convert
                          {convertLoading && <LoadingIcon />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="d-flex flex-column gap-3">
                <h4 className="text-center text-lg-start">
                  <FontAwesomeIcon icon={faBarsStaggered} className="me-3" />
                  Session V2V Results
                </h4>
                <div className="d-flex flex-column gap-3 session-tts-section session-vc-section">
                  <SessionVoiceConversionResultsList
                    inferenceJobs={
                      props.inferenceJobsByCategory.get(
                        FrontendInferenceJobType.VoiceConversion
                      )!
                    }
                    sessionSubscriptionsWrapper={
                      props.sessionSubscriptionsWrapper
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      </Panel>

      {modelDescription && (
        <Panel padding mb fw>
          <h4 className="mb-4">
            <FontAwesomeIcon icon={faMemo} className="me-3" />
            Description
          </h4>
          <p>{modelDescription}</p>
        </Panel>
      )}

      <Panel padding mb fw>
        <h4 className="mb-4">
          <FontAwesomeIcon icon={faMemoCircleInfo} className="me-3" />
          Voice Model Details
        </h4>
        <table className="table">
          <tbody>
            {voiceDetails.map((item, index) => (
              <tr key={index}>
                <th scope="row" className="fw-semibold">
                  {item.label}
                </th>
                <td>{item.value}</td>
              </tr>
            ))}
            {props.sessionWrapper.canBanUsers() &&
              voiceDetailsModerator.map((item, index) => (
                <tr key={index}>
                  <th scope="row" className="fw-semibold">
                    {item.label}
                  </th>
                  <td>{item.value}</td>
                </tr>
              ))}
          </tbody>
        </table>

        {props.sessionWrapper.canBanUsers() && (
          <div className="d-flex flex-column flex-md-row gap-3 mt-5">
            <Link className={"btn btn-secondary w-100"} to="">
              <FontAwesomeIcon icon={faEdit} className="me-2" />
              Edit Model Details
            </Link>
            <Link className="btn btn-destructive w-100" to="">
              <FontAwesomeIcon icon={faTrash} className="me-2" />
              Delete Model
            </Link>
          </div>
        )}
      </Panel>

      <Panel padding fw>
        <h4 className="mb-4">
          <FontAwesomeIcon icon={faMessages} className="me-3" />
          Comments
        </h4>
        <CommentComponent
          entityType="user"
          entityToken="test"
          sessionWrapper={props.sessionWrapper}
        />
      </Panel>
    </div>
  );
}

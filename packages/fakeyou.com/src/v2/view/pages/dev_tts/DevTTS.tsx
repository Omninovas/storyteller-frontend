import React, { useEffect, useState } from "react";
import { Link, useHistory, useParams } from "react-router-dom";
import { MediaBrowser } from "components/modals";
import { CardBadge } from "components/entities";
import {
  Button,
  Container,
  Label,
  Panel,
  TextArea,
  WeightCoverImage,
} from "components/common";
import {
  useDebounce,
  useInferenceJobs,
  useModal,
  // useSession,
  useWeightFetch,
} from "hooks";
import { BucketConfig } from "@storyteller/components/src/api/BucketConfig";
import { Weight } from "@storyteller/components/src/api/weights/GetWeight";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBell,
  faChevronRight,
  faDeleteLeft,
  faWaveformLines,
} from "@fortawesome/pro-solid-svg-icons";
import "./DevTTS.scss";
import { FeaturedVoice } from "./FeaturedVoice";
import { SessionTtsInferenceResultList } from "v2/view/_common/SessionTtsInferenceResultsList";
import StorytellerStudioCTA from "components/common/StorytellerStudioCTA";
import { usePrefixedDocumentTitle } from "common/UsePrefixedDocumentTitle";
import {
  GenerateTtsAudio,
  GenerateTtsAudioRequest,
  GenerateTtsAudioResponse,
  GenerateTtsAudioIsOk,
} from "@storyteller/components/src/api/tts/GenerateTtsAudio";
import { v4 as uuidv4 } from "uuid";
import moment from "moment";
import { WeightType } from "@storyteller/components/src/api/_common/enums";
import useWeightTypeInfo from "hooks/useWeightTypeInfo";
import { WeightCategory } from "@storyteller/components/src/api/_common/enums/WeightCategory";
import DataTable from "components/common/DataTable";
import { FrontendInferenceJobType } from "@storyteller/components/src/jobs/InferenceJob";
import LoadingSpinner from "components/common/LoadingSpinner";
import { CommentComponent } from "v2/view/_common/comments/CommentComponent";

interface Props {
  sessionSubscriptionsWrapper: any;
}

export default function DevTTS({ sessionSubscriptionsWrapper }: Props) {
  const { enqueueInferenceJob } = useInferenceJobs();
  const { modalState, open } = useModal();
  const [search, searchSet] = useState("");
  const [updated, updatedSet] = useState(false);
  const [selectedVoice, selectedVoiceSet] = useState<Weight | undefined>();
  const [text, textSet] = useState("");
  const bucketConfig = new BucketConfig();
  const preview = selectedVoice?.cover_image
    ?.maybe_cover_image_public_bucket_path
    ? bucketConfig.getCdnUrl(
        selectedVoice?.cover_image?.maybe_cover_image_public_bucket_path
      )
    : "/images/avatars/default-pfp.png";
  const textChange = ({ target }: { target: any }) => {
    textSet(target.value);
  };
  const [isGenerating, setIsGenerating] = useState(false);
  usePrefixedDocumentTitle(
    selectedVoice
      ? selectedVoice.title + " Text to Speech"
      : "FakeYou. Deep Fake Text to Speech."
  );
  //Selected Weight Details
  const { weight_token } = useParams<{ weight_token: string }>();
  // const { canEditTtsModel, canBanUsers, user } = useSession();
  const history = useHistory();
  const fetchedWeight = useWeightFetch({
    token: weight_token,
  });
  const { data: weight, isLoading: isLoadingVoiceDetails } = fetchedWeight;
  const dateUpdated = moment(weight?.updated_at || "").format("LLL");
  const dateCreated = moment(weight?.created_at || "").format("LLL");

  const weightTypeInfo = useWeightTypeInfo(
    weight?.weight_type || WeightType.NONE
  );
  const {
    label: weightType,
    color: weightTagColor,
    fullLabel: weightTypeFull,
  } = weightTypeInfo;

  const weightCategoryMap: Record<WeightCategory, { weightCategory: string }> =
    {
      [WeightCategory.TTS]: { weightCategory: "Text to Speech" },
      [WeightCategory.VC]: { weightCategory: "Voice to Voice" },
      [WeightCategory.SD]: { weightCategory: "Image Generation" },
      [WeightCategory.ZS]: { weightCategory: "Voice Designer" },
      [WeightCategory.VOCODER]: { weightCategory: "Vocoder" },
      [WeightCategory.WF]: { weightCategory: "Workflow Config" },
    };

  let weightCategory = "none";
  if (weight?.weight_category !== undefined) {
    weightCategory =
      weightCategoryMap[weight.weight_category]?.weightCategory || "none";
  }

  const [voiceDetails, setVoiceDetails] = useState([
    { property: "Type", value: WeightType.NONE },
    { property: "Category", value: "none" },
    { property: "Visibility", value: "" },
    { property: "Created at", value: "" },
    { property: "Updated at", value: "" },
  ]);

  // Load selected voice and update details when URL token changes
  useEffect(() => {
    if (weight) {
      selectedVoiceSet(weight);
      setVoiceDetails([
        { property: "Type", value: weightTypeFull || WeightType.NONE },
        { property: "Category", value: weightCategory },
        {
          property: "Visibility",
          value: weight?.creator_set_visibility || "",
        },
        { property: "Created at", value: dateCreated || "" },
        { property: "Updated at", value: dateUpdated || "" },
      ]);
    }
  }, [weight, weightTypeFull, weightCategory, dateCreated, dateUpdated]);

  // Update URL when selected voice changes
  useEffect(() => {
    if (selectedVoice && selectedVoice.weight_token !== weight_token) {
      history.push(`/dev-tts/${selectedVoice.weight_token}`);
    }
  }, [selectedVoice, weight_token, history]);

  const searchChange =
    (setUpdate = true) =>
    ({ target }: { target: any }) => {
      if (setUpdate) updatedSet(true);
      searchSet(target.value);
    };

  useDebounce({
    blocked: !(updated && !modalState && search),
    onTimeout: () => {
      updatedSet(false);
      open({
        component: MediaBrowser,
        props: {
          onSelect: (weight: any) => selectedVoiceSet(weight),
          inputMode: 3,
          onSearchChange: searchChange(false),
          search,
        },
      });
    },
  });

  const openModal = () => {
    open({
      component: MediaBrowser,
      props: {
        onSelect: (weight: any) => selectedVoiceSet(weight),
        inputMode: 3,
        onSearchChange: searchChange(false),
        search,
        accept: ["tts"],
        title: "Select a Voice",
      },
    });
  };

  const featuredVoiceTokens = [
    "weight_31ewdsvev9bttgb4eg7zy7mj5",
    "weight_b8rncypy7gw6nb0wthnwe2kk4",
    "weight_3k28fws0v6r1ke3p0w0vw48gm",
    "weight_0f762jdzgsy1dhpb86qxy4ssm",
    "weight_1ptwk6pa8krh3ykfr7rztf3pz",
    "weight_b8rncypy7gw6nb0wthnwe2kk4",
    "weight_3k28fws0v6r1ke3p0w0vw48gm",
    "weight_0f762jdzgsy1dhpb86qxy4ssm",
  ];

  const handleSpeak = async () => {
    if (!selectedVoice || !text) return;

    setIsGenerating(true);

    const request: GenerateTtsAudioRequest = {
      uuid_idempotency_token: uuidv4(),
      tts_model_token: selectedVoice.weight_token,
      inference_text: text,
    };

    try {
      const response: GenerateTtsAudioResponse =
        await GenerateTtsAudio(request);
      if (GenerateTtsAudioIsOk(response)) {
        console.log("TTS queued successfully:", response.inference_job_token);
        enqueueInferenceJob(
          response.inference_job_token,
          FrontendInferenceJobType.TextToSpeech
        );
        setIsGenerating(false);
      } else {
        console.error("Error queuing TTS:", response.error);
        setIsGenerating(false);
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      setIsGenerating(false);
    }
  };

  return (
    <>
      <Container type="panel" className="mt-3 mt-lg-5">
        <Panel padding={true}>
          <h1 className="fw-bold mb-1">
            {/* <FontAwesomeIcon icon={faWaveformLines} className="me-3 fs-2" /> */}
            {selectedVoice
              ? selectedVoice.title + " Text to Speech"
              : "Text to Speech"}
          </h1>
          <p className="mb-4 opacity-75 fw-medium">
            {selectedVoice
              ? "Start typing to make this character speak!"
              : "Make your favorite characters speak!"}
          </p>

          <div className="d-flex flex-column gap-4">
            <div className="fy-featured-voices-section d-none d-lg-block">
              <h5 className="fw-bold">Featured Voices</h5>
              <div className="row g-3">
                {featuredVoiceTokens.map(token => (
                  <FeaturedVoice
                    key={token}
                    token={token}
                    onClick={selectedVoiceSet}
                  />
                ))}
              </div>
            </div>

            <div className="row">
              <div className="d-flex flex-column gap-3 col-12 col-lg-6">
                <div>
                  <div className="d-flex align-items-center">
                    {!selectedVoice && !weight_token && (
                      <div className="mb-2">
                        <div className="focus-point" />
                      </div>
                    )}

                    <div className="d-flex gap-2 align-items-center w-100">
                      <div className="flex-grow-1">
                        <Label
                          label={`${
                            selectedVoice && weight_token
                              ? "Selected Voice"
                              : "Select a Voice"
                          }`}
                        />
                      </div>
                      {selectedVoice && (
                        <Button
                          icon={faBell}
                          variant="link"
                          label="Notify me when this voice improves"
                          className="fs-7"
                        />
                      )}
                    </div>
                  </div>

                  <div className="fy-weight-picker-preview" onClick={openModal}>
                    <WeightCoverImage
                      {...{ src: preview, height: 80, width: 80 }}
                    />
                    <div className="d-flex flex-column justify-content-center flex-grow-1">
                      <h6 className="mb-1 fw-semibold d-flex gap-2 align-items-center">
                        <div>{selectedVoice?.title || "No Voice Selected"}</div>

                        {selectedVoice?.weight_type && (
                          <CardBadge
                            className={`fy-entity-type-${
                              selectedVoice?.weight_type || ""
                            }`}
                            label={weightType || ""}
                            small={true}
                            color={weightTagColor || ""}
                          />
                        )}
                      </h6>
                      {selectedVoice ? (
                        <span className="fs-7 d-flex gap-1 flex-column flex-lg-row">
                          <div className="d-flex gap-1">
                            by
                            <Link
                              className="fw-medium"
                              to={`/profile/${
                                selectedVoice?.creator?.username || ""
                              }`}
                              onClick={e => e.stopPropagation()}
                            >
                              {" " + selectedVoice?.creator?.display_name || ""}
                            </Link>
                          </div>

                          {/* <span className="opacity-25">|</span>
                          <span>English</span> */}
                          <div className="d-flex gap-1 align-items-center">
                            <span className="d-none d-lg-block px-1 opacity-50">
                              |
                            </span>
                            <Link
                              to={`/weight/${selectedVoice.weight_token}`}
                              className="fw-medium"
                              onClick={e => e.stopPropagation()}
                            >
                              View voice details
                              <FontAwesomeIcon
                                icon={faArrowRight}
                                className="ms-2"
                              />
                            </Link>
                          </div>
                        </span>
                      ) : (
                        <span className="fs-7 opacity-75">
                          Click to select a voice
                        </span>
                      )}
                    </div>
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="fs-5 me-2"
                    />
                  </div>
                </div>
                <TextArea
                  label="Enter Text"
                  onChange={textChange}
                  value={text}
                  rows={5}
                  placeholder={`Enter the text you want ${
                    selectedVoice ? selectedVoice.title : "your character"
                  } to say...`}
                  resize={false}
                />
                <div className="d-flex justify-content-end gap-2">
                  <Button
                    icon={faDeleteLeft}
                    label="Clear"
                    disabled={!text}
                    variant="secondary"
                    onClick={() => textSet("")}
                  />
                  <Button
                    icon={faWaveformLines}
                    label="Speak"
                    onClick={handleSpeak}
                    disabled={!selectedVoice || !text}
                    isLoading={isGenerating}
                  />
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="d-flex flex-column">
                  <Label label="Output" />
                  <div className="d-flex flex-column session-tts-section">
                    <SessionTtsInferenceResultList
                      sessionSubscriptionsWrapper={sessionSubscriptionsWrapper}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Panel>

        {weight_token && (
          <Panel padding={true} className="mt-5">
            <div className="row">
              <div className="col-12 col-lg-6">
                <div className="d-flex flex-column gap-4">
                  <div>
                    <h5 className="fw-bold">Description</h5>
                    {!isLoadingVoiceDetails ? (
                      <>
                        {weight?.description_rendered_html ? (
                          <p
                            className="fs-7"
                            dangerouslySetInnerHTML={{
                              __html: weight.description_rendered_html || "",
                            }}
                          />
                        ) : (
                          <div className="opacity-50">
                            This voice has no description.
                          </div>
                        )}
                      </>
                    ) : (
                      <LoadingSpinner />
                    )}
                  </div>
                  <div>
                    <h5 className="fw-bold mb-3">Comments</h5>
                    {!isLoadingVoiceDetails ? (
                      <>
                        {weight && (
                          <CommentComponent
                            entityType="model_weight"
                            entityToken={weight.weight_token}
                          />
                        )}
                      </>
                    ) : (
                      <LoadingSpinner />
                    )}
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <h5 className="fw-bold mb-3">Voice Details</h5>
                {!isLoadingVoiceDetails ? (
                  <DataTable
                    data={voiceDetails}
                    key={weight_token + "_details"}
                  />
                ) : (
                  <LoadingSpinner />
                )}
              </div>
            </div>
          </Panel>
        )}
      </Container>

      <Container type="panel" className="py-5 mt-5 d-flex flex-column gap-5">
        {/* <MentionsSection /> */}
        <StorytellerStudioCTA />.
      </Container>
    </>
  );
}

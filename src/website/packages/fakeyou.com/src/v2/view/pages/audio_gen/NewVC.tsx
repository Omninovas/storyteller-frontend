import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MediaBrowser } from "components/modals";
import { CardBadge } from "components/entities";
import { Button, Container, Input, Label, Panel } from "components/common";
import { useDebounce, useInferenceJobs, useModal } from "hooks";
import { BucketConfig } from "@storyteller/components/src/api/BucketConfig";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDeleteLeft,
  faSearch,
  faWaveformLines,
  faXmark,
} from "@fortawesome/pro-solid-svg-icons";
import "./AudioGen.scss";
import { FeaturedVoice } from "./FeaturedVoice";
import { SessionTtsInferenceResultList } from "v2/view/_common/SessionTtsInferenceResultsList";
import { usePrefixedDocumentTitle } from "common/UsePrefixedDocumentTitle";
import {
  EnqueueVoiceConversion,
  EnqueueVoiceConversionFrequencyMethod,
  EnqueueVoiceConversionIsSuccess,
  EnqueueVoiceConversionRequest,
  EnqueueVoiceConversionResponse,
} from "@storyteller/components/src/api/voice_conversion/EnqueueVoiceConversion";
import { v4 as uuidv4 } from "uuid";
import { WeightType } from "@storyteller/components/src/api/_common/enums";
import useWeightTypeInfo from "hooks/useWeightTypeInfo";
import { FrontendInferenceJobType } from "@storyteller/components/src/jobs/InferenceJob";
import { isMobile } from "react-device-detect";
import { useVcStore } from "hooks";
import ExploreTts from "./ExploreTts";
import { AITools } from "components/marketing";
import VoicePickerPreview from "./VoicePickerPreview";

interface Props {
  sessionSubscriptionsWrapper: any;
}

export default function NewVC({ sessionSubscriptionsWrapper }: Props) {
  const { enqueueInferenceJob } = useInferenceJobs();
  const { modalState, open, close } = useModal();
  const [search, searchSet] = useState("");
  const [updated, updatedSet] = useState(false);
  const {
    selectedVoice,
    setSelectedVoice,
    mediaUploadToken,
    setMediaUploadToken,
    semitones,
    setSemitones,
    autoConvertF0,
    setAutoConvertF0,
  } = useVcStore();
  const [maybeF0MethodOverride, setMaybeF0MethodOverride] =
    useState<EnqueueVoiceConversionFrequencyMethod>(
      EnqueueVoiceConversionFrequencyMethod.Rmvpe
    );
  const bucketConfig = new BucketConfig();
  const preview = selectedVoice?.cover_image
    ?.maybe_cover_image_public_bucket_path
    ? bucketConfig.getCdnUrl(
        selectedVoice?.cover_image?.maybe_cover_image_public_bucket_path
      )
    : "/images/avatars/default-pfp.png";

  const [isGenerating, setIsGenerating] = useState(false);
  usePrefixedDocumentTitle("FakeYou. Deep Fake Text to Speech.");

  const weightTypeInfo = useWeightTypeInfo(
    selectedVoice?.weight_type || WeightType.NONE
  );
  const { label: weightType, color: weightTagColor } = weightTypeInfo;

  const searchChange =
    (setUpdate = true) =>
    ({ target }: { target: any }) => {
      if (setUpdate) updatedSet(true);
      searchSet(target.value);
    };

  const handleResultSelect = (data: any) => {
    setSelectedVoice(data);
    close();
  };

  const mediaBrowserProps = {
    onSelect: (weight: any) => setSelectedVoice(weight),
    inputMode: 3,
    onSearchChange: searchChange(false),
    search,
    emptyContent: <ExploreTts onResultSelect={handleResultSelect} />,
    showFilters: false,
    showPagination: false,
  };

  useDebounce({
    blocked: !(updated && !modalState && search),
    onTimeout: () => {
      updatedSet(false);
      open({
        component: MediaBrowser,
        props: mediaBrowserProps,
      });
    },
  });

  const openModal = () => {
    open({
      component: MediaBrowser,
      props: mediaBrowserProps,
    });
  };

  const featuredVoiceTokens = [
    "weight_aaq74t6as5wgqvgqwheesv191",
    "weight_ycxe10b37a04wn5gen9srm86q",
    "weight_r0f26jm0g4bsbawhdh3zk7d04",
    "weight_x0c5a09bmndmyq05asj69k2nn",
  ];

  const handleConvert = async () => {
    if (!selectedVoice || !mediaUploadToken) return;

    setIsGenerating(true);

    const request: EnqueueVoiceConversionRequest = {
      uuid_idempotency_token: uuidv4(),
      voice_conversion_model_token: selectedVoice.weight_token,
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

    try {
      const response: EnqueueVoiceConversionResponse =
        await EnqueueVoiceConversion(request);
      if (EnqueueVoiceConversionIsSuccess(response)) {
        console.log("VC queued successfully:", response.inference_job_token);
        enqueueInferenceJob(
          response.inference_job_token,
          FrontendInferenceJobType.TextToSpeech
        );
        setIsGenerating(false);
      } else {
        console.error("Error queuing VC:", "failed to enqueue");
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
          <h1 className="fw-bold fs-1 mb-0">Voice to Voice</h1>
          <p className="mb-4 opacity-75 fw-medium">
            Transform one person's voice into another’s.
          </p>

          <div className="d-flex flex-column gap-3">
            <div className="fy-featured-voices-section d-none d-lg-block">
              <h5 className="fw-bold">Featured Voices</h5>
              <div className="row g-3">
                {featuredVoiceTokens.map(token => (
                  <FeaturedVoice
                    key={token}
                    token={token}
                    onClick={setSelectedVoice}
                  />
                ))}
              </div>
            </div>

            <div>
              <Label label="Search for a Voice" />
              <div className="position-relative">
                <Input
                  autoFocus={isMobile ? false : selectedVoice ? false : true}
                  icon={faSearch}
                  placeholder={"Search from 3500+ voices"}
                  onChange={searchChange()}
                  value={search}
                />
                {search && (
                  <FontAwesomeIcon
                    icon={faXmark}
                    className="position-absolute opacity-75 fs-5"
                    style={{
                      right: "1rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                    }}
                    onClick={() => searchSet("")}
                  />
                )}
              </div>
            </div>

            <div>
              <div className="d-flex align-items-center">
                {!selectedVoice && (
                  <div className="mb-2">
                    <div className="focus-point" />
                  </div>
                )}

                <div className="d-flex gap-2 align-items-center w-100">
                  <div className="flex-grow-1">
                    <Label
                      label={`${
                        selectedVoice ? "Selected Voice" : "Select a Voice"
                      }`}
                    />
                  </div>

                  {/* Commented out notify voice improvement for now */}
                  {/* <div className="d-flex gap-2">
                    {selectedVoice && (
                      <Button
                        icon={faBell}
                        variant="link"
                        label="Notify me when this voice improves"
                        className="fs-7"
                      />
                    )}
                  </div> */}
                </div>
              </div>

              <VoicePickerPreview
                selectedVoice={selectedVoice}
                openModal={openModal}
              />
            </div>

            <div className="row">
              <div className="d-flex flex-column gap-3 col-12 col-lg-6">
                <div>Table</div>
                <div className="d-flex justify-content-end gap-2">
                  <Button
                    icon={faDeleteLeft}
                    label="Clear"
                    disabled={!mediaUploadToken}
                    variant="secondary"
                    onClick={() => {}}
                  />
                  <Button
                    icon={faWaveformLines}
                    label="Convert"
                    onClick={handleConvert}
                    disabled={!selectedVoice || !mediaUploadToken}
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
      </Container>

      <Container type="panel" className="pt-5 mt-5">
        <Panel clear={true}>
          <h2 className="fw-bold mb-3">Try our other AI tools</h2>
          <AITools />
        </Panel>
        {/* <MentionsSection /> */}
        {/* <StorytellerStudioCTA /> */}
      </Container>
    </>
  );
}

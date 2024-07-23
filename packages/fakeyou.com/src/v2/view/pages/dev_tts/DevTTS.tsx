import React, { useState } from "react";
import { Link } from "react-router-dom";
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
import { useDebounce, useModal } from "hooks";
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

interface Props {
  sessionSubscriptionsWrapper: any;
}

export default function DevTTS({ sessionSubscriptionsWrapper }: Props) {
  usePrefixedDocumentTitle("FakeYou. Deep Fake Text to Speech.");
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
    "weight_31ewdsvev9bttgb4eg7zy7mj5",
    "weight_b8rncypy7gw6nb0wthnwe2kk4",
    "weight_3k28fws0v6r1ke3p0w0vw48gm",
    "weight_0f762jdzgsy1dhpb86qxy4ssm",
  ];

  return (
    <>
      <Container type="panel" className="mt-3 mt-lg-5">
        <Panel padding={true}>
          <h1 className="fw-bold mb-1">
            {/* <FontAwesomeIcon icon={faWaveformLines} className="me-3 fs-2" /> */}
            Text to Speech
          </h1>
          <p className="mb-4 opacity-75 fw-medium">
            Make your favorite characters speak!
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
                      <h6
                        className="mb-1 fw-semibold d-flex gap-2 align-items-center"
                        style={{ fontSize: "17px" }}
                      >
                        {selectedVoice?.title || "No Voice Selected"}
                        {selectedVoice?.weight_type && (
                          <CardBadge
                            className={`fy-entity-type-${
                              selectedVoice?.weight_type || ""
                            }`}
                            label={selectedVoice?.weight_type || ""}
                            small={true}
                          />
                        )}
                      </h6>
                      {selectedVoice ? (
                        <span className="fs-7 d-flex gap-2">
                          <div>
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
                          <span className="opacity-50">|</span>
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
                    disabled={!selectedVoice}
                    variant="secondary"
                    onClick={() => textSet("")}
                  />
                  <Button
                    icon={faWaveformLines}
                    label="Speak"
                    disabled={!selectedVoice}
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

      <Container type="panel" className="py-5 mt-5 d-flex flex-column gap-5">
        {/* <MentionsSection /> */}
        <StorytellerStudioCTA />
      </Container>
    </>
  );
}

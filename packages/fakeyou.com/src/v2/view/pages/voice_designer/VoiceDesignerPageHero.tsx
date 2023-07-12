import React from "react";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { SessionSubscriptionsWrapper } from "@storyteller/components/src/session/SessionSubscriptionsWrapper";
import { Link } from "react-router-dom";
import { Trans } from "react-i18next";
import { t } from "i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faUser,
  faArrowRight,
  faWaveform,
} from "@fortawesome/pro-solid-svg-icons";
import { PageHeaderWithImage } from "../../_common/PageHeaderWithImage";

interface Props {
  sessionWrapper: SessionWrapper;
  sessionSubscriptionsWrapper: SessionSubscriptionsWrapper;
}

export function VoiceDesignerPageHero(props: Props) {
  let signUpButton = <></>;
  let viewPricingButton = <></>;
  let upgradeButton = <></>;
  let myProfileButton = <></>;

  if (!props.sessionWrapper.isLoggedIn()) {
    signUpButton = (
      <>
        <Link to="/">
          <button type="button" className="btn btn-primary w-100">
            {t("tts.TtsModelListPage.heroSection.buttons.signUp")}
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </button>
        </Link>
      </>
    );
    viewPricingButton = (
      <>
        <Link to="/">
          <button type="button" className="btn btn-secondary w-100">
            <FontAwesomeIcon icon={faStar} className="me-2" />
            {t("tts.TtsModelListPage.heroSection.buttons.viewPricing")}
          </button>
        </Link>
      </>
    );
  }

  if (props.sessionWrapper.isLoggedIn()) {
    let url = "/";
    myProfileButton = (
      <>
        <Link to={url}>
          <button type="button" className="btn btn-secondary w-100">
            <FontAwesomeIcon icon={faUser} className="me-2" />
            View my profile
          </button>
        </Link>
      </>
    );
    if (!props.sessionSubscriptionsWrapper.hasPaidFeatures()) {
      upgradeButton = (
        <>
          <Link to="/">
            <button type="button" className="btn btn-primary w-100">
              <FontAwesomeIcon icon={faStar} className="me-2" />
              Upgrade Plan
            </button>
          </Link>
        </>
      );
    }
  }

  const titleIcon = (
    <FontAwesomeIcon icon={faWaveform} className="me-3 me-lg-4" />
  );
  const title = <>Voice Designer</>;
  const subText = (
    <>
      <Trans i18nKey="tts.TtsModelListPage.heroSection.subtitle">
        Use FakeYou's deepfake tech to say stuff with your favorite characters.
      </Trans>
    </>
  );
  const actionButtons = (
    <>
      {upgradeButton}
      {signUpButton}
      {viewPricingButton}
      {myProfileButton}
    </>
  );

  const ttsImage = "/mascot/voice-designer.webp";

  return (
    <>
      <PageHeaderWithImage
        headerImage={ttsImage}
        titleIcon={titleIcon}
        title={title}
        subText={subText}
        showButtons={true}
        actionButtons={actionButtons}
      />
    </>
  );
}

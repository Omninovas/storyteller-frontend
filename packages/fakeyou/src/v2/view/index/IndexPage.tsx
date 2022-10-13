import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { container, item, panel } from "../../../data/animation";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { t } from "i18next";
<<<<<<< HEAD
<<<<<<< HEAD
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faDiscord, faTwitter } from "@fortawesome/free-brands-svg-icons";
=======
>>>>>>> 0da836a (updated links and buttons)
=======
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { faDiscord, faTwitter } from "@fortawesome/free-brands-svg-icons";
>>>>>>> 4d9eba9 (join community section)

interface Props {
  sessionWrapper: SessionWrapper;
}

function IndexPage(props: Props) {
  let signUpButton = <></>;

  if (!props.sessionWrapper.isLoggedIn()) {
    signUpButton = (
      <>
        <Link to="/signup">
          <button type="button" className="btn btn-primary w-100">
            {t("tts.TtsModelListPage.heroSection.buttons.signUp")}
          </button>
        </Link>
      </>
    );
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container my-5 text-center d-flex flex-column align-items-center">
        <div>
          <motion.h1
            className="display-4 fw-bold lh-1 mb-3 index-title zi-2"
            variants={item}
          >
            Text to Speech
            <br />& Voice Conversion
          </motion.h1>
        </div>
        <div>
          <motion.p className="lead mw-lead mb-3" variants={item}>
            Use FakeYou deep fake technology to say stuff with your favorite
            characters.
          </motion.p>
        </div>
        <motion.div
          className="d-flex flex-column flex-md-row gap-3 justify-content-center justify-content-lg-start my-4"
          variants={item}
        >
          {signUpButton}
          <Link to="/clone">
            <button type="button" className="btn btn-secondary w-100">
              {t("tts.TtsModelListPage.heroSection.buttons.cloneVoice")}
            </button>
          </Link>
        </motion.div>
      </div>
      {/* <div className="d-flex justify-content-center">
        <img
          className="bg-audiowave"
          src="/bg/audiowave.png"
          height="110"
          alt=""
        />
      </div> */}

      <motion.div
        className="container container-panel-blur mt-5 mb-5"
        variants={panel}
      >
        <div className="row pt-5 gy-5">
          <div className="col-12 col-md-6 text-center">
            <Link
              to="tts"
              className="w-100 d-flex flex-column align-items-center"
            >
              <div className="panel p-3 p-lg-4 mt-5 mt-lg-0 panel-select">
                <img
                  className="img-fluid img-product img-tts"
                  src="/mascot/TTS-img.webp"
                  alt="Text to speech"
                />
                <h2 className="fw-bold text-white">Text to Speech</h2>
                <h6 className="fw-normal opacity-75 text-white">
                  Generate audio with your text input
                </h6>
              </div>
            </Link>
          </div>
          <div className="col-12 col-md-6 text-center">
            <Link
              to="vc"
              className="w-100 d-flex flex-column align-items-center"
            >
              <div className="panel p-3 p-lg-4 mt-5 mt-lg-0 panel-select">
                <img
                  className="img-fluid img-product img-vc"
                  src="/mascot/VC-img.webp"
                  alt="Text to speech"
                />
                <h2 className="fw-bold text-white">Voice Conversion</h2>
                <h6 className="fw-normal opacity-75 text-white">
                  Speak as someone else
                </h6>
              </div>
            </Link>
          </div>
        </div>
      </motion.div>

      <motion.div className="container-panel my-5 py-5" variants={panel}>
        <div className="panel p-3 p-lg-4 d-flex flex-column align-items-center justify-content-center">
          <h2 className="panel-title fw-bold">
            <FontAwesomeIcon icon={faUsers} className="me-3" /> Join Our
            Community
          </h2>

          <p className="text-center mt-3 mb-4">
            We'd love to chat with you!
            <br />
            Please join us in Discord if you have any questions.
          </p>
<<<<<<< HEAD
          <div className="d-flex flex-column flex-lg-row gap-3 mt-3 align-items-center">
            <a
              href="https://twitter.com/intent/follow?screen_name=FakeYouApp"
              rel="noreferrer"
              target="_blank"
            >
              <button className="btn btn-secondary">
                <FontAwesomeIcon icon={faTwitter} className="me-2" />
                Follow on Twitter
              </button>
            </a>
            <a
              href="https://discord.gg/fakeyou"
              rel="noreferrer"
              target="_blank"
            >
              <button className="btn btn-primary">
                <FontAwesomeIcon icon={faDiscord} className="me-2" />
                Join our Discord
              </button>
            </a>
=======
          <div className="d-flex flex-column flex-lg-row gap-3 mt-3">
            <button className="btn btn-secondary">
              <FontAwesomeIcon icon={faTwitter} className="me-2" />
              Follow on Twitter
            </button>
            <button className="btn btn-primary">
              <FontAwesomeIcon icon={faDiscord} className="me-2" />
              Join our Discord
            </button>
>>>>>>> 4d9eba9 (join community section)
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export { IndexPage };

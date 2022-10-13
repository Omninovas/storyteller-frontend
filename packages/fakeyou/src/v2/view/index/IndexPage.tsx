import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { container, item, panel } from "../../../data/animation";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { t } from "i18next";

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
    </motion.div>
  );
}

export { IndexPage };

import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { t } from "i18next";
import { Trans } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMicrophone,
  faStar,
  faVolumeUp,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import { container, item, image, panel } from "../../../../data/animation";
import { SessionSubscriptionsWrapper } from "@storyteller/components/src/session/SessionSubscriptionsWrapper";
import { BackLink } from "../../_common/BackLink";
import { UploadMedia, UploadMediaIsOk } from "@storyteller/components/src/api/media_uploads/UploadMedia";
import { EnqueueVoiceConversion, EnqueueVoiceConversionIsOk } from "@storyteller/components/src/api/voice_conversion/EnqueueVoiceConversion";

export interface EnqueueJobResponsePayload {
  success: boolean;
  inference_job_token?: string;
}

interface Props {
  sessionWrapper: SessionWrapper;
  sessionSubscriptionsWrapper: SessionSubscriptionsWrapper;
}

function VoiceConversionMainPage(props: Props) {

  // Upload
  const [file, setFile] = useState<File | undefined>(undefined);
  const [idempotencyToken, setIdempotencyToken] = useState<string>(uuidv4());

  // Inference
  const [mediaToken, setMediaToken] = useState<string | undefined>(undefined);

  const handleFileChange = (fileList: FileList | null) => {
    if (fileList === null || fileList === undefined || fileList.length < 1) {
      setFile(undefined);
    }

    let file = fileList![0];
    setFile(file);
    setIdempotencyToken(uuidv4());
  };

  const handleUploadSubmit = async (
    ev: React.FormEvent<HTMLFormElement>
  ): Promise<boolean> => {
    ev.preventDefault();

    if (file === undefined) {
      return false;
    }

    ////const templateToken = w2lTemplate!.template_token;

    //let formData = new FormData();
    //formData.append("file", file!);
    //formData.append("uuid_idempotency_token", idempotencyToken);

    //const endpointUrl = new ApiConfig().uploadMedia();

    //// NB: Using 'axios' because 'fetch' was having problems with form-multipart
    //// and then interpreting the resultant JSON. Maybe I didn't try hard enough?
    //axios
    //  .post(endpointUrl, formData, { withCredentials: true })
    //  .then((res) => res.data)
    //  .then((res) => {
    //    console.log("w2l submitted");
    //    let response: EnqueueJobResponsePayload = res;
    //    if (!response.success || response.inference_job_token === undefined) {
    //      return;
    //    }
    //    console.log("w2l enqueueing");
    //    //props.enqueueW2lJob(response.inference_job_token);
    //  });

    let result = await UploadMedia({
      idempotency_token: idempotencyToken,
      file: file,
    });

    if (UploadMediaIsOk(result)) {
      setMediaToken(result.upload_token);
    }

    return false;
  };


  const handleConvertSubmit = async (
    ev: React.FormEvent<HTMLFormElement>
  ): Promise<boolean> => {
    ev.preventDefault();

    if (mediaToken === undefined) {
      return false;
    }

    let result = await EnqueueVoiceConversion({
      uuid_idempotency_token: idempotencyToken, // TODO: Don't reuse
      voice_conversion_model_token: 'TODO', // TODO: Real token
      source_media_token: mediaToken,
    });

    if (EnqueueVoiceConversionIsOk(result)) {
      // TODO
    }

    return false;
  };

  const randomImage = useMemo(() => {
    const images = ["mascot/vc.webp"];

    return images[Math.floor(Math.random() * images.length)];
  }, []);

  let signUpButton = <></>;
  let upgradeButton = <></>;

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

  if (props.sessionWrapper.isLoggedIn()) {
    if (!props.sessionSubscriptionsWrapper.hasPaidFeatures()) {
      upgradeButton = (
        <>
          <Link to="/pricing">
            <button type="button" className="btn btn-primary w-100">
              <FontAwesomeIcon icon={faStar} className="me-2" />
              Upgrade Plan
            </button>
          </Link>
        </>
      );
    }
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container hero-section">
        <div className="row gx-3 flex-lg-row-reverse align-items-center">
          <div className="col-lg-6">
            <div className="d-flex justify-content-center">
              <motion.img
                src={randomImage}
                className="img-fluid"
                width="516"
                height="508"
                alt="FakeYou Mascot"
                variants={image}
              />
            </div>
          </div>
          <div className="col-lg-6 px-md-2 px-lg-5 px-xl-2">
            <div>
              <motion.h1
                className="display-3 fw-bold lh-1 mb-3 text-center text-lg-start"
                variants={item}
              >
                Voice Conversion
              </motion.h1>
              <motion.p
                className="lead mb-5 text-center text-lg-start pe-xl-2"
                variants={item}
              >
                <Trans i18nKey="tts.TtsModelListPage.heroSection.subtitle">
                  Use FakeYou's deepfake tech to say stuff with your favorite
                  characters.
                </Trans>
              </motion.p>
            </div>

            <motion.div
              className="d-flex flex-column flex-md-row gap-3 justify-content-center justify-content-lg-start mb-5 mb-lg-4"
              variants={item}
            >
              {upgradeButton}
              {signUpButton}
              <Link to="/clone">
                <button type="button" className="btn btn-secondary w-100">
                  {t("tts.TtsModelListPage.heroSection.buttons.cloneVoice")}
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div className="container-panel pt-4 pb-5 mb-4" variants={panel}>
        <div className="panel p-3 p-lg-4 mt-5 mt-lg-0">
          <i className="fas fa-volume-high"></i>
          <h1 className="panel-title fw-bold">
            <FontAwesomeIcon icon={faVolumeUp} className="me-3" />
            Upload Audio
          </h1>
          <div className="py-6">
            <div className="d-flex flex-column gap-4">
        
              <motion.form onSubmit={handleUploadSubmit} variants={panel}>

                <div>
                  <label className="sub-title">Select an audio or video file</label>

                  <input
                    id="formFileLg"
                    type="file"
                    name="audio"
                    className="form-control form-control-lg"
                    onChange={(e) => handleFileChange(e.target.files)}
                  />

                  <button className="btn btn-primary w-100 mt-3">Upload</button>
                </div>

              </motion.form>

            </div>
          </div>
        </div>

        <br />
        <br />

        <div className="panel p-3 p-lg-4 mt-5 mt-lg-0">
          <i className="fas fa-volume-high"></i>
          <h1 className="panel-title fw-bold">
            <FontAwesomeIcon icon={faVolumeUp} className="me-3" />
            Convert Voice
          </h1>
          <div className="py-6">
            <div className="d-flex flex-column gap-4">
        
              <motion.form onSubmit={handleConvertSubmit} variants={panel}>

                <div className="">
                  <span className="">
                    <FontAwesomeIcon icon={faMicrophone} /> Media Token: {mediaToken}
                  </span>
                </div>

                <br />

                <div>
                  <label className="sub-title">Output Voice</label>
                  <div className="form-group input-icon w-100">
                    {/* NB: See note above about this library. */}
                    <span className="form-control-feedback">
                      <FontAwesomeIcon icon={faMicrophone} />
                    </span>
                    <select className="form-select">
                      <option value="">Dummy Model</option>
                    </select>
                  </div>
                </div>

                <button className="btn btn-primary w-100 mt-3">Convert</button>

              </motion.form>

            </div>
          </div>
        </div>


        <div className="pt-5">
          <BackLink link="/" text="Back to main page" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export { VoiceConversionMainPage };

import React, { useState } from "react";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { DiscordLink } from "@storyteller/components/src/elements/DiscordLink";
import { EnqueueRetrieval, EnqueueRetrievalIsOk } from "@storyteller/components/src/api/retrieval/EnqueueRetrieval";
import { useHistory } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { BackLink } from "../_common/BackLink";
import { Link } from "react-router-dom";
import { FrontendUrlConfig } from "../../../common/FrontendUrlConfig";
import { motion } from "framer-motion";
import { container, item, panel } from "../../../data/animation";
import { UploadJob } from "@storyteller/components/src/jobs/UploadJobs";
import { SessionVocoderUploadResultListFc } from "../_common/SessionVocoderUploadResultsListFc";

interface Props {
  sessionWrapper: SessionWrapper;
  enqueueVocoderUploadJob: (jobToken: string) => void;
  vocoderUploadJobs: Array<UploadJob>;
}

enum VocoderType {
  HifiGan = "hifigan",
  HifiGanRocketVc = "hifigan_rocket_vc",
}

function UploadVocoderPage(props: Props) {
  let history = useHistory();

  const [idempotencyToken, setIdempotencyToken] = useState(uuidv4());
  const [downloadUrl, setDownloadUrl] = useState("");
  const [title, setTitle] = useState("");
  const [downloadUrlInvalidReason] = useState("");
  const [titleInvalidReason] = useState("");
  const [vocoderType, setVocoderType] = useState(VocoderType.HifiGan);

  if (!props.sessionWrapper.isLoggedIn()) {
    return (
      <div className="container py-5">
        <div className="py-5">
          <h1 className="fw-semibold text-center mb-4">
            You need to create an account or log in.
          </h1>
          <div className="d-flex gap-3 justify-content-center">
            <Link className="btn btn-secondary" to="/login">
              Login
            </Link>
            <Link className="btn btn-primary" to="/signup">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const regenerateIdempotencyToken = () => {
    setIdempotencyToken(uuidv4());
  }

  const handleDownloadUrlChange = (ev: React.FormEvent<HTMLInputElement>) => {
    ev.preventDefault();
    const downloadUrlValue = (ev.target as HTMLInputElement).value;
    setDownloadUrl(downloadUrlValue);
    regenerateIdempotencyToken();
    return false;
  };

  const handleTitleChange = (ev: React.FormEvent<HTMLInputElement>) => {
    ev.preventDefault();
    const titleValue = (ev.target as HTMLInputElement).value;
    setTitle(titleValue);
    regenerateIdempotencyToken();
    return false;
  };

  const handleVocoderTypeChange = (ev: React.FormEvent<HTMLSelectElement>) => {
    ev.preventDefault();
    const input : string = (ev.target as HTMLSelectElement).value;
    const vocoderType : VocoderType = input as VocoderType || VocoderType.HifiGan;
    setVocoderType(vocoderType);
    regenerateIdempotencyToken();
    return false;
  };

  const handleFormSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();

    const request = {
      idempotency_token: idempotencyToken,
      title: title,
      download_url: downloadUrl,
      generic_download_type: vocoderType.toString(),
    };

    const response = await EnqueueRetrieval(request);

    if (EnqueueRetrievalIsOk(response)) {
      props.enqueueVocoderUploadJob(response.job_token);
      history.push("/");
    }

    return false;
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container pt-5 pb-4 px-md-4 px-lg-5 px-xl-3">
        <div className="d-flex flex-column">
          <motion.h1 className="display-5 fw-bold" variants={item}>
            Upload Vocoder Model
          </motion.h1>
          <motion.h4 variants={item}>Make your voice sound better!</motion.h4>
          <motion.div className="my-3" variants={item}>
            <BackLink
              link={FrontendUrlConfig.contributePage()}
              text="Back to contribute page"
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="container pt-3 d-flex flex-column gap-3 px-md-4 px-lg-5 px-xl-3"
        variants={item}
      >
        <p>
          If you're new to voice cloning, join our{" "}
          <span>
            <DiscordLink />
          </span>{" "}
          to get started. We have a friendly community that can help you start
          creating your own voices of your favorite characters.
        </p>

        <p>
          Once your vocoder is successfully uploaded, you'll be able to
          add it to your voice models. Others will be able to use it too, and 
          you'll get credited.
        </p>

        {/* TODO TEMP (2022-03-08) <p>
        Please do not upload voices that you didn't train yourself or voices of individuals
        who wish to not be voice cloned. We'll post a list of banned voices soon.
      </p>*/}
      </motion.div>

      <motion.form onSubmit={handleFormSubmit} variants={panel}>
        <div className="container-panel py-5">
          <div className="panel p-3 py-4 p-lg-4">
            <div className="d-flex flex-column gap-4">
              <div>
                <label className="sub-title">
                  Vocoder Title, eg. "High Pitched Voices (trained on Powerpuff Girls, MLP, and various anime characters)"
                </label>
                <div className="form-group">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={handleTitleChange}
                  />
                </div>
                <p className="help">{titleInvalidReason}</p>
              </div>

              {/* 
        https://drive.google.com/file/d/{TOKEN}/view?usp=sharing
        */}
              <div>
                <label className="sub-title">
                  Download URL, eg. Google Drive link
                </label>
                <div className="form-group">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Download URL"
                    value={downloadUrl}
                    onChange={handleDownloadUrlChange}
                  />
                </div>
                <p className="help">{downloadUrlInvalidReason}</p>
              </div>

              <div>
                <label className="sub-title">
                  Vocoder Type
                </label>
                <div className="form-group">
                  <select
                    name="preferred_tts_result_visibility"
                    onChange={handleVocoderTypeChange}
                    value={vocoderType}
                    className="form-select"
                  >
                    <option value={VocoderType.HifiGan}>
                      HifiGan (Tacotron TTS)
                    </option>
                    <option value={VocoderType.HifiGanRocketVc}>
                      HifiGan (Hanashi VC)
                    </option>
                  </select>
                </div>
              </div>


            </div>

          </div>
        </div>

        <motion.div className="container pb-5" variants={item}>
          <button className="btn btn-primary w-100">Upload</button>
        </motion.div>
      </motion.form>

      <SessionVocoderUploadResultListFc
        vocoderUploadJobs={props.vocoderUploadJobs}
      />
    </motion.div>
  );
}

export { UploadVocoderPage };

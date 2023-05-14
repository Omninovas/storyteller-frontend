import React from "react";
import { WebUrl } from "../../../../common/WebUrl";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { Link, useHistory } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { container, panel } from "../../../../data/animation";
import { usePrefixedDocumentTitle } from "../../../../common/UsePrefixedDocumentTitle";
import { faArrowLeft, faEnvelope } from "@fortawesome/pro-solid-svg-icons";

interface Props {
  sessionWrapper: SessionWrapper;
}

function PasswordResetPage(props: Props) {
  let history = useHistory();

  if (props.sessionWrapper.isLoggedIn()) {
    history.push("/");
  }

  usePrefixedDocumentTitle("Reset Password");

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <motion.div
        className="container pb-5 pt-lg-5 my-lg-5 login-panel"
        variants={panel}
      >
        <div className="panel p-4 load-hidden mt-5 mt-lg-0 p-md-4 rounded">
          <h2 className="fw-bold text-center">Reset Password</h2>
          <p className="mt-2 text-center">
            Please enter your account's email address you'd like your password
            reset information sent to.
          </p>

          <hr className="my-4" />

          <form>
            <div className="d-flex flex-column gap-4">
              <div>
                <label className="sub-title">Enter Email</label>
                <div className="form-group input-icon">
                  <span className="form-control-feedback">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </span>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Email"
                    value=""
                  />
                </div>
              </div>

              <button className="btn btn-primary w-100 mt-2">
                Reset Password
              </button>

              <p className="d-flex flex-column flex-lg-row gap-2 justify-content-center text-center">
                <Link
                  to={WebUrl.loginPage()}
                  className="text-link form-text mt-0"
                >
                  <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
                  Back to login
                </Link>
              </p>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}

export { PasswordResetPage };

import React from "react";
import { WebUrl } from "../../../../common/WebUrl";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { Link, useHistory } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faKey } from "@fortawesome/free-solid-svg-icons";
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

  usePrefixedDocumentTitle("Password Reset");

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <motion.div
        className="container-panel pb-5 pt-lg-5 my-lg-5 login-panel"
        variants={panel}
      >
        <div className="panel p-3 p-lg-4 load-hidden mt-5 mt-lg-0 px-md-4">
          <h1 className="panel-title fw-bold">Reset Password</h1>
          <div className="py-6">
            <form>
              <div className="d-flex flex-column gap-4">
                <p className="mb-2">
                  Please enter the email address you'd like your password reset
                  information sent to.
                </p>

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

                <p className="d-flex flex-column flex-lg-row gap-2 text-center text-lg-start">
                  <div className="flex-grow-1">
                    <Link to={WebUrl.loginPage()} className="text-link">
                      <FontAwesomeIcon icon={faArrowLeft} className="me-2" />{" "}
                      Back to login
                    </Link>
                  </div>
                </p>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export { PasswordResetPage };

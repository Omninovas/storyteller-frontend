import React, { useState, useEffect, useCallback } from "react";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import { container, panel } from "data/animation";
import { SessionSubscriptionsWrapper } from "@storyteller/components/src/session/SessionSubscriptionsWrapper";
import { usePrefixedDocumentTitle } from "common/UsePrefixedDocumentTitle";
import { VoiceDesignerPageHero } from "./VoiceDesignerPageHero";

interface Props {
  sessionWrapper: SessionWrapper;
  sessionSubscriptionsWrapper: SessionSubscriptionsWrapper;
}

function VoiceDesignerPage(props: Props) {
  usePrefixedDocumentTitle("Voice Conversion");

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <VoiceDesignerPageHero
        sessionWrapper={props.sessionWrapper}
        sessionSubscriptionsWrapper={props.sessionSubscriptionsWrapper}
      />

      {/* <motion.div variants={panel} className="container">
        <div className="alert alert-info">
          <FontAwesomeIcon icon={faMoneyBill} className="me-2" />
          <span className="fw-medium">
            Get rewarded from our $15k prize pool for creating Voice to Voice
            models!
          </span>
          <Link to="/commissions" className="fw-semibold ms-2">
            See details <FontAwesomeIcon icon={faArrowRight} className="ms-1" />
          </Link>
        </div>
      </motion.div> */}

      <motion.div className="container-panel pb-5 mb-4" variants={panel}>
        <div className="panel p-3 py-4 p-md-4">
          <div className="d-flex gap-4">test</div>
        </div>

        {/* <div className="pt-5">
          <BackLink link="/" text="Back to main page" />
        </div> */}
      </motion.div>
    </motion.div>
  );
}

const LoadingIcon: React.FC = () => {
  return (
    <>
      <span
        className="spinner-border spinner-border-sm ms-3"
        role="status"
        aria-hidden="true"
      ></span>
      <span className="visually-hidden">Loading...</span>
    </>
  );
};

export { VoiceDesignerPage };

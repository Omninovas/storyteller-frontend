import React, { useCallback, useEffect, useState } from "react";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { motion } from "framer-motion";
import { container, item, panel } from "../../../../data/animation";
import { usePrefixedDocumentTitle } from "../../../../common/UsePrefixedDocumentTitle";

interface Props {
  sessionWrapper: SessionWrapper;
}

function MusicPage(props: Props) {
  usePrefixedDocumentTitle("AI Music");

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container pt-5 pb-4">
        <motion.h1
          className=" fw-bold text-center text-lg-start"
          variants={item}
        >
          Music AI
        </motion.h1>
      </div>
      <div className="container-panel">
        <div className="panel">
          <h2 className="small-title fw-semibold p-3">Staff Picks</h2>
          <div className="d-flex p-3">
            <div className="album-cover-small">
              <img src="/mascot/vc.webp" className="img-fluid" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export { MusicPage };

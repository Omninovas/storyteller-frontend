import React from "react";
import { motion } from "framer-motion";
import { container, item, panel } from "../../../../../data/animation";
import { usePrefixedDocumentTitle } from "../../../../../common/UsePrefixedDocumentTitle";

interface Props {}

function CopyrightsPage(props: Props) {
  usePrefixedDocumentTitle("Copyrights");

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container pt-5 pb-4 px-md-4 px-lg-5 px-xl-3">
        <div className="d-flex flex-column">
          <motion.h1 className=" fw-bold text-center" variants={item}>
            Copyrights
          </motion.h1>
          <motion.h4 className="mt-1 opacity-75 text-center" variants={item}>
            Updated: May 15, 2023
          </motion.h4>
        </div>
      </div>

      <motion.div className="container-panel pb-5" variants={panel}>
        <div className="panel p-3 p-lg-4 load-hiddenmt-lg-0">
          <div className="d-flex flex-column gap-4">
            <p>text here</p>
            <h2 className="fw-bold">Sub-title</h2>
            <p>text here</p>
            <h2 className="fw-bold">Sub-title</h2>
            <p>text here</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export { CopyrightsPage };

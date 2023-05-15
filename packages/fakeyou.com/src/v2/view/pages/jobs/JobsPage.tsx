import React from "react";
import { motion } from "framer-motion";
import { container, item, image, panel } from "../../../../data/animation";
import { usePrefixedDocumentTitle } from "../../../../common/UsePrefixedDocumentTitle";

interface Props {}

function JobsPage(props: Props) {
  usePrefixedDocumentTitle("Jobs");

  return (
    <motion.div
      className="container pt-5"
      initial="hidden"
      animate="visible"
      variants={container}
    >
      <motion.div className="panel p-3 p-lg-4" variants={panel}>
        test
      </motion.div>
    </motion.div>
  );
}

export { JobsPage };

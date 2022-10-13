import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { container, item, image, panel } from "../../../data/animation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWindows } from "@fortawesome/free-brands-svg-icons";

interface Props {}

function VCPage(props: Props) {
  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container mb-4">
        <div className="row gx-3 flex-lg-row-reverse align-items-center">
          <div className="col-lg-6">
            <div className="d-flex justify-content-center p-5">
              <motion.img
                src="/mascot/VC-img.webp"
                className="img-fluid"
                height="500"
                alt="FakeYou Kitsune Mascot!"
                variants={image}
              />
            </div>
          </div>
          <div className="col-lg-6 px-md-2 ps-lg-5 ps-xl-2">
            <div className="text-center text-lg-start">
              <div>
                <motion.h1
                  className="display-5 fw-bold lh-1 mb-4"
                  variants={item}
                >
                  Voice Conversion for PC
                </motion.h1>
              </div>
              <div>
                <motion.p className="lead" variants={item}>
                  Use offline (studio quality) or real time voice changing to
                  re-dub your film or give your live performers a new character.
                </motion.p>
              </div>
            </div>
            <motion.div
              className="d-flex flex-column flex-md-row gap-3 mt-5"
              variants={item}
            >
              <Link to="/vc">
                <button type="button" className="btn btn-primary w-100">
                  <FontAwesomeIcon icon={faWindows} className="me-2" />
                  Download For Windows (alpha)
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div className="container-panel pt-4 pb-5" variants={panel}>
        <div className="panel p-3 p-lg-4 load-hidden mt-5 mt-lg-0">
          <h1 className="panel-title fw-bold">Voice Conversion</h1>
          <div className="py-6 d-flex flex-column gap-4">
            <p>Nothing here yet. Check back soon.</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export { VCPage };

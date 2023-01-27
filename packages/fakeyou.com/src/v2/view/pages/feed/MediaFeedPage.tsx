import React, { useState, useEffect, useRef } from "react";
import { ApiConfig } from "@storyteller/components";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { Gravatar } from "@storyteller/components/src/elements/Gravatar";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {} from "@fortawesome/free-solid-svg-icons";
import {} from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";
import { duration, delay, container, item } from "../../../../data/animation";
import { usePrefixedDocumentTitle } from "../../../../common/UsePrefixedDocumentTitle";
import { RatingButtons } from "../../_common/ratings/RatingButtons";

interface Props {
  sessionWrapper: SessionWrapper;
}

function MediaFeedPage(props: Props) {
  usePrefixedDocumentTitle("Media Feed");

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container-panel py-5 px-md-4 px-lg-5 px-xl-3">
        <div className="row">
          <div className="col-12 col-lg-8 d-flex flex-column gap-3">
            <div className="d-flex flex-column ms-3 ms-lg-0">
              <motion.h1 className=" fw-bold" variants={item}>
                Media Feed
              </motion.h1>
            </div>

            {/* Feed Content */}
            <motion.div variants={item}>
              <Link to="" className="panel p-3 d-flex gap-3 feed-panel">
                <Link to="/profile/bflat">
                  <Gravatar size={50}></Gravatar>
                </Link>
                <div>
                  <div className="d-flex">
                    <Link to="/profile/bflat" className="fw-bold text-white">
                      Username
                    </Link>
                    &nbsp;
                    <p className="opacity-75">· 18 mins ago</p>
                  </div>

                  <p className="mt-2">
                    Nobody really understood Kevin. It wasn't that he was super
                    strange or difficult. It was more that there wasn't enough
                    there that anyone wanted to take the time to understand him.
                    This was a shame as Kevin had many of the answers to the
                    important questions most people who knew him had. It was
                    even more of a shame..
                  </p>

                  <div className="mt-4">[AUDIO PLAYER HERE]</div>

                  <p className="mt-4">
                    <span className="opacity-75">Voice - </span>
                    <Link to="/" className="">
                      Puss in Boots
                    </Link>
                  </p>

                  <div className="mt-3 text-white">
                    <RatingButtons entity_type="tts_model" entity_token={""} />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Side column */}
          <div className="col-4 d-none d-lg-flex flex-column gap-3 position-sticky top-0">
            <div className="panel p-4">
              <h6>FakeYou Premium</h6>
              <p>Get priority queue and longer audio</p>
              <Link to="/pricing" className="btn btn-primary mt-4">
                Subscribe Now
              </Link>
            </div>
            <div className="panel p-4">
              <h6>Generate your audio</h6>
              <Link to="/pricing" className="btn btn-secondary mt-4">
                Create your TTS
              </Link>
            </div>
            <div className="panel p-4">
              <h6 className="mb-4">Popular Voices</h6>
              <ul className="d-flex flex-column gap-2">
                <li>
                  <a href="">Solid Snake (Metal Gear)</a>
                </li>
                <li>
                  <a href="">Makima (Chainsaw Man)</a>
                </li>
                <li>
                  <a href="">Vegeta (Dragonball)</a>
                </li>
                <li>
                  <a href="">Puss in Boots (Shrek / Puss in Boots)</a>
                </li>
                <li>
                  <a href="">Shrek (Shrek)</a>
                </li>
                <li>
                  <a href="">Elon Musk (Celebrity)</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export { MediaFeedPage };

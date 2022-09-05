/* eslint-disable jsx-a11y/anchor-has-content */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate,
  faForward,
  faList,
  faStop,
  faUndo,
  faUpRightFromSquare,
  faVolumeUp,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import * as Streamlabs from '../Streamlabs';
Streamlabs;
function Feed() {
  // if (!props.sessionWrapper.isLoggedIn()) {
  //   return (
  //     <div className="container vh-100 d-flex align-items-center">
  //       <div className="w-100">
  //         <h1 className="text-center">Must Log In</h1>
  //       </div>
  //     </div>
  //   );
  // }
  return (
    <div className="panel p-3 p-lg-4 d-flex flex-column gap-3 feed-panel">
      <div className="d-flex flex-column flex-md-row mb-2 gap-3">
        <h3 className="flex-grow-1 fw-bold">
          <FontAwesomeIcon icon={faList} className="me-3" />
          TTS Activity Feedd
        </h3>
        <div className="d-flex flex-column flex-md-row gap-4">
          <div className="d-flex align-items-center">
            <div className="d-flex gap-4 gap-md-3">
              <a href="/" className="fs-5">
                <FontAwesomeIcon icon={faStop} />
              </a>
              <button className="FeedButton" id="FeedButton">
                <FontAwesomeIcon icon={faForward} />
              </button>
              <a href="/" className="fs-5">
                <FontAwesomeIcon icon={faArrowsRotate} />
              </a>
              <Link
                to="/popout"
                target="_blank"
                rel="noopener noreferrer"
                className="fs-5"
              >
                <FontAwesomeIcon icon={faUpRightFromSquare} />
              </Link>
            </div>
          </div>
          <div className="d-flex align-items-center">
            <span className="fw-semibold">Volume</span>
            <input
              type="range"
              defaultValue="70"
              min="0"
              max="100"
              className="ms-3 w-100"
            />
          </div>
        </div>
      </div>
      <div className="d-flex flex-column gap-3 overflow-auto scroll">
        <div>
          <div className="panel inner p-3 d-flex gap-3">
            <FontAwesomeIcon icon={faVolumeUp} className="fs-5 mt-1" />
            <div className="flex-grow-1">
              <p className="fw-semibold text-white fs-6 mb-1">
                BFlatastic sent a TTS
              </p>
              <p className="fs-7">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum is simply dummy text of the
                printing and typesetting industry. Lorem Ipsum is simply dummy
                text of the printing and typesetting industry.
              </p>
            </div>
            <div>
              <button className="btn btn-primary btn-replay">
                <FontAwesomeIcon icon={faUndo} />
              </button>
            </div>
          </div>
        </div>
        <div>
          <div className="panel inner p-3 d-flex gap-3">
            <FontAwesomeIcon icon={faVolumeUp} className="fs-5 mt-1" />
            <div className="flex-grow-1">
              <p className="fw-semibold text-white fs-6 mb-1">
                BFlatastic sent a TTS
              </p>
              <p className="fs-7">
                Lorem Ipsum is simply dummy text of the printing
              </p>
            </div>
            <div>
              <button className="btn btn-primary btn-replay">
                <FontAwesomeIcon icon={faUndo} />
              </button>
            </div>
          </div>
        </div>
        <div>
          <div className="panel inner p-3 d-flex gap-3">
            <FontAwesomeIcon icon={faVolumeUp} className="fs-5 mt-1" />
            <div className="flex-grow-1">
              <p className="fw-semibold text-white fs-6 mb-1">
                BFlatastic sent a TTS
              </p>
              <p className="fs-7">
                I had to check Facebook to figure out her last name. She
                resolved to stop speaking out people when she was out on her
                walks. Looking back, I know it was the right decision. The dog
                was so tired he fell asleep on the way to his doghouse. He made
                tuna noodle casserole for their first anniversary dinner, not
                realizing she found it disgusting. She jumped in the lake and
                immediately choked on a wave of gross-tasting water. She cleaned
                out her fridge and found a wrinkled orange in the back of it. I
                don't mess around with diets; when I'm hungry, I eat. Let's all
                just take a moment to breathe, please! I went to the store and
                bought two bananas, a pear, and three apples.
              </p>
            </div>
            <div>
              <button className="btn btn-primary btn-replay">
                <FontAwesomeIcon icon={faUndo} />
              </button>
            </div>
          </div>
        </div>
        <div>
          <div className="panel inner p-3 d-flex gap-3">
            <FontAwesomeIcon icon={faVolumeUp} className="fs-5 mt-1" />
            <div className="flex-grow-1">
              <p className="fw-semibold text-white fs-6 mb-1">
                BFlatastic sent a TTS
              </p>
              <p className="fs-7">
                Lorem Ipsum is simply dummy text of the printing
              </p>
            </div>
            <div>
              <button className="btn btn-primary btn-replay">
                <FontAwesomeIcon icon={faUndo} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Feed };

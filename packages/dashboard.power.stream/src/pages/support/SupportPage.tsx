import { Feed } from "../dashboard/components/Feed";
import { TopBar } from "../dashboard/components/TopBar";
import { Footer } from "../dashboard/components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faGem,
  faHeart,
  faStar,
  faUser,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import {
  faCog,
  faHome,
  faVideo,
  faVolumeUp,
} from "@fortawesome/free-solid-svg-icons";
import { useParams, Link } from "react-router-dom";


function SupportPage() {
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
    <div>
      <TopBar />
      <div className="parent d-flex flex-column">
        <h1 className="mb-4 text-center text-md-start">
          <span className="word">Support</span>
        </h1>
        <div className="d-flex flex-column gap-4">
          <div>
            {/* <h4 className="mb-3 mt-2 fw-bold">
              <FontAwesomeIcon icon={faChartLine} className="me-3" />
              Today's Stats
            </h4> */}
            
            
          </div>
            <div className="panel">
              <div className="p-3 pb-2 p-md-4 pb-md-3 d-flex flex-md-column align-items-center">
                <div className="fw-bold fs-1">YouTube Tutorial</div>
                <p className="fw-semibold text-white fs-6 mb-1">
                This video concludes details on how the Dashboard/Settings/TTS Config works.
              </p>
            <iframe className="align-items-center" width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
            </div>
            </div>
            </div>
            <p> &zwnj; </p>
            <div className="panel">
              <div className="p-3 pb-2 p-md-4 pb-md-3 d-flex flex-md-column align-items-center">
            <div className="p-3 pb-2 p-md-4 pb-md-3 d-flex flex-md-column align-items-center">
                <div className="fw-bold fs-1">OBS Guide</div>
                <p className="fw-semibold text-white fs-6 mb-1">
                The OBS Guide concludes details on how to setup your OBS With our TTS Service.
              </p>
              <Link className="btn btn-primary" to="/obs_configs"><FontAwesomeIcon icon={faVideo} /> OBS Setup</Link>
              </div>
              </div>
          </div>
          <p> &zwnj; </p>
          <div className="panel">
              <div className="p-3 pb-2 p-md-4 pb-md-3 d-flex flex-md-column align-items-center">
            <div className="p-3 pb-2 p-md-4 pb-md-3 d-flex flex-md-column align-items-center">
                <div className="fw-bold fs-1">Discord Support</div>
                <p className="fw-semibold text-white fs-6 mb-1">
                Our Discord Community and moderators can help you as well on anything you like to ask about, So make sure to join our Discord Server.
              </p>
              <a
              href="https://discord.gg/fakeyou"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/social-icons/016-discord.png"
                alt="Join us on Discord!"
              />
            </a>
              </div>
              </div>
          </div>
      </div>
      <Footer />
    </div>
  );
}

export { SupportPage };

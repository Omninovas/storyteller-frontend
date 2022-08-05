import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCog,
  faHome,
  faVideo,
  faVolumeUp,
} from "@fortawesome/free-solid-svg-icons";
import {
  faPatreon,
  faTwitch,
  faDiscord,
  faTwitter,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import { NavLink } from "react-router-dom";

function Sidebar() {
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
    <div className="d-flex flex-column sidebar">
      <div className="pb-5">
        <NavLink to="/">
          <img
            src="/assets/storyteller-logo.png"
            alt="Fake You Logo"
            height="38"
          />
        </NavLink>
      </div>
      <div className="panel p-3 w-100">
        <div className="d-flex flex-column flex-shrink-0">
          <ul className="nav nav-pills flex-column gap-2">
            <li className="nav-item">
              <NavLink
                exact
                to="/"
                className="nav-link d-flex"
                aria-current="page"
                activeClassName="active"
              >
                <div className="icon">
                  <FontAwesomeIcon icon={faHome} />
                </div>
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/tts_configs" className="nav-link d-flex">
                <div className="icon">
                  <FontAwesomeIcon icon={faVolumeUp} />
                </div>
                TTS Configs
              </NavLink>
            </li>
            <li>
              <a href="/" className="nav-link d-flex">
                <div className="icon">
                  <FontAwesomeIcon icon={faVideo} />
                </div>
                OBS Setup
              </a>
            </li>
            <li>
              <a href="/" className="nav-link d-flex">
                <div className="icon">
                  <FontAwesomeIcon icon={faCog} />
                </div>
                Settings
              </a>
            </li>
            <li>
              <a href="/" className="nav-link d-flex">
                <div className="icon">
                  <FontAwesomeIcon icon={faCog} />
                </div>
                Support
              </a>
            </li>
          </ul>
          <hr className="mt-5" />
          <div
            className="d-flex justify-content-center gap-3
          "
          >
            <a
              className="social-icon"
              href="https://discord.gg/H72KFXm"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faDiscord} />
            </a>
            <a
              className="social-icon"
              href="https://twitch.tv/FakeYouLabs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faTwitch} />
            </a>
            <a
              className="social-icon"
              href="https://twitter.com/intent/follow?screen_name=FakeYouApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faTwitter} />
            </a>
            <a
              className="social-icon"
              href="https://facebook.com/vocodes"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a
              className="social-icon"
              href="https://www.patreon.com/FakeYou"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faPatreon} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Sidebar };

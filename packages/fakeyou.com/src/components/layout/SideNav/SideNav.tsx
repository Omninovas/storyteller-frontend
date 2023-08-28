import {
  faMessageDots,
  faVideo,
  faWaveformLines,
} from "@fortawesome/pro-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "components/common/Button/Button";
import React from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

interface SideNavProps {}

export default function SideNav(props: SideNavProps) {
  return (
    <div id="sidebar-wrapper">
      <ul className="sidebar-nav">
        <div className="sidebar-brand">
          <Link to="/">
            <img
              src="/fakeyou/FakeYou-Logo.png"
              alt="FakeYou: Cartoon and Celebrity Text to Speech"
              height="36"
            />
          </Link>
        </div>
        <div className="sidebar-buttons d-flex gap-2 mt-4">
          <Button label="Sign Up" small />
          <Button label="Login" small secondary />
        </div>
        <hr className="my-4" />
        <li className="sidebar-heading">Speech Generation</li>
        <li>
          <NavLink to="/tts" activeClassName="active-link">
            <FontAwesomeIcon
              icon={faMessageDots}
              className="sidebar-heading-icon"
            />
            Text to Speech
          </NavLink>
        </li>
        <li>
          <NavLink to="/voice-conversion" activeClassName="active-link">
            <FontAwesomeIcon
              icon={faWaveformLines}
              className="sidebar-heading-icon"
            />
            Voice to Voice
          </NavLink>
        </li>
        <hr className="mb-4 mt-3" />
        <li className="sidebar-heading">Video Generation</li>
        <li>
          <NavLink to="/video" activeClassName="active-link">
            <FontAwesomeIcon icon={faVideo} className="sidebar-heading-icon" />
            Video Lipsync
          </NavLink>
        </li>
        <hr className="mb-4 mt-3" />
      </ul>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { t } from "i18next";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { Link, useHistory } from "react-router-dom";
import { WebUrl } from "../../../common/WebUrl";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScrewdriverWrench,
  faUsers,
  faVideo,
  faTrophy,
  faUser,
  faSignOutAlt,
  faBook,
  faStar,
  faCircleQuestion,
  faGavel,
  faShieldHalved,
  faCode,
} from "@fortawesome/free-solid-svg-icons";
import { faDiscord } from "@fortawesome/free-brands-svg-icons";
import { Logout } from "@storyteller/components/src/api/session/Logout";
// import { Gravatar } from "@storyteller/components/src/elements/Gravatar";
import {
  GetPendingTtsJobCount,
  GetPendingTtsJobCountIsOk,
  GetPendingTtsJobCountSuccessResponse,
} from "@storyteller/components/src/api/tts/GetPendingTtsJobCount";
import "tippy.js/dist/tippy.css";
import "tippy.js/animations/shift-away.css";
import { ThirdPartyLinks } from "@storyteller/components/src/constants/ThirdPartyLinks";
import { Analytics } from "../../../common/Analytics";
import {
  faFileArrowUp,
  faMessageDots,
  faMicrophoneStand,
} from "@fortawesome/pro-solid-svg-icons";

// TODO: This is duplicated in SessionTtsInferenceResultsList !
// Default to querying every 15 seconds, but make it configurable serverside
const DEFAULT_QUEUE_REFRESH_INTERVAL_MILLIS = 15000;

interface Props {
  sessionWrapper: SessionWrapper;
  logoutHandler: () => void;
  querySessionCallback: () => void;
  querySessionSubscriptionsCallback: () => void;
}

interface NavLinkItem {
  icon: any;
  txt: string;
  dropdown?: NavLinkItem[];
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  title?: string;
  mobile?: boolean;
}

function TopNav(props: Props) {
  let history = useHistory();

  let myDataLink = WebUrl.signupPage();

  if (props.sessionWrapper.isLoggedIn()) {
    let username = props.sessionWrapper.getUsername() as string; // NB: Should be present if logged in
    myDataLink = WebUrl.userProfilePage(username);
  }

  // NB: The responses from the "job count" endpoint are cached in a distributed manner.
  // We use the timestamp as a vector clock to know when to update our view.
  const [pendingTtsJobs, setPendingTtsJobs] =
    useState<GetPendingTtsJobCountSuccessResponse>({
      success: true,
      pending_job_count: 0,
      cache_time: new Date(0), // NB: Epoch is used for vector clock's initial state
      refresh_interval_millis: DEFAULT_QUEUE_REFRESH_INTERVAL_MILLIS,
    });

  useEffect(() => {
    const fetch = async () => {
      const response = await GetPendingTtsJobCount();
      if (GetPendingTtsJobCountIsOk(response)) {
        if (
          response.cache_time.getTime() > pendingTtsJobs.cache_time.getTime()
        ) {
          setPendingTtsJobs(response);
        }
      }
    };
    // TODO: We're having an outage and need to lower this.
    //const interval = setInterval(async () => fetch(), 15000);
    const refreshInterval = Math.max(
      DEFAULT_QUEUE_REFRESH_INTERVAL_MILLIS,
      pendingTtsJobs.refresh_interval_millis
    );
    console.log("new interval", refreshInterval);
    const interval = setInterval(async () => fetch(), refreshInterval);
    fetch();
    return () => clearInterval(interval);
  }, [pendingTtsJobs]);

  const logoutHandler = async () => {
    await Logout();
    props.querySessionCallback();
    props.querySessionSubscriptionsCallback();
    Analytics.accountLogout();
    history.push("/");
  };

  const loggedIn = props.sessionWrapper.isLoggedIn();

  let userOrLoginButton = (
    <>
      <Link to={WebUrl.loginPage()}>
        <span className="nav-login me-4" data-bs-toggle="offcanvas">
          {t("nav.TopNav.buttons.login")}
        </span>
      </Link>
    </>
  );

  let signupOrLogOutButton = (
    <>
      <Link to={WebUrl.signupPage()}>
        <button className="btn btn-primary" data-bs-toggle="offcanvas">
          {t("nav.TopNav.buttons.signUp")}
        </button>
      </Link>
    </>
  );

  if (loggedIn) {
    let displayName = props.sessionWrapper.getDisplayName();

    if (displayName === undefined) {
      displayName = "My Account";
    }

    let url = WebUrl.userProfilePage(displayName);
    userOrLoginButton = (
      <>
        <Link className="btn btn-secondary me-3" to={url}>
          <span data-bs-toggle="offcanvas">
            <FontAwesomeIcon icon={faUser} className="me-2" />
            {displayName}
          </span>
        </Link>
      </>
    );

    signupOrLogOutButton = (
      <>
        <button
          type="button"
          className="btn btn-destructive d-flex gap-2 align-items-center"
          onClick={async () => {
            await logoutHandler();
          }}
        >
          <FontAwesomeIcon icon={faSignOutAlt} />{" "}
          {t("nav.TopNav.buttons.logout")}
        </button>
      </>
    );
  }

  const navLinks: NavLinkItem[] = [
    {
      icon: faScrewdriverWrench,
      txt: "AI Tools",
      dropdown: [
        {
          to: "/tts",
          icon: faMessageDots,
          txt: t("nav.TopNav.main.ttsOption"),
        },
        {
          to: "/voice-conversion",
          icon: faMicrophoneStand,
          txt: "Voice to Voice",
        },
        { to: "/video", icon: faVideo, txt: t("nav.TopNav.main.videoOption") },
        {
          to: "/contribute",
          icon: faFileArrowUp,
          txt: "Upload Models",
        },
      ],
    },
    {
      icon: faUsers,
      txt: t("nav.TopNav.main.communityDropdown"),
      dropdown: [
        {
          href: ThirdPartyLinks.FAKEYOU_DISCORD,
          icon: faDiscord,
          txt: t("nav.TopNav.main.discordOption"),
          target: "_blank",
          rel: "noopener noreferrer",
        },
        {
          to: "/leaderboard",
          icon: faTrophy,
          txt: t("nav.TopNav.main.leaderboardOption"),
          title: "to leaderboard",
        },
        {
          to: "/guide",
          icon: faBook,
          txt: t("nav.TopNav.main.guideOption"),
          title: "to guide",
        },
        {
          to: myDataLink,
          icon: faUser,
          txt: t("nav.TopNav.main.myDataOption"),
          title: "my profile",
        },
      ],
    },
    {
      to: WebUrl.pricingPageWithReferer("topnav"),
      txt: t("nav.TopNav.main.pricingLink"),
      icon: faStar,
      mobile: false,
    },
    {
      to: "/about",
      txt: t("nav.TopNav.topbar.aboutLink"),
      icon: faCircleQuestion,
      mobile: true,
    },
    {
      to: "/terms",
      txt: t("nav.TopNav.topbar.termsLink"),
      icon: faGavel,
      mobile: true,
    },
    {
      to: "/privacy",
      txt: t("nav.TopNav.topbar.privacyLink"),
      icon: faShieldHalved,
      mobile: true,
    },
    {
      href: WebUrl.developerDocs(),
      txt: t("nav.TopNav.topbar.developersLink"),
      icon: faCode,
      mobile: true,
    },
  ];

  const dropDownItems = navLinks.map((item, index) => {
    if (item.dropdown) {
      return (
        <li className="nav-item dropdown" key={index}>
          <a
            className="nav-link dropdown-toggle"
            href="/"
            id={`offcanvasNavbarLgDropdown-${index}`}
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <span className="d-inline-flex nav-icon">
              <FontAwesomeIcon icon={item.icon} />
            </span>
            {item.txt}
          </a>
          <ul
            className="dropdown-menu"
            aria-labelledby={`offcanvasNavbarLgDropdown-${index}`}
          >
            {item.dropdown?.map((subItem, subIndex) =>
              subItem.to ? (
                <li data-bs-toggle="offcanvas" key={subIndex}>
                  <Link
                    className="dropdown-item"
                    to={subItem.to}
                    title={subItem.title}
                  >
                    <span className="d-inline-flex nav-icon">
                      <FontAwesomeIcon icon={subItem.icon} />
                    </span>
                    {subItem.txt}
                  </Link>
                </li>
              ) : (
                <li data-bs-toggle="offcanvas" key={subIndex}>
                  <a
                    className="dropdown-item"
                    href={subItem.href}
                    title={subItem.title}
                    target={subItem.target}
                    rel={subItem.rel}
                  >
                    <span className="d-inline-flex nav-icon">
                      <FontAwesomeIcon icon={subItem.icon} />
                    </span>
                    {subItem.txt}
                  </a>
                </li>
              )
            )}
          </ul>
        </li>
      );
    } else {
      return <></>;
    }
  });

  const singleLinkItems = navLinks.map((item, index) => {
    if (!item.dropdown) {
      return (
        <li
          data-bs-toggle="offcanvas"
          className={`nav-item ${item.mobile ? "d-lg-none" : ""}`}
        >
          {item.to ? (
            <Link
              className="nav-link"
              aria-current="page"
              to={item.to}
              title={item.title}
            >
              <span className="d-inline-flex nav-icon">
                <FontAwesomeIcon icon={item.icon} />
              </span>
              {item.txt}
            </Link>
          ) : (
            <a
              className="nav-link"
              aria-current="page"
              href={item.href}
              title={item.title}
            >
              <span className="d-inline-flex nav-icon">
                <FontAwesomeIcon icon={item.icon} />
              </span>
              {item.txt}
            </a>
          )}
        </li>
      );
    } else {
      return <></>;
    }
  });

  return (
    <div>
      <nav
        className="navbar navbar-expand-lg navbar-dark pt-3"
        aria-label="Offcanvas navbar large"
      >
        <div className="container">
          <Link className="navbar-brand me-4" to="/">
            <img
              src="/fakeyou/FakeYou-Logo.png"
              alt="FakeYou: Cartoon and Celebrity Text to Speech"
              height="36"
            />
          </Link>
          <button
            className="navbar-toggler p-0 border-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar2"
            aria-controls="offcanvasNavbar2"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="offcanvas offcanvas-end text-white nav-bg-dark"
            id="offcanvasNavbar2"
            aria-labelledby="offcanvasNavbar2Label"
          >
            <div className="offcanvas-header">
              <Link
                data-bs-toggle="offcanvas"
                className="navbar-brand me-5"
                to="/"
              >
                <img
                  src="/fakeyou/FakeYou-Logo.png"
                  alt="FakeYou: Cartoon and Celebrity Text to Speech"
                  height="36"
                />
              </Link>

              <button
                type="button"
                className="btn-close btn-close-white me-0"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-start align-items-lg-center flex-grow-1 gap-2 gap-lg-0">
                {/* Dropdowns */}
                {dropDownItems}

                {/* Single Links */}
                {singleLinkItems}

                <li className="d-lg-none">
                  <hr className="dropdown-divider dropdown-divider-white" />
                </li>

                <li className="ps-3 d-lg-none">
                  <div className="d-flex gap-4 py-2">
                    {/* <p className="top-bar-text">
                      Online: <span className="fw-bold text-red">1,204</span>
                    </p> */}
                    <div className="top-bar-text mobile">
                      {t("nav.TopNav.topbar.ttsQueued")}:{" "}
                      <span className="fw-bold text-red ">
                        {pendingTtsJobs.pending_job_count}
                      </span>
                    </div>
                  </div>
                </li>

                <li className="d-lg-none">
                  <hr className="dropdown-divider dropdown-divider-white" />
                </li>
              </ul>
              <div className="d-grid d-flex justify-content-start align-items-center pt-4 ps-3 pt-lg-0 ps-lg-0">
                {userOrLoginButton}
                {signupOrLogOutButton}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export { TopNav };

import { Feed } from "./components/Feed";
import { TopBar } from "./components/TopBar";
import { Footer } from "./components/Footer";
import * as Streamlabs from './Streamlabs';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faGem,
  faHeart,
  faStar,
  faUser,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
Streamlabs;
function DashboardPage() {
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
          <span className="word">Dashboard</span>
        </h1>
        <div className="d-flex flex-column gap-4">
          <button className="btn btn-primary w-100">
            Link your Twitch account
          </button>
          <div>
            {/* <h4 className="mb-3 mt-2 fw-bold">
              <FontAwesomeIcon icon={faChartLine} className="me-3" />
              Today's Stats
            </h4> */}
            <div className="row gx-3 gy-3">
              <div className="col-12 col-md-4">
                <div className="panel p-3 pb-2 p-md-4 pb-md-3 d-flex flex-md-column align-items-center">
                  <div className="pb-2 flex-grow-1">
                    <FontAwesomeIcon icon={faHeart} className="me-2" />
                    Today's Followers
                  </div>
                  <h1 className="fw-bold fs-1">128</h1>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="panel p-3 pb-2 p-md-4 pb-md-3 d-flex flex-md-column align-items-center">
                  <div className="pb-2 flex-grow-1">
                    <FontAwesomeIcon icon={faStar} className="me-2" />
                    Today's Subscribers
                  </div>
                  <h1 className="fw-bold fs-1">64</h1>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="panel p-3 pb-2 p-md-4 pb-md-3 d-flex flex-md-column align-items-center">
                  <div className="pb-2 flex-grow-1">
                    <FontAwesomeIcon icon={faGem} className="me-2" />
                    Today's Bits
                  </div>
                  <h1 className="fw-bold fs-1">3200</h1>
                </div>
              </div>
            </div>
          </div>
          <div className="feed-panel-container">
            <Feed />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export { DashboardPage };

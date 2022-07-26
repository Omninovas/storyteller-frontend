import React from "react";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { Link } from "react-router-dom";

interface Props {
  sessionWrapper?: SessionWrapper;
  querySessionCallback: () => void;
}

function PageNotFound(props: Props) {
  return (
    <div>
      <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 pb-5">
        <img
          src="mascot/kitsune_pose1.png"
          className="img-fluid"
          width="400"
          alt="FakeYou Mascot"
        />
        <h1 className="display-5 fw-bold mb-3">Oops! Where are we?</h1>
        <h4 className="fw-normal mb-3 text-light text-center w-75">
          Sorry, we couldn't find the page you were looking for :(
        </h4>

        <Link to="/" className="mt-4 btn btn-primary">
          Back to main
        </Link>
      </div>
    </div>
  );
}

export { PageNotFound };

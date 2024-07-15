import React from "react";
import Button from "../Button";
import { faDiscord, faGoogle } from "@fortawesome/free-brands-svg-icons";

const SSOLoginButtons = () => {
  return (
    <>
      <div className="d-flex gap-3">
        <Button
          icon={faDiscord}
          variant="discord"
          label="Discord"
          className="w-100"
          onClick={() => {
            console.log("Discord Login Clicked");
          }}
        />
        <Button
          icon={faGoogle}
          variant="google"
          label="Google"
          className="w-100"
          onClick={() => {
            console.log("Google Login Clicked");
          }}
        />
      </div>

      <div className="d-flex gap-3 align-items-center my-3 fs-7">
        <hr className="w-100" />
        <div className="opacity-75 fw-medium">OR</div>
        <hr className="w-100" />
      </div>
    </>
  );
};

export default SSOLoginButtons;

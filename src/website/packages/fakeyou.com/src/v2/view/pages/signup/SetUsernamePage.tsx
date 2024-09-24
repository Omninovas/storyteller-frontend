import { faArrowRight, faUser } from "@fortawesome/pro-solid-svg-icons";
import { Button, Container, Input, Panel } from "components/common";
import React from "react";

function SetUsernamePage() {
  const handleConfirm = () => {
    console.log("Confirm");
  };

  return (
    <Container
      type="panel"
      className="mt-4 mt-lg-5 d-flex flex-column align-items-center"
    >
      <div className="w-100" style={{ maxWidth: "768px" }}>
        <Panel clear={true}>
          <div className="mb-4 d-flex flex-column w-100">
            <h2 className="fw-bold mb-1">Set your username</h2>
            <p>Choose a username for your account.</p>
          </div>
        </Panel>

        <Panel padding={true} className="w-100">
          <Input
            label="Username"
            placeholder="Username"
            icon={faUser}
            autoFocus={true}
            defaultValue="Random"
          />

          <div className="d-flex justify-content-end">
            <Button
              onClick={handleConfirm}
              label="Confirm"
              icon={faArrowRight}
              iconFlip={true}
              className="mt-4"
            />
          </div>
        </Panel>
      </div>
    </Container>
  );
}

export default SetUsernamePage;

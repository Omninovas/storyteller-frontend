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
      className="mt-3 mt-lg-5 d-flex align-items-center justify-content-center"
    >
      <Panel padding={true} style={{ maxWidth: "768px" }}>
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Set your username</h2>
          <p>Choose a username for your account.</p>
        </div>

        <Input
          label="Username"
          placeholder="Username"
          icon={faUser}
          autoFocus={true}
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
    </Container>
  );
}

export default SetUsernamePage;

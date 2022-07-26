import React from "react";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";

interface Props {
  sessionWrapper?: SessionWrapper;
  querySessionCallback: () => void;
}

function PageNotFound(props: Props) {

  return (
    <div>
      <h1>Page Not FOund</h1>
    </div>
  );
}

export { PageNotFound };

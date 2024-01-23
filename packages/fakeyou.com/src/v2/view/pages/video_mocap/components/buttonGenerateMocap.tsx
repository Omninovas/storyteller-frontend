import React from 'react';
import { v4 as uuidv4 } from "uuid";

import { EnqueueVideoMotionCapture } from "@storyteller/components/src/api/video_mocap";
import { Button } from "components/common/";
import { Action, State } from "../videoMocapReducer";

export default function ButtonGenerateMocap({
  t,
  pageState,
  dispatchPageState,
}: {
  t: Function;
  pageState: State;
  dispatchPageState: (action: Action) => void;
}) {
  const handleEnqueueMocapNet = () => {
    if (pageState.mediaFileToken) {
      const request = {
        video_source: pageState.mediaFileToken,
        uuid_idempotency_token: uuidv4(),
      };
      EnqueueVideoMotionCapture(request).then(res => {
        if (res.success && res.inference_job_token) {
          dispatchPageState({
            type: "enqueueMocapNetSuccess",
            payload: {
              inferenceJobToken: res.inference_job_token,
            },
          });
        }
      });
      dispatchPageState({ type: "enqueueMocapNet" });
    }
  };

  return (
    <Button
      label={t("button.generate")}
      onClick={handleEnqueueMocapNet}
      variant="primary"
    />
  );
}
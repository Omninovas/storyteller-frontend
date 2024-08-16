import React, { useEffect, useMemo, useRef } from "react";
import { InferenceJob } from "@storyteller/components/src/jobs/InferenceJob";
import { useInferenceJobs } from "hooks";
import { Panel } from "components/common";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardList } from "@fortawesome/pro-solid-svg-icons";
import { LivePortraitDetails } from "@storyteller/components/src/api/model_inference/GetModelInferenceJobStatus";

interface SessionLpInferenceResultsListProps {
  sessionSubscriptionsWrapper: any;
  onJobTokens: (
    maybeResultToken: string,
    jobToken: string,
    createdAt: Date,
    maybeLivePortraitDetails?: LivePortraitDetails
  ) => void;
  addSourceToken: (token: string) => void;
  addMotionToken: (token: string) => void;
}

export default function SessionLpInferenceResultsList({
  sessionSubscriptionsWrapper,
  onJobTokens,
  addMotionToken,
  addSourceToken,
}: SessionLpInferenceResultsListProps) {
  const { inferenceJobsByCategory } = useInferenceJobs();
  const hasInitialized = useRef(false);

  const livePortraitJobs = useMemo(() => {
    return inferenceJobsByCategory.get(0) || [];
  }, [inferenceJobsByCategory]);

  const lastProcessedJobToken = useRef<string | null>(null);

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
    } else {
      livePortraitJobs.forEach((job: InferenceJob) => {
        if (
          job.maybeResultToken &&
          job.jobToken !== lastProcessedJobToken.current
        ) {
          const livePortraitDetails = job.maybeLivePortraitDetails;

          if (livePortraitDetails) {
            const { source_media_file_token, face_driver_media_file_token } =
              livePortraitDetails;

            // Attempt to add the source token if not present
            addSourceToken(source_media_file_token);

            // Attempt to add the motion token if not present
            addMotionToken(face_driver_media_file_token);

            // Process the job after ensuring tokens are managed
            lastProcessedJobToken.current = job.jobToken;
            onJobTokens(
              job.maybeResultToken,
              job.jobToken,
              job.createdAt,
              livePortraitDetails
            );
          }
        }
      });
    }
  }, [livePortraitJobs, onJobTokens, addSourceToken, addMotionToken]);

  const jobContent = (
    <div>
      {livePortraitJobs.length > 0 ? (
        <div>
          {livePortraitJobs.map((job: InferenceJob, key: number) => (
            <div
              key={key}
              onClick={() => {
                if (job.maybeResultToken) {
                  onJobTokens(
                    job.maybeResultToken,
                    job.jobToken,
                    job.createdAt
                  );
                }
              }}
            >
              {job.maybeResultToken}
              {job.jobToken}
            </div>
          ))}
        </div>
      ) : (
        <div className="d-flex flex-column p-4 gap-3 text-center align-items-center justify-content-center">
          <FontAwesomeIcon icon={faClipboardList} className="display-6 mb-2" />
          <div>
            <h4 className="fw-semibold mb-1">title</h4>
            <p className="opacity-75 mb-2">subtitle</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Panel className="fy-session-lp-inference-jobs-list rounded" padding={true}>
      {jobContent}
    </Panel>
  );
}

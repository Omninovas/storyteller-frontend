import { useState } from "react";
import {
  JobsBySession,
  JobsBySessionResponse,
} from "@storyteller/components/src/api/jobs/JobsBySession";
import {
  FrontendInferenceJobType,
  InferenceJob,
} from "@storyteller/components/src/jobs/InferenceJob";
import { jobStateCanChange } from "@storyteller/components/src/jobs/JobStates";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import {
  GetJobStatus,
  GetJobStatusResponse,
} from "@storyteller/components/src/api/model_inference/GetJobStatus";
import { useInterval } from "hooks";

const JobCategoryToType = (jobCategory: string) => {
  switch (jobCategory) {
    case "lipsync_animation":
      return FrontendInferenceJobType.FaceAnimation;
    case "text_to_speech":
      return FrontendInferenceJobType.TextToSpeech;
    case "voice_conversion":
      return FrontendInferenceJobType.VoiceConversion;
    case "image_generation":
      return FrontendInferenceJobType.ImageGeneration;
    case "mocap":
      return FrontendInferenceJobType.VideoMotionCapture;
    case "workflow":
      return FrontendInferenceJobType.VideoWorkflow;
    case "format_conversion":
      return FrontendInferenceJobType.ConvertFbxtoGltf;
    case "convert_bvh_to_workflow":
      return FrontendInferenceJobType.EngineComposition;
    default:
      return FrontendInferenceJobType.TextToSpeech;
  }
};

export interface JobsPollingProps {
  debug?: boolean;
  sessionWrapper: SessionWrapper;
}

const newJobCategoryMap = (): Map<FrontendInferenceJobType, InferenceJob[]> => {
  let inferenceJobsByCategory = new Map();
  Object.keys(FrontendInferenceJobType)
    .filter(key => !isNaN(Number(key)))
    .forEach(key => inferenceJobsByCategory.set(Number(key), []));

  return inferenceJobsByCategory;
};

export default function useInferenceJobsPolling({
  debug,
  sessionWrapper,
}: JobsPollingProps) {
  const { user } = sessionWrapper?.sessionStateResponse || { user: null };

  const [inferenceJobs, inferenceJobsSet] = useState<InferenceJob[]>();
  const [byCategory, byCategorySet] = useState(newJobCategoryMap());

  // this boolean when set to true starts a useInterval loop, when false it runs clearInterval on that loop
  // this is to prevent memory leaks, and to update params provided to useInterval's onTick event.
  const [keepAlive, keepAliveSet] = useState(!!user);

  const interval = 2500;

  if (debug) console.log("☠️ keepAlive", keepAlive, inferenceJobs, byCategory);

  const onTick = async ({
    eventProps: { inferenceJobs: currentQueue },
  }: {
    eventProps: { inferenceJobs: JobsBySessionResponse };
  }) => {
    if (user) {
      JobsBySession("", {}).then((res: JobsBySessionResponse) => {
        if (res && res.jobs) {
          let newMap = new Map(newJobCategoryMap());
          const updatedJobs = res.jobs.map((job, i) => {
            const frontendJobType = JobCategoryToType(
              job.request.inference_category
            );

            const remappedJob = InferenceJob.fromResponse(job, frontendJobType);

            newMap.set(frontendJobType, [
              ...(newMap.get(frontendJobType) || []),
              remappedJob,
            ]);

            return remappedJob;
          });

          inferenceJobsSet(updatedJobs);
          byCategorySet(newMap);
          if (!updatedJobs.some(job => jobStateCanChange(job.jobState))) {
            keepAliveSet(false);
          }
        }
      });
    } else if (inferenceJobs && inferenceJobs.length) {
      const updatedJobs = await Promise.all(
        inferenceJobs.map(async (existingJob: InferenceJob) => {
          // const thing = await GetJobStatus(existingJob.jobToken, {});
          // return thing;
          return GetJobStatus(existingJob.jobToken, {}).then(
            (res: GetJobStatusResponse) => {
              const updatedJob = InferenceJob.fromResponse(
                res.state!,
                existingJob.frontendJobType
              );
              return updatedJob;
            }
          );
        })
      );

      console.log("🔵", updatedJobs);
      inferenceJobsSet(updatedJobs);
    }
  };

  const enqueueInferenceJob = (
    jobToken: string,
    frontendJobType: FrontendInferenceJobType
  ) => {
    if (user) {
      // reserving this space for later uses
    } else {
      keepAliveSet(false);
      const newJob = new InferenceJob(jobToken, frontendJobType);
      inferenceJobsSet([...(inferenceJobs || []), newJob]);
    }

    keepAliveSet(true);
  };

  useInterval({
    eventProps: { inferenceJobs },
    interval,
    onTick,
    locked: !keepAlive,
  });

  return {
    byCategory,
    inferenceJobsByCategory: byCategory,
    enqueueInferenceJob,
    inferenceJobs,
  };
}

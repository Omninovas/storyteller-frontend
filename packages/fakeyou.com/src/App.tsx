import "./AppNew.scss";
// import "./AppOld.scss";
// import "./v2/view/_css/footer.scss";
import "scss/custom-bootstrap.scss";
import React, { useCallback, useEffect, useState } from "react";
import { ApiConfig } from "@storyteller/components";
import {
  DetectLocale,
  DetectLocaleIsOk,
} from "@storyteller/components/src/api/locale/DetectLocale";
import { Language } from "@storyteller/components/src/i18n/Language";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import PageContainer from "./v2/view/PageContainer";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
// import { PosthogClient } from "@storyteller/components/src/analytics/PosthogClient";
import { SessionSubscriptionsWrapper } from "@storyteller/components/src/session/SessionSubscriptionsWrapper";
import {
  TtsInferenceJob,
  TtsInferenceJobStateResponsePayload,
} from "@storyteller/components/src/jobs/TtsInferenceJobs";
import {
  W2lInferenceJob,
  W2lInferenceJobStateResponsePayload,
} from "@storyteller/components/src/jobs/W2lInferenceJobs";
import {
  TtsModelUploadJob,
  TtsModelUploadJobStateResponsePayload,
} from "@storyteller/components/src/jobs/TtsModelUploadJobs";
import {
  W2lTemplateUploadJob,
  W2lTemplateUploadJobStateResponsePayload,
} from "@storyteller/components/src/jobs/W2lTemplateUploadJobs";
import { jobStateCanChange } from "@storyteller/components/src/jobs/JobStates";
import { TtsModelListItem } from "@storyteller/components/src/api/tts/ListTtsModels";
import { TtsCategoryType } from "./AppWrapper";
import { FAKEYOU_MERGED_TRANSLATIONS } from "./_i18n/FakeYouTranslations";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { VocoderUploadJob } from "@storyteller/components/src/jobs/VocoderUploadJobs";
import {
  GetRemoteDownloadJobStatus,
  GetRemoteDownloadJobStatusIsOk,
} from "@storyteller/components/src/api/remote_downloads/GetRemoteDownloadJobStatus";
import { GetComputedTtsCategoryAssignmentsSuccessResponse } from "@storyteller/components/src/api/category/GetComputedTtsCategoryAssignments";
import {
  AvailableLanguageKey,
  AVAILABLE_LANGUAGE_MAP,
  ENGLISH_LANGUAGE,
} from "./_i18n/AvailableLanguageMap";
import {
  FrontendInferenceJobType,
  InferenceJob,
} from "@storyteller/components/src/jobs/InferenceJob";
import {
  GetModelInferenceJobStatus,
  GetModelInferenceJobStatusIsOk,
} from "@storyteller/components/src/api/model_inference/GetModelInferenceJobStatus";
import { VoiceConversionModelUploadJob } from "@storyteller/components/src/jobs/VoiceConversionModelUploadJob";
import { VoiceConversionModelListItem } from "@storyteller/components/src/api/voice_conversion/ListVoiceConversionModels";
import HttpBackend from "i18next-http-backend";

import { InferenceJobs } from "components/providers";

// NB: We're transitioning over to this instance of i18n-next that loads translations over HTTP from Json Files.
// The old i18n-next instance (see below) bakes in translations into the compiled javascript blob.
// This new instance uses the Locize paid service to manage translation strings on their website. It's automated,
// can easily sync to version control, and makes translation easy to maintain across a wide number of languages.
export const i18n2 = i18n.createInstance();

// OLD i18n-next instance
// This instance of i18n-next should not be used for new translations going forward.
// All of the translations behind this instance are backed into the javascript app at compile time and are manually
// curated and managed, which is a maintainability nightmare. In time, the above 'i18n2' instance will take over
// and we can remove this instance.
i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    // the translations
    // (tip move them in a JSON file and import them,
    // or even better, manage them via a UI: https://react.i18next.com/guides/multiple-translation-files#manage-your-translations-with-a-management-gui)
    resources: FAKEYOU_MERGED_TRANSLATIONS,
    fallbackLng: "en",

    // For finding 'Trans' component keys.
    debug: false,

    interpolation: {
      escapeValue: false, // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    },
  });

i18n2.use(HttpBackend).init({
  fallbackLng: "en",
  debug: false,
  backend: {
    // This is the path localizations are loaded from.
    loadPath: "/locales/{{lng}}/{{ns}}.json",
  },
});

enum MigrationMode {
  NEW_VOCODES,
  OLD_VOCODES,
}

function initInferenceJobsByCategoryMap() : Map<FrontendInferenceJobType, InferenceJob[]> {
    let inferenceJobsByCategory = new Map();
    inferenceJobsByCategory.set(FrontendInferenceJobType.FaceAnimation, []);
    inferenceJobsByCategory.set(FrontendInferenceJobType.TextToSpeech, []);
    inferenceJobsByCategory.set(FrontendInferenceJobType.VoiceConversion, []);
    return inferenceJobsByCategory;
}

const isMacOs = () => ["Macintosh", "MacIntel", "MacPPC", "Mac68K", "darwin"].indexOf(window.navigator.platform) > -1; // https://stackoverflow.com/a/38241481


interface appTypes {
  allTtsCategories: TtsCategoryType[],
  allTtsCategoriesByTokenMap: Map<string, TtsCategoryType>,
  allTtsModelsByTokenMap: Map<string, TtsModelListItem>,
  allTtsModels: TtsModelListItem[],
  computedTtsCategoryAssignments?: GetComputedTtsCategoryAssignmentsSuccessResponse,
  dropdownCategories: TtsCategoryType[][],
  enableSpectrograms?: boolean,
  flashVocodesNotice: boolean,
  maybeSelectedTtsModel?: TtsModelListItem,
  selectedCategories: TtsCategoryType[],
  selectedTtsLanguageScope: string,
  setAllTtsCategories: (allTtsCategories: TtsCategoryType[]) => void,
  setComputedTtsCategoryAssignments: (
    categoryAssignments: GetComputedTtsCategoryAssignmentsSuccessResponse
  ) => void,
  setAllTtsModels: (allTtsModels: TtsModelListItem[]) => void,
  setDropdownCategories: (dropdownCategories: TtsCategoryType[][]) => void,
  setMaybeSelectedTtsModel: (maybeSelectedTtsModel: TtsModelListItem) => void,
  setSelectedCategories: (selectedCategories: TtsCategoryType[]) => void,
  setSelectedTtsLanguageScope: (selectedTtsLanguageScope: string) => void,
  ttsModelsByCategoryToken: Map<string, Set<TtsModelListItem>>,
};

// TODO: Port to functional component
const App = ({ allTtsCategories, allTtsCategoriesByTokenMap, allTtsModels, allTtsModelsByTokenMap, computedTtsCategoryAssignments, dropdownCategories, flashVocodesNotice, maybeSelectedTtsModel, selectedCategories, selectedTtsLanguageScope, setAllTtsCategories, setAllTtsModels, setComputedTtsCategoryAssignments, setDropdownCategories, setMaybeSelectedTtsModel, setSelectedCategories, setSelectedTtsLanguageScope, ttsModelsByCategoryToken }: appTypes ) => {
  let showTwitchNotice = !isMacOs();
  showTwitchNotice = false; // TODO: Temporarily disabled.
  let getInferenceJobs = initInferenceJobsByCategoryMap();

  const [sessionWrapper, sessionWrapperSet] = useState<SessionWrapper>(SessionWrapper.emptySession());
  const [sessionSubscriptionsWrapper, sessionSubscriptionsWrapperSet] = useState<SessionSubscriptionsWrapper>(SessionSubscriptionsWrapper.emptySubscriptions());
  const [isShowingVocodesNotice, isShowingVocodesNoticeSet] = useState<boolean>(flashVocodesNotice);
  const [isShowingLanguageNotice, isShowingLanguageNoticeSet] = useState<boolean>(false);
  const [displayLanguage, displayLanguageSet] = useState<Language>(Language.English);
  const [primaryLanguageCode, primaryLanguageCodeSet] = useState<string>('en');
  const [isShowingTwitchTtsNotice, isShowingTwitchTtsNoticeSet] = useState<boolean>(showTwitchNotice);
  const [isShowingPleaseFollowNotice, isShowingPleaseFollowNoticeSet] = useState<boolean>(false);
  const [isShowingBootstrapLanguageNotice, isShowingBootstrapLanguageNoticeSet] = useState<boolean>(false);
  const [ttsInferenceJobs, ttsInferenceJobsSet] = useState<Array<TtsInferenceJob>>([]);
  const [w2lInferenceJobs, w2lInferenceJobsSet] = useState<Array<W2lInferenceJob>>([]);
  const [ttsModelUploadJobs, ttsModelUploadJobsSet] = useState<Array<TtsModelUploadJob>>([]);
  const [w2lTemplateUploadJobs, w2lTemplateUploadJobsSet] = useState<Array<W2lTemplateUploadJob>>([]);
  const [vocoderUploadJobs, vocoderUploadJobsSet] = useState<Array<VocoderUploadJob>>([]);
  const [voiceConversionModelUploadJobs, voiceConversionModelUploadJobsSet] = useState<Array<VoiceConversionModelUploadJob>>([]);
  const [inferenceJobs, inferenceJobsSet] = useState<Array<InferenceJob>>([]);
  const [inferenceJobsByCategory, inferenceJobsByCategorySet] = useState<Map<FrontendInferenceJobType, Array<InferenceJob>>>(getInferenceJobs);
  const [textBuffer, textBufferSet] = useState<string>("");
  const [voiceConversionModels, voiceConversionModelsSet] = useState<VoiceConversionModelListItem[]>([]);
  const [maybeSelectedVoiceConversionModel, maybeSelectedVoiceConversionModelSet] = useState<VoiceConversionModelListItem | undefined>(undefined);

  const enqueueInferenceJob = (jobToken: string, frontendJobType: FrontendInferenceJobType) => {
    const newJob = new InferenceJob(jobToken, frontendJobType);
    let newInferenceJobs = inferenceJobs.concat([newJob]);

    inferenceJobsSet(newInferenceJobs);
  };

  const enqueueTtsModelUploadJob = (jobToken: string) => {
    const newJob = new TtsModelUploadJob(jobToken);
    let newModelUploadJobs = ttsModelUploadJobs.concat([newJob]);

    ttsModelUploadJobsSet(newModelUploadJobs);
  };

  const enqueueTtsJob = (jobToken: string) => {
    const newJob = new TtsInferenceJob(jobToken);
    let newInferenceJobs = ttsInferenceJobs.concat([newJob]);

    ttsInferenceJobsSet(newInferenceJobs);
  };

  const enqueueVocoderUploadJob = (jobToken: string) => {
    const newJob = new VocoderUploadJob(jobToken);
    let newUploadJobs = vocoderUploadJobs.concat([newJob]);
    vocoderUploadJobsSet(newUploadJobs);
  };

  const enqueueVoiceConversionModelUploadJob = (jobToken: string) => {
    const newJob = new VoiceConversionModelUploadJob(jobToken);
    let newUploadJobs = voiceConversionModelUploadJobs.concat([newJob]);
    voiceConversionModelUploadJobsSet(newUploadJobs);
  };

  const enqueueW2lJob = (jobToken: string) => {
    const newJob = new W2lInferenceJob(jobToken);
    let newInferenceJobs = w2lInferenceJobs.concat([newJob]);

    w2lInferenceJobsSet(newInferenceJobs);
  };

  const enqueueW2lTemplateUploadJob = (jobToken: string) => {
    const newJob = new W2lTemplateUploadJob(jobToken);
    let newInferenceJobs = w2lTemplateUploadJobs.concat([newJob]);

    w2lTemplateUploadJobsSet(newInferenceJobs);
  };

  const pollJobs = useCallback(() => {

    const checkTtsJob = (jobToken: string) => {
      const api = new ApiConfig();
      const endpointUrl = api.getTtsInferenceJobState(jobToken);

      fetch(endpointUrl, {
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      })
        .then((res) => res.json())
        .then((response) => {
          const jobResponse: TtsInferenceJobStateResponsePayload = response;

          if (jobResponse === undefined || jobResponse.state === undefined) {
            return;
          }

          let updatedJobs: Array<TtsInferenceJob> = [];

          ttsInferenceJobs.forEach((existingJob) => {
            if (
              existingJob.jobToken !== jobResponse.state!.job_token ||
              !jobStateCanChange(existingJob.jobState)
            ) {
              updatedJobs.push(existingJob);
              return;
            }

            let updatedJob = TtsInferenceJob.fromResponse(jobResponse.state!);
            updatedJobs.push(updatedJob);
          });

          ttsInferenceJobsSet(updatedJobs);
        })
        .catch((e) => {
          /* Ignore. */
        });
    };

    const checkInferenceJob = async (jobToken: string) => {
      const lookupResult = await GetModelInferenceJobStatus(jobToken);

      let inferenceJobsByCategory = initInferenceJobsByCategoryMap();

      if (GetModelInferenceJobStatusIsOk(lookupResult)) {
        let updatedJobs: Array<InferenceJob> = [];

        inferenceJobs.forEach((existingJob) => {
          if (
            existingJob.jobToken !== lookupResult.state!.job_token ||
            !jobStateCanChange(existingJob.jobState)
          ) {
            updatedJobs.push(existingJob);
            inferenceJobsByCategory.get(existingJob.frontendJobType)?.push(existingJob);
            return;
          }

          let updatedJob = InferenceJob.fromResponse(
            lookupResult.state!, 
            existingJob.frontendJobType
          );

          updatedJobs.push(updatedJob);
          inferenceJobsByCategory.get(updatedJob.frontendJobType)?.push(updatedJob);
        });

        inferenceJobsSet(updatedJobs);
        inferenceJobsByCategorySet(inferenceJobsByCategory);
      }
    };

    const checkTtsModelUploadJob = (jobToken: string) => {
      console.log("🌳 checkTtsModelUploadJob",);
      const api = new ApiConfig();
      const endpointUrl = api.getTtsModelUploadJobState(jobToken);

      fetch(endpointUrl, {
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      })
        .then((res) => res.json())
        .then((response) => {
          const jobResponse: TtsModelUploadJobStateResponsePayload = response;

          if (jobResponse === undefined || jobResponse.state === undefined) {
            return;
          }

          let updatedJobs: Array<TtsModelUploadJob> = [];
          ttsModelUploadJobs.forEach((existingJob) => {
            if (
              existingJob.jobToken !== jobResponse.state!.job_token ||
              !jobStateCanChange(existingJob.jobState)
            ) {
              updatedJobs.push(existingJob);
              return;
            }

            let updatedJob = TtsModelUploadJob.fromResponse(jobResponse.state!);
            updatedJobs.push(updatedJob);
          });

          ttsModelUploadJobsSet(updatedJobs);
        })
        .catch((e) => {
          /* Ignore. */
        });
    };
    const checkVocoderUploadJob = async (jobToken: string) => {
      const lookupResult = await GetRemoteDownloadJobStatus(jobToken);

      if (GetRemoteDownloadJobStatusIsOk(lookupResult)) {
        let updatedJobs: Array<VocoderUploadJob> = [];

        vocoderUploadJobs.forEach((existingJob) => {
          if (
            existingJob.jobToken !== lookupResult.state!.job_token ||
            !jobStateCanChange(existingJob.jobState)
          ) {
            updatedJobs.push(existingJob);
            return;
          }

          let updatedJob = VocoderUploadJob.fromResponse(lookupResult.state!);
          updatedJobs.push(updatedJob);
        });

        vocoderUploadJobsSet(updatedJobs);
      }
    };

    const checkVoiceConversionModelUploadJob = async (jobToken: string) => {
      const lookupResult = await GetRemoteDownloadJobStatus(jobToken);

      if (GetRemoteDownloadJobStatusIsOk(lookupResult)) {
        let updatedJobs: Array<VocoderUploadJob> = [];

        voiceConversionModelUploadJobs.forEach((existingJob) => {
          if (
            existingJob.jobToken !== lookupResult.state!.job_token ||
            !jobStateCanChange(existingJob.jobState)
          ) {
            updatedJobs.push(existingJob);
            return;
          }

          let updatedJob = VoiceConversionModelUploadJob.fromResponse(lookupResult.state!);
          updatedJobs.push(updatedJob);
        });

        voiceConversionModelUploadJobsSet(updatedJobs);
      }
    };

    const checkW2lJob = (jobToken: string) => {
      const api = new ApiConfig();
      const endpointUrl = api.getW2lInferenceJobState(jobToken);

      fetch(endpointUrl, {
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      })
        .then((res) => res.json())
        .then((response) => {
          const jobResponse: W2lInferenceJobStateResponsePayload = response;

          if (jobResponse === undefined || jobResponse.state === undefined) {
            return;
          }

          let updatedJobs: Array<W2lInferenceJob> = [];
          w2lInferenceJobs.forEach((existingJob) => {
            if (
              existingJob.jobToken !== jobResponse.state!.job_token ||
              !jobStateCanChange(existingJob.jobState)
            ) {
              updatedJobs.push(existingJob);
              return;
            }

            let updatedJob = W2lInferenceJob.fromResponse(jobResponse.state!);
            updatedJobs.push(updatedJob);
          });

          w2lInferenceJobsSet(updatedJobs);
        })
        .catch((e) => {
          /* Ignore. */
        });
    };
    const checkW2lTemplateUploadJob = (jobToken: string) => {
      const api = new ApiConfig();
      const endpointUrl = api.getW2lTemplateUploadJobState(jobToken);

      fetch(endpointUrl, {
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      })
        .then((res) => res.json())
        .then((response) => {
          const jobResponse: W2lTemplateUploadJobStateResponsePayload = response;

          if (jobResponse === undefined || jobResponse.state === undefined) {
            return;
          }

          let updatedJobs: Array<W2lTemplateUploadJob> = [];

          w2lTemplateUploadJobs.forEach((existingJob) => {
            if (
              existingJob.jobToken !== jobResponse.state!.job_token ||
              !jobStateCanChange(existingJob.jobState)
            ) {
              updatedJobs.push(existingJob);
              return;
            }

            let updatedJob = W2lTemplateUploadJob.fromResponse(
              jobResponse.state!
            );
            updatedJobs.push(updatedJob);
          });

          w2lTemplateUploadJobsSet(updatedJobs);
        })
        .catch((e) => {
          /* Ignore. */
        });
    };
    const jobChecks: {  [key: string]: Function } = {
      inferenceJobs: checkInferenceJob,
      ttsInferenceJobs: checkTtsJob,
      ttsModelUploadJobs: checkTtsModelUploadJob,
      vocoderUploadJobs: checkVocoderUploadJob,
      voiceConversionModelUploadJobs: checkVoiceConversionModelUploadJob,
      w2lInferenceJobs: checkW2lJob,
      w2lTemplateUploadJobs: checkW2lTemplateUploadJob,
    };


    const allJobs: { [key: string]: Array<any> } = { inferenceJobs,ttsInferenceJobs,ttsModelUploadJobs,vocoderUploadJobs,voiceConversionModelUploadJobs,w2lInferenceJobs,w2lTemplateUploadJobs };

      Object.keys(allJobs).forEach((key: string) =>
        allJobs[key].forEach(job => {
          if (jobStateCanChange(job.jobState)) {
            jobChecks[key](job.jobToken);
          }
      }));
    },[ inferenceJobs,ttsInferenceJobs,ttsModelUploadJobs,vocoderUploadJobs,voiceConversionModelUploadJobs,w2lInferenceJobs,w2lTemplateUploadJobs ]);

  const queryLanguage = async () => {
    let locale = await DetectLocale();
    if (DetectLocaleIsOk(locale)) {
      // NB: We treat the language preference as being the order in the array.
      //  As of 2023-01-14, the backend does not handle quality values / q-weights,
      //  so these may be slightly wrong. An adjustment to the server will fix this.

      let preferredLanguage = ENGLISH_LANGUAGE;

      for (let languageCode of locale.language_codes) {
        let maybeLanguage = AVAILABLE_LANGUAGE_MAP[languageCode as AvailableLanguageKey];

        if (maybeLanguage !== undefined) {
          preferredLanguage = maybeLanguage;
          break;
        }
      }

      isShowingLanguageNoticeSet(false);
      displayLanguageSet(preferredLanguage.language);
      primaryLanguageCodeSet(preferredLanguage.languageCode);
      isShowingPleaseFollowNoticeSet(preferredLanguage.showPleaseFollowNotice);
      isShowingBootstrapLanguageNoticeSet(preferredLanguage.showBootstrapLanguageNotice);

      i18n.changeLanguage(preferredLanguage.languageCode);
    }
  };

  const querySession = async () => {
    const newSessionWrapper = await SessionWrapper.lookupSession();
    // const username = sessionWrapper.getDisplayName();
    // if (username !== undefined) {
    //   // Track only logged-in users (for now)
    //   PosthogClient.enablePosthog();
    //   PosthogClient.setUsername(username);
    // }

    sessionWrapperSet(newSessionWrapper);
  };

  const querySessionSubscriptions = async (debug = "") => {
    console.log("😎 location: ", debug);
    const newSessionSubWrapper =
      await SessionSubscriptionsWrapper.lookupActiveSubscriptions();
    sessionSubscriptionsWrapperSet(newSessionSubWrapper);
  };

  const [appLoaded,appLoadedSet] = useState(false);

  useEffect(() => {
    // let loaded;
    // Check to see if there is a cookie for darkMode;
    if (!window.localStorage.getItem("darkMode")) {
      // if not, set one to false to ensure we are defualting to dark mode.
      window.localStorage.setItem("darkMode", "false");
    }
    // Check to see if there is a cookie for lowSpec;
    if (!window.localStorage.getItem("lowSpec")) {
      // if not, set one to true to ensure we are defualting to low spec mode.
      window.localStorage.setItem("lowSpec", "true");
    }
    queryLanguage();
    querySession();

    if (!appLoaded) {
      appLoadedSet(true);
      console.log("🐏",appLoaded);
      querySessionSubscriptions("initial");

      // setInterval(() => {
      //   console.log("💗",);
      //   pollJobs();
      // }, 1000);
    }

          setInterval(() => {
        console.log("💗",);
        pollJobs();
      }, 1000);
          
        setInterval(async () => {
          console.log("💎",);
      await querySession();
      await querySessionSubscriptions("60000 interval");
    }, 60000);
    // TODO: Use websockets, this is dumb


  },[appLoaded,pollJobs]);

  return <BrowserRouter>
    <div id="main" className="bg-gradient">
        <div id="viewable">

            <div className="migrationComponentWrapper">
            <InferenceJobs {...{ byCategory: inferenceJobsByCategory }}>
              <Switch>
                <Route path="/">
                  <PageContainer
                    { ...{
                      allTtsCategories,
                      allTtsCategoriesByTokenMap,
                      allTtsModelsByTokenMap,
                      clearBootstrapLanguageNotice: () => isShowingBootstrapLanguageNoticeSet(false),
                      clearLanguageNotice: () => isShowingLanguageNoticeSet(false),
                      clearPleaseFollowNotice: () => isShowingPleaseFollowNoticeSet(false),
                      clearTwitchTtsNotice: () => isShowingTwitchTtsNoticeSet(false),
                      clearTextBuffer: () => textBufferSet(""),
                      clearVocodesNotice: () => isShowingVocodesNoticeSet(false),
                      computedTtsCategoryAssignments,
                      displayLanguage,
                      dropdownCategories,
                      enqueueInferenceJob,
                      enqueueTtsJob,
                      enqueueTtsModelUploadJob,
                      enqueueVocoderUploadJob,
                      enqueueVoiceConversionModelUploadJob,
                      enqueueW2lJob,
                      enqueueW2lTemplateUploadJob,
                      inferenceJobs,
                      inferenceJobsByCategory,
                      isShowingBootstrapLanguageNotice,
                      isShowingLangaugeNotice: isShowingLanguageNotice,
                      isShowingPleaseFollowNotice,
                      isShowingTwitchTtsNotice,
                      isShowingVocodesNotice,
                      maybeSelectedTtsModel,
                      maybeSelectedVoiceConversionModel,
                      primaryLanguageCode,
                      querySessionAction: querySession,
                      querySessionSubscriptionsAction: querySessionSubscriptions,
                      selectedCategories,
                      selectedTtsLanguageScope,
                      sessionSubscriptionsWrapper,
                      sessionWrapper,
                      setAllTtsCategories,
                      setVoiceConversionModels: voiceConversionModelsSet,
                      setComputedTtsCategoryAssignments,
                      setDropdownCategories,
                      setMaybeSelectedTtsModel,
                      setMaybeSelectedVoiceConversionModel: maybeSelectedVoiceConversionModelSet,
                      setSelectedCategories,
                      setSelectedTtsLanguageScope,
                      setTextBuffer: textBufferSet,
                      setTtsModels: setAllTtsModels,
                      textBuffer,
                      ttsInferenceJobs,
                      ttsModels: allTtsModels,
                      ttsModelsByCategoryToken,
                      ttsModelUploadJobs,
                      vocoderUploadJobs,
                      voiceConversionModels,
                      voiceConversionModelUploadJobs,
                      w2lInferenceJobs,
                      w2lTemplateUploadJobs
                    }}
                  />
                </Route>
              </Switch>
            </InferenceJobs>
            </div>
          </div>

    </div>
  </BrowserRouter>;
};

export { App, MigrationMode, TtsInferenceJob, W2lInferenceJob };

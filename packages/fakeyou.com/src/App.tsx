import "./AppNew.scss";
import "./AppOld.scss";
import "./v2/view/_css/footer.scss";

import React, { useEffect, useState } from "react";
import { ApiConfig } from "@storyteller/components";
import {
  DetectLocale,
  DetectLocaleIsOk,
} from "@storyteller/components/src/api/locale/DetectLocale";
import { Language } from "@storyteller/components/src/i18n/Language";
import { BrowserRouter, Route, Switch } from "react-router-dom";
import { PageContainer } from "./v2/view/PageContainer";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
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
import { FrontendInferenceJobType, InferenceJob } from "@storyteller/components/src/jobs/InferenceJob";
import { GetModelInferenceJobStatus, GetModelInferenceJobStatusIsOk } from "@storyteller/components/src/api/model_inference/GetModelInferenceJobStatus";
import { VoiceConversionModelUploadJob } from "@storyteller/components/src/jobs/VoiceConversionModelUploadJob";
import { VoiceConversionModelListItem } from "@storyteller/components/src/api/voice_conversion/ListVoiceConversionModels";

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    // the translations
    // (tip move them in a JSON file and import them,
    // or even better, manage them via a UI: https://react.i18next.com/guides/multiple-translation-files#manage-your-translations-with-a-management-gui)
    resources: FAKEYOU_MERGED_TRANSLATIONS,
    //lng: 'en', // if you're using a language detector, do not define the lng option
    fallbackLng: "en",

    // For finding 'Trans' component keys.
    debug: false,

    interpolation: {
      escapeValue: false, // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    },
  });

enum MigrationMode {
  NEW_VOCODES,
  OLD_VOCODES,
}

function newVocodes() {
  const discord = /discord/i.test(navigator.userAgent || "");
  const twitter = /twitter/i.test(navigator.userAgent || "");
  const alphaCookie = document.cookie.includes("enable-alpha");
  return discord || twitter || alphaCookie;
}

function initInferenceJobsByCategoryMap() : Map<FrontendInferenceJobType, InferenceJob[]> {
    let inferenceJobsByCategory = new Map();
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
const App = ({ flashVocodesNotice }: appTypes ) => {
  const alphaCheck = newVocodes() || true;
  const migrationCheck = alphaCheck ? MigrationMode.NEW_VOCODES : MigrationMode.OLD_VOCODES;
  let showTwitchNotice = !isMacOs();
  showTwitchNotice = false; // TODO: Temporarily disabled.
  let getInferenceJobs = initInferenceJobsByCategoryMap();

  const [enableAlpha, enableAlphaSet] = useState<boolean>(alphaCheck);
  const [migrationMode, migrationModeSet] = useState<MigrationMode>(migrationCheck);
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

      console.log('🌩',locale.language_codes);

      isShowingLanguageNoticeSet(false);
      displayLanguageSet(preferredLanguage.language);
      primaryLanguageCodeSet(preferredLanguage.languageCode);
      isShowingPleaseFollowNoticeSet(preferredLanguage.showPleaseFollowNotice);
      isShowingBootstrapLanguageNoticeSet(preferredLanguage.showBootstrapLanguageNotice);

      i18n.changeLanguage(preferredLanguage.languageCode);
    }
  };

  useEffect(() => {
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
  },[]);

  return <BrowserRouter>
    <div id="main" className="bg-gradient">
  {/*    <div className="animation-wrapper">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
      </div>*/}

    </div>
  </BrowserRouter>;
};

export { App, MigrationMode, TtsInferenceJob, W2lInferenceJob };

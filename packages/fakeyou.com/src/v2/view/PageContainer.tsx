import React from "react";
import ComponentsLibrary from "./pages/components_library";
import { AboutPage } from "./pages/about/about_page/AboutPage";
import { GuidePage } from "./pages/about/guide_page/GuidePage";
import { FirehoseEventListPage } from "./pages/firehose/FirehoseEventListPage";
import { LoginPage } from "./pages/login/LoginPage";
import { ModerationFc } from "./pages/moderation/moderation_main/ModerationFc";
import { ModerationIpBanListFc } from "./pages/moderation/moderation_ip_ban_list/ModerationIpBanListFc";
import { ModerationViewIpBanFc } from "./pages/moderation/moderation_view_ip_ban/ModerationViewIpBanFc";
import FaceAnimator from "./pages/face_animator";
import VideoMocap from "./pages/video_mocap";
import VideoStyleTransfer from "./pages/video_styletransfer";
import { ProfileEditFc } from "./pages/profile/profile_edit/ProfileEditFc";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { SessionSubscriptionsWrapper } from "@storyteller/components/src/session/SessionSubscriptionsWrapper";
import { SignupPage } from "./pages/signup/SignupPage";
import {
  Switch,
  Route,
  withRouter,
  RouteComponentProps,
} from "react-router-dom";
import { TermsPage } from "./pages/about/terms_page/TermsPage";
import { TtsInferenceJob, W2lInferenceJob } from "../../App";
import { TtsModelDeletePage } from "./pages/tts/tts_model_delete/TtsModelDeletePage";
import { TtsModelEditPage } from "./pages/tts/tts_model_edit/TtsModelEditPage";
import { TtsModelUploadJob } from "@storyteller/components/src/jobs/TtsModelUploadJobs";
import { VocoderUploadJob } from "@storyteller/components/src/jobs/VocoderUploadJobs";
import { VoiceConversionModelUploadJob } from "@storyteller/components/src/jobs/VoiceConversionModelUploadJob";
import { TtsModelViewPage } from "./pages/tts/tts_model_view/TtsModelViewPage";
import { TtsResultDeletePage } from "./pages/tts/tts_result_delete/TtsResultDeletePage";
import { TtsResultViewPage } from "./pages/tts/tts_result_view/TtsResultViewPage";
import { ContributeIndexPage } from "./pages/contribute/ContributeIndexPage";

import { UploadTtsModelPage } from "./pages/upload/UploadTtsModelPage";
import { UploadW2lPhotoPage } from "./pages/upload/UploadW2lPhotoPage";
import { UploadW2lVideoPage } from "./pages/upload/UploadW2lVideoPage";
import { UploadVocoderPage } from "./pages/upload/UploadVocoderPage";
import { UploadVoiceConversionModel } from "./pages/upload/UploadVoiceConversionModel";
import UploadSdWeightPage from "./pages/upload/UploadSdWeightPage";
import UploadLoraWeightPage from "./pages/upload/UploadLoraWeightPage";
import UploadWorkflowPage from "./pages/upload/UploadWorkflowPage";

import { W2lResultViewPage } from "./pages/w2l/w2l_result_view/W2lResultViewPage";
import { W2lTemplateListPage } from "./pages/w2l/w2l_template_list/W2lTemplateListPage";
import { W2lTemplateUploadJob } from "@storyteller/components/src/jobs/W2lTemplateUploadJobs";
import { W2lTemplateViewPage } from "./pages/w2l/w2l_template_view/W2lTemplateViewPage";
import { TtsResultEditPage } from "./pages/tts/tts_result_edit/TtsResultEditPage";
import { W2lResultEditPage } from "./pages/w2l/w2l_result_edit/W2lResultEditPage";
import { W2lTemplateDeletePage } from "./pages/w2l/w2l_template_delete/W2lTemplateDeletePage";
import { W2lTemplateEditPage } from "./pages/w2l/w2l_template_edit/W2lTemplateEditPage";
import { W2lResultDeletePage } from "./pages/w2l/w2l_result_delete/W2lResultDeletePage";
import { W2lTemplateApprovePage } from "./pages/w2l/w2l_template_approve/W2lTemplateApprovePage";
import { TtsModelListPage } from "./pages/tts/tts_model_list/TtsModelListPage";
import { TtsModelListItem } from "@storyteller/components/src/api/tts/ListTtsModels";
import { ProfileBanFc } from "./pages/profile/profile_ban/ProfileBanFc";
import { ModerationUserListFc } from "./pages/moderation/moderation_user_list/ModerationUserList";
import { LeaderboardPage } from "./pages/leaderboard/LeaderboardPage";
import { ModerationJobStatsFc } from "./pages/moderation/moderation_job_stats/ModerationJobStatsFc";
import { ModerationPendingW2lTemplatesFc } from "./pages/moderation/moderation_pending_w2l_templates/ModerationPendingW2lTemplatesFc";
import { ModerationVoiceStatsFc } from "./pages/moderation/moderation_voice_stats/ModerationVoiceStatsFc";
import { CreateCategoryPage } from "./pages/category/CreateCategoryPage";
import { TtsEditCategoriesPage } from "./pages/tts/tts_edit_categories/TtsEditCategoriesPage";
import { ModerationTtsCategoryListPage } from "./pages/moderation/categories/ModerationTtsCategoryListPage";
import { ModerationTtsCategoryEditPage } from "./pages/moderation/categories/ModerationTtsCategoryEditPage";
import { ModerationCategoryDeletePage } from "./pages/moderation/categories/ModerationCategoryDeletePage";
import { TtsCategoryType } from "../../AppWrapper";
import { PatronPage } from "./pages/patrons/PatronPage";
import { Language } from "@storyteller/components/src/i18n/Language";
import { VoiceCloneRequestPage } from "./pages/clone_voice_requests/VoiceCloneRequestPage";
import { VocodesPage } from "./pages/vocodes/VocodesPage";

import { PricingPage } from "./pages/premium/PricingPage";
import { CheckoutSuccessPage } from "./pages/premium/CheckoutSuccessPage";
import { CheckoutCancelPage } from "./pages/premium/CheckoutCancelPage";
import { PortalSuccessPage } from "./pages/premium/PortalSuccessPage";
import { PrivacyPage } from "./pages/about/privacy_page/PrivacyPage";
import { GetComputedTtsCategoryAssignmentsSuccessResponse } from "@storyteller/components/src/api/category/GetComputedTtsCategoryAssignments";
import { NewsPage } from "./pages/news/NewsPage";
import { LandingPage } from "./pages/landing/LandingPage";
import { ChannelsPage } from "./pages/channels/Channels";
import { TrumpTtsPage } from "./pages/character/trump/TrumpTtsPage";
import {
  FrontendInferenceJobType,
  InferenceJob,
} from "@storyteller/components/src/jobs/InferenceJob";
//import { LandingPage } from "./pages/landing/LandingPage";
import { VcModelListPage } from "./pages/vc/vc_model_list/VcModelListPage";

import { VoiceConversionModelListItem } from "@storyteller/components/src/api/voice_conversion/ListVoiceConversionModels";
import { CommunityCommissionsPage } from "./pages/contest/CommunityCommissionsPage";
import { ProductUsageInfoPage } from "./pages/product_usage_info/ProductUsageInfoPage";
import { GenerateSpeechPage } from "./pages/generate_speech/GenerateSpeechPage";
import VcModelViewPage from "./pages/vc/vc_model_view/VcModelViewPage";
import VcModelEditPage from "./pages/vc/vc_model_edit/VcModelEditPage";
import VcModelDeletePage from "./pages/vc/vc_model_delete/VcModelDeletePage";
import { StorytellerStudioListPage } from "./pages/storyteller_studio/StorytellerStudioPage";
import TopNav from "components/layout/TopNav/TopNav";
import SideNav from "components/layout/SideNav/SideNav";
import MediaPage from "./pages/media/MediaPage";
import { VoiceDesignerFormPage } from "./pages/voice_designer/VoiceDesignerFormPage";
import { VoiceDesignerMainPage } from "./pages/voice_designer/VoiceDesignerMainPage";
import { VoiceDesignerVoiceEditPage } from "./pages/voice_designer/VoiceDesignerVoiceEditPage";
import VoiceDesignerUseVoicePage from "./pages/voice_designer/VoiceDesignerUseVoicePage";
import { PasswordResetEmailPage } from "./pages/password_reset/PasswordResetEmailPage";
import { PasswordResetVerificationPage } from "./pages/password_reset/PasswordResetVerificationPage";
import EngineCompositor from "./pages/EngineCompositor/EngineCompositor";
import InferenceJobsPage from "./pages/inference_jobs_page/InferenceJobsPage";
import { NewProfilePage } from "./pages/profile/profile_view/NewProfilePage";
import { ModerationJobControlPage } from "./pages/moderation/job_control/ModerationJobControlPage";
import WeightPage from "./pages/weight/WeightPage";
import ExplorePage from "./pages/explore/ExplorePage";
import SearchPage from "./pages/search/SearchPage";
import { SearchProvider } from "context/SearchContext";
import WeightEditPage from "./pages/weight/WeightEditPage";

import { FooterNav } from "./nav/FooterNav";
import FbxToGltfPage from "./pages/fbx_to_gltf/FbxToGltfPage";

import VideoWorkflowPage from "./pages/video_workflow/VideoWorkflow";
import ScrollToTop from "./_common/ScrollToTop";
import TextToImagePage from "./pages/text_to_image/TextToImagePage";
import DomainConfigProvider from "context/DomainConfigContext";
import DevUpload from "./pages/dev_upload/DevUpload";
import DevMediaInput from "./pages/dev_upload/DevMediaInput";
import DevTTS from "./pages/dev_tts/DevTTS";
import { StudioIntroPage } from "./pages/storyteller_studio_intro/StudioIntroPage";
import StudioVSTPage from "./pages/storyteller_studio_intro/StudioVST/StudioVSTPage";
import { StudioIntroResultPage } from "./pages/storyteller_studio_intro/StudioIntroResultPage";
import DashboardPage from "./pages/dashboard/DashboardPage";

import { useSession } from "hooks";

interface Props extends RouteComponentProps {
  sessionWrapper: SessionWrapper;
  querySessionAction: () => void;

  sessionSubscriptionsWrapper: SessionSubscriptionsWrapper;
  querySessionSubscriptionsAction: () => void;

  isShowingVocodesNotice: boolean;
  clearVocodesNotice: () => void;

  isShowingLangaugeNotice: boolean;
  clearLanguageNotice: () => void;
  displayLanguage: Language;
  primaryLanguageCode: string;

  isShowingTwitchTtsNotice: boolean;
  clearTwitchTtsNotice: () => void;

  isShowingPleaseFollowNotice: boolean;
  clearPleaseFollowNotice: () => void;

  isShowingBootstrapLanguageNotice: boolean;
  clearBootstrapLanguageNotice: () => void;

  enqueueInferenceJob: (
    jobToken: string,
    frontendInferenceJobType: FrontendInferenceJobType
  ) => void;
  inferenceJobs: Array<InferenceJob>;
  inferenceJobsByCategory: Map<FrontendInferenceJobType, Array<InferenceJob>>;

  enqueueTtsJob: (jobToken: string) => void;
  ttsInferenceJobs: Array<TtsInferenceJob>;

  enqueueW2lJob: (jobToken: string) => void;
  w2lInferenceJobs: Array<W2lInferenceJob>;

  enqueueTtsModelUploadJob: (jobToken: string) => void;
  ttsModelUploadJobs: Array<TtsModelUploadJob>;

  enqueueW2lTemplateUploadJob: (jobToken: string) => void;
  w2lTemplateUploadJobs: Array<W2lTemplateUploadJob>;

  // TODO: Begin to unify generic download jobs (vocoder, voice conversion, ...)
  enqueueVocoderUploadJob: (jobToken: string) => void;
  vocoderUploadJobs: Array<VocoderUploadJob>;

  // TODO: Begin to unify generic download jobs (vocoder, voice conversion, ...)
  enqueueVoiceConversionModelUploadJob: (jobToken: string) => void;
  voiceConversionModelUploadJobs: Array<VoiceConversionModelUploadJob>;

  textBuffer: string;
  setTextBuffer: (textBuffer: string) => void;
  clearTextBuffer: () => void;

  ttsModels: Array<TtsModelListItem>;
  setTtsModels: (ttsVoices: Array<TtsModelListItem>) => void;

  allTtsCategories: TtsCategoryType[];
  setAllTtsCategories: (allTtsCategories: TtsCategoryType[]) => void;

  computedTtsCategoryAssignments?: GetComputedTtsCategoryAssignmentsSuccessResponse;
  setComputedTtsCategoryAssignments: (
    categoryAssignments: GetComputedTtsCategoryAssignmentsSuccessResponse
  ) => void;

  allTtsCategoriesByTokenMap: Map<string, TtsCategoryType>;
  allTtsModelsByTokenMap: Map<string, TtsModelListItem>;
  ttsModelsByCategoryToken: Map<string, Set<TtsModelListItem>>;

  dropdownCategories: TtsCategoryType[][];
  setDropdownCategories: (dropdownCategories: TtsCategoryType[][]) => void;
  selectedCategories: TtsCategoryType[];
  setSelectedCategories: (selectedCategories: TtsCategoryType[]) => void;

  maybeSelectedTtsModel?: TtsModelListItem;
  setMaybeSelectedTtsModel: (maybeSelectedTtsModel: TtsModelListItem) => void;

  selectedTtsLanguageScope: string;
  setSelectedTtsLanguageScope: (selectedTtsLanguageScope: string) => void;

  voiceConversionModels: Array<VoiceConversionModelListItem>;
  setVoiceConversionModels: (
    ttsVoices: Array<VoiceConversionModelListItem>
  ) => void;

  maybeSelectedVoiceConversionModel?: VoiceConversionModelListItem;
  setMaybeSelectedVoiceConversionModel: (
    maybeSelectedVoiceConversionModel: VoiceConversionModelListItem
  ) => void;
}

const PageContainer = withRouter(({
  allTtsCategories,
  allTtsCategoriesByTokenMap,
  allTtsModelsByTokenMap,
  clearBootstrapLanguageNotice,
  clearLanguageNotice,
  clearPleaseFollowNotice,
  clearTextBuffer,
  clearTwitchTtsNotice,
  clearVocodesNotice,
  computedTtsCategoryAssignments,
  displayLanguage,
  dropdownCategories,
  enqueueInferenceJob,
  enqueueTtsJob,
  enqueueTtsModelUploadJob,
  enqueueVoiceConversionModelUploadJob,
  enqueueVocoderUploadJob,
  enqueueW2lJob,
  enqueueW2lTemplateUploadJob,
  history,
  inferenceJobs,
  inferenceJobsByCategory,
  isShowingBootstrapLanguageNotice,
  isShowingLangaugeNotice,
  isShowingPleaseFollowNotice,
  isShowingTwitchTtsNotice,
  isShowingVocodesNotice,
  maybeSelectedTtsModel,
  maybeSelectedVoiceConversionModel,
  querySessionAction,
  querySessionSubscriptionsAction,
  selectedCategories,
  selectedTtsLanguageScope,
  sessionSubscriptionsWrapper,
  setAllTtsCategories,
  setComputedTtsCategoryAssignments,
  setDropdownCategories,
  setMaybeSelectedTtsModel,
  setMaybeSelectedVoiceConversionModel,
  setSelectedCategories,
  setSelectedTtsLanguageScope,
  setTextBuffer,
  setTtsModels,
  setVoiceConversionModels,
  textBuffer,
  ttsModelUploadJobs,
  ttsModels,
  ttsModelsByCategoryToken,
  ttsInferenceJobs,
  vocoderUploadJobs,
  voiceConversionModels,
  voiceConversionModelUploadJobs,
  w2lInferenceJobs,
  w2lTemplateUploadJobs
}: Props) => {

  const { sessionWrapper } = useSession();

  const logout = () => {};

    return (
      <DomainConfigProvider>
        <SearchProvider>
          <ScrollToTop />
          <div id="wrapper" className="no-padding">
            <div id="overlay"></div>

            <TopNav
              sessionWrapper={sessionWrapper}
              logoutHandler={logout}
              querySessionCallback={querySessionAction}
              querySessionSubscriptionsCallback={
                querySessionSubscriptionsAction
              }
            />
            <SideNav
              sessionWrapper={sessionWrapper}
              logoutHandler={logout}
              querySessionCallback={querySessionAction}
              querySessionSubscriptionsCallback={
                querySessionSubscriptionsAction
              }
            />

            <div id="page-content-wrapper">
              <div id="main">
                <Switch>
                  <Route path="/comp-lib">
                    <ComponentsLibrary
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>
                  <Route path="/firehose">
                    <FirehoseEventListPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/news">
                    <NewsPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                    />
                  </Route>

                  <Route path="/channels">
                    <ChannelsPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                    />
                  </Route>

                  <Route path="/leaderboard">
                    <LeaderboardPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/login">
                    <LoginPage
                      sessionWrapper={sessionWrapper}
                      querySessionAction={querySessionAction}
                      querySessionSubscriptionsAction={
                        querySessionSubscriptionsAction
                      }
                    />
                  </Route>

                  <Route path="/password-reset/verify">
                    <PasswordResetVerificationPage
                      sessionWrapper={sessionWrapper}
                      querySessionAction={querySessionAction}
                      querySessionSubscriptionsAction={
                        querySessionSubscriptionsAction
                      }
                    />
                  </Route>

                  <Route path="/password-reset">
                    <PasswordResetEmailPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/profile/:username/edit">
                    <ProfileEditFc sessionWrapper={sessionWrapper} />
                  </Route>

                  <Route path="/profile/:username/ban">
                    <ProfileBanFc sessionWrapper={sessionWrapper} />
                  </Route>

                  {/* New Profile Page */}
                  <Route path="/profile/:username">
                    <NewProfilePage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                    />
                  </Route>

                  <Route path="/signup">
                    <SignupPage
                      querySessionCallback={() => {}}
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/pricing" exact={true}>
                    <PricingPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                    />
                  </Route>

                  <Route path="/checkout_success" exact={true}>
                    <CheckoutSuccessPage
                      querySessionCallback={() => {}}
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>
                  <Route path="/checkout_cancel" exact={true}>
                    <CheckoutCancelPage
                      querySessionCallback={() => {}}
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>
                  <Route path="/portal_success" exact={true}>
                    <PortalSuccessPage
                      querySessionCallback={() => {}}
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/media/:token">
                    <MediaPage />
                  </Route>

                  <Route path="/explore">
                    <ExplorePage />
                  </Route>

                  <Route path="/weight/:weight_token/edit">
                    <WeightEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route
                    path="/weight/:weight_token"
                    render={props => (
                      <WeightPage
                        sessionSubscriptionsWrapper={
                          sessionSubscriptionsWrapper
                        }
                        inferenceJobs={inferenceJobs}
                        enqueueInferenceJob={enqueueInferenceJob}
                        inferenceJobsByCategory={
                          inferenceJobsByCategory
                        }
                        ttsInferenceJobs={ttsInferenceJobs}
                        enqueueTtsJob={enqueueTtsJob}
                        sessionWrapper={sessionWrapper}
                      />
                    )}
                  />

                  <Route path="/search/weights">
                    <SearchPage />
                  </Route>

                  <Route path="/tts/result/:token/edit">
                    <TtsResultEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/tts/result/:token/delete">
                    <TtsResultDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/tts/result/:token">
                    <TtsResultViewPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/tts/:token/edit">
                    <TtsModelEditPage
                      sessionWrapper={sessionWrapper}
                      enqueueTtsJob={enqueueTtsJob}
                      ttsInferenceJobs={ttsInferenceJobs}
                    />
                  </Route>

                  <Route path="/tts/:token/delete">
                    <TtsModelDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/tts/:token/categories">
                    <TtsEditCategoriesPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/tts/:token">
                    <TtsModelViewPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      enqueueTtsJob={enqueueTtsJob}
                      inferenceJobs={inferenceJobs}
                      ttsInferenceJobs={ttsInferenceJobs}
                      textBuffer={textBuffer}
                      setTextBuffer={setTextBuffer}
                      clearTextBuffer={clearTextBuffer}
                    />
                  </Route>

                  <Route path="/w2l/result/:token/edit">
                    <W2lResultEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/result/:token/delete">
                    <W2lResultDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/result/:token">
                    <W2lResultViewPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/:templateToken/edit">
                    <W2lTemplateEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/:templateToken/approval">
                    <W2lTemplateApprovePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/:templateToken/delete">
                    <W2lTemplateDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/:templateSlug">
                    <W2lTemplateViewPage
                      sessionWrapper={sessionWrapper}
                      enqueueW2lJob={enqueueW2lJob}
                      w2lInferenceJobs={w2lInferenceJobs}
                    />
                  </Route>

                  <Route path="/video">
                    <W2lTemplateListPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/upload/w2l_photo">
                    <UploadW2lPhotoPage
                      sessionWrapper={sessionWrapper}
                      w2lTemplateUploadJobs={w2lTemplateUploadJobs}
                      enqueueW2lTemplateUploadJob={
                        enqueueW2lTemplateUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/w2l_video">
                    <UploadW2lVideoPage
                      sessionWrapper={sessionWrapper}
                      w2lTemplateUploadJobs={w2lTemplateUploadJobs}
                      enqueueW2lTemplateUploadJob={
                        enqueueW2lTemplateUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/tts">
                    <UploadTtsModelPage
                      sessionWrapper={sessionWrapper}
                      ttsModelUploadJobs={ttsModelUploadJobs}
                      enqueueTtsModelUploadJob={
                        enqueueTtsModelUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/voice_conversion">
                    <UploadVoiceConversionModel
                      sessionWrapper={sessionWrapper}
                      voiceConversionModelUploadJobs={
                        voiceConversionModelUploadJobs
                      }
                      enqueueVoiceConversionModelUploadJob={
                        enqueueVoiceConversionModelUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/vocoder" exact={true}>
                    <UploadVocoderPage
                      sessionWrapper={sessionWrapper}
                      vocoderUploadJobs={vocoderUploadJobs}
                      enqueueVocoderUploadJob={
                        enqueueVocoderUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/sd">
                    <UploadSdWeightPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/upload/lora">
                    <UploadLoraWeightPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/upload/workflow">
                    <UploadWorkflowPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/contribute">
                    <ContributeIndexPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/category/create">
                    <CreateCategoryPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/user/list">
                    <ModerationUserListFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/ip_bans/:ipAddress">
                    <ModerationViewIpBanFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/ip_bans">
                    <ModerationIpBanListFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/voice_stats">
                    <ModerationVoiceStatsFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/job_stats">
                    <ModerationJobStatsFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/job_control">
                    <ModerationJobControlPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/tts_category/list">
                    <ModerationTtsCategoryListPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/tts_category/edit/:token">
                    <ModerationTtsCategoryEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/category/delete/:token">
                    <ModerationCategoryDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/approve/w2l_templates">
                    <ModerationPendingW2lTemplatesFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation">
                    <ModerationFc sessionWrapper={sessionWrapper} />
                  </Route>

                  <Route exact={true} path="/clone">
                    <VoiceCloneRequestPage />
                  </Route>

                  <Route path="/patrons">
                    <PatronPage sessionWrapper={sessionWrapper} />
                  </Route>

                  <Route path="/product-usage">
                    <ProductUsageInfoPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/voice-conversion/:token/delete">
                    <VcModelDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/voice-conversion/:token/edit">
                    <VcModelEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/voice-conversion/:token">
                    <VcModelViewPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                      setMaybeSelectedInferenceJob={
                        maybeSelectedVoiceConversionModel
                      }
                    />
                  </Route>

                  <Route path="/voice-conversion">
                    <VcModelListPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      voiceConversionModels={voiceConversionModels}
                      setVoiceConversionModels={
                        setVoiceConversionModels
                      }
                      maybeSelectedVoiceConversionModel={
                        maybeSelectedVoiceConversionModel
                      }
                      setMaybeSelectedVoiceConversionModel={
                        setMaybeSelectedVoiceConversionModel
                      }
                      enqueueInferenceJob={enqueueInferenceJob}
                      inferenceJobs={inferenceJobs}
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                    />
                  </Route>

                  <Route path="/dashboard">
                    <DashboardPage sessionWrapper={sessionWrapper} />
                  </Route>

                  <Route path="/about">
                    <AboutPage />
                  </Route>

                  <Route path="/face-animator/:mediaToken?">
                    <FaceAnimator
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                        inferenceJobs: inferenceJobs,
                        inferenceJobsByCategory:
                          inferenceJobsByCategory,
                      }}
                    />
                  </Route>

                  <Route path="/fbx-to-gltf/:mediaToken?">
                    <FbxToGltfPage
                      enqueueInferenceJob={enqueueInferenceJob}
                    />
                  </Route>

                  <Route path="/studio/:mediaToken?">
                    <StorytellerStudioListPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                    />
                  </Route>

                  <Route path="/studio-intro/result/:jobToken?">
                    <StudioIntroResultPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                    />
                  </Route>

                  <Route path="/studio-intro/style/:jobToken?">
                    <StudioVSTPage />
                  </Route>

                  <Route path="/studio-intro/:mediaToken?">
                    <StudioIntroPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                    />
                  </Route>

                  <Route path="/commissions">
                    <CommunityCommissionsPage />
                  </Route>

                  <Route path="/terms">
                    <TermsPage />
                  </Route>

                  <Route path="/privacy">
                    <PrivacyPage />
                  </Route>

                  <Route path="/guide">
                    <GuidePage />
                  </Route>

                  <Route path="/old">
                    <VocodesPage />
                  </Route>

                  <Route path="/dev-upload">
                    <DevUpload />
                  </Route>

                  <Route path="/dev-media-input">
                    <DevMediaInput />
                  </Route>

                  <Route path="/dev-tts">
                    <DevTTS />
                  </Route>

                  {/* Route for initial voice creation */}
                  <Route exact path="/voice-designer/create">
                    <VoiceDesignerFormPage
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionWrapper: sessionWrapper,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                      }}
                    />
                  </Route>

                  {/* Route for editing the dataset details */}
                  <Route
                    exact
                    path="/voice-designer/dataset/:dataset_token/edit"
                  >
                    <VoiceDesignerFormPage
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionWrapper: sessionWrapper,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                      }}
                    />
                  </Route>

                  {/* Route for handling dataset token for uploading samples */}
                  <Route
                    exact
                    path="/voice-designer/dataset/:dataset_token/upload"
                  >
                    <VoiceDesignerFormPage
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionWrapper: sessionWrapper,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                      }}
                    />
                  </Route>

                  <Route path="/voice-designer/voice/:voice_token/edit">
                    <VoiceDesignerVoiceEditPage />
                  </Route>

                  <Route path="/voice-designer/voice/:voice_token">
                    <VoiceDesignerUseVoicePage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      inferenceJobs={inferenceJobs}
                      enqueueInferenceJob={enqueueInferenceJob}
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                      ttsInferenceJobs={ttsInferenceJobs}
                    />
                  </Route>

                  <Route path="/inference-jobs-list">
                    <InferenceJobsPage />
                  </Route>

                  <Route path="/voice-designer">
                    <VoiceDesignerMainPage />
                  </Route>

                  <Route path="/generate-speech">
                    <GenerateSpeechPage />
                  </Route>

                  <Route path="/video-mocap/:mediaToken?">
                    <VideoMocap
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                        inferenceJobs: inferenceJobs,
                        inferenceJobsByCategory:
                          inferenceJobsByCategory,
                        sessionWrapper: sessionWrapper,
                      }}
                    />
                  </Route>

                  <Route path="/video-workflow">
                    <VideoWorkflowPage
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                        inferenceJobs: inferenceJobs,
                        inferenceJobsByCategory:
                          inferenceJobsByCategory,
                        sessionWrapper: sessionWrapper,
                      }}
                    />
                  </Route>

                  <Route path="/video-styletransfer">
                    <VideoStyleTransfer
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                        inferenceJobs: inferenceJobs,
                        inferenceJobsByCategory:
                          inferenceJobsByCategory,
                        sessionWrapper: sessionWrapper,
                      }}
                    />
                  </Route>

                  <Route path="/text-to-image">
                    <TextToImagePage
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      enqueueInferenceJob={enqueueInferenceJob}
                      sessionWrapper={sessionWrapper}
                      inferenceJobs={inferenceJobs}
                    />
                  </Route>

                  <Route path="/character/donald-trump">
                    <TrumpTtsPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      enqueueTtsJob={enqueueTtsJob}
                      inferenceJobs={inferenceJobs}
                      ttsInferenceJobs={ttsInferenceJobs}
                      ttsModelUploadJobs={ttsModelUploadJobs}
                      w2lInferenceJobs={w2lInferenceJobs}
                      w2lTemplateUploadJobs={w2lTemplateUploadJobs}
                      textBuffer={textBuffer}
                      setTextBuffer={setTextBuffer}
                      clearTextBuffer={clearTextBuffer}
                      ttsModels={ttsModels}
                      setTtsModels={setTtsModels}
                      allTtsCategories={allTtsCategories}
                      setAllTtsCategories={setAllTtsCategories}
                      allTtsCategoriesByTokenMap={
                        allTtsCategoriesByTokenMap
                      }
                      computedTtsCategoryAssignments={
                        computedTtsCategoryAssignments
                      }
                      setComputedTtsCategoryAssignments={
                        setComputedTtsCategoryAssignments
                      }
                      allTtsModelsByTokenMap={allTtsModelsByTokenMap}
                      ttsModelsByCategoryToken={
                        ttsModelsByCategoryToken
                      }
                      dropdownCategories={dropdownCategories}
                      setDropdownCategories={setDropdownCategories}
                      selectedCategories={selectedCategories}
                      setSelectedCategories={setSelectedCategories}
                      maybeSelectedTtsModel={maybeSelectedTtsModel}
                      setMaybeSelectedTtsModel={
                        setMaybeSelectedTtsModel
                      }
                      selectedTtsLanguageScope={
                        selectedTtsLanguageScope
                      }
                      setSelectedTtsLanguageScope={
                        setSelectedTtsLanguageScope
                      }
                    />
                  </Route>

                  <Route path="/tts" exact={true}>
                    <TtsModelListPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      isShowingVocodesNotice={isShowingVocodesNotice}
                      clearVocodesNotice={clearVocodesNotice}
                      isShowingLanguageNotice={
                        isShowingLangaugeNotice
                      }
                      clearLanguageNotice={clearLanguageNotice}
                      displayLanguage={displayLanguage}
                      isShowingTwitchTtsNotice={
                        isShowingTwitchTtsNotice
                      }
                      clearTwitchTtsNotice={clearTwitchTtsNotice}
                      isShowingPleaseFollowNotice={
                        isShowingPleaseFollowNotice
                      }
                      clearPleaseFollowNotice={
                        clearPleaseFollowNotice
                      }
                      isShowingBootstrapLanguageNotice={
                        isShowingBootstrapLanguageNotice
                      }
                      clearBootstrapLanguageNotice={
                        clearBootstrapLanguageNotice
                      }
                      enqueueInferenceJob={enqueueInferenceJob}
                      inferenceJobs={inferenceJobs}
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                      enqueueTtsJob={enqueueTtsJob}
                      ttsInferenceJobs={ttsInferenceJobs}
                      ttsModelUploadJobs={ttsModelUploadJobs}
                      w2lInferenceJobs={w2lInferenceJobs}
                      w2lTemplateUploadJobs={w2lTemplateUploadJobs}
                      textBuffer={textBuffer}
                      setTextBuffer={setTextBuffer}
                      clearTextBuffer={clearTextBuffer}
                      ttsModels={ttsModels}
                      setTtsModels={setTtsModels}
                      allTtsCategories={allTtsCategories}
                      setAllTtsCategories={setAllTtsCategories}
                      allTtsCategoriesByTokenMap={
                        allTtsCategoriesByTokenMap
                      }
                      computedTtsCategoryAssignments={
                        computedTtsCategoryAssignments
                      }
                      setComputedTtsCategoryAssignments={
                        setComputedTtsCategoryAssignments
                      }
                      allTtsModelsByTokenMap={allTtsModelsByTokenMap}
                      ttsModelsByCategoryToken={
                        ttsModelsByCategoryToken
                      }
                      dropdownCategories={dropdownCategories}
                      setDropdownCategories={setDropdownCategories}
                      selectedCategories={selectedCategories}
                      setSelectedCategories={setSelectedCategories}
                      maybeSelectedTtsModel={maybeSelectedTtsModel}
                      setMaybeSelectedTtsModel={
                        setMaybeSelectedTtsModel
                      }
                      selectedTtsLanguageScope={
                        selectedTtsLanguageScope
                      }
                      setSelectedTtsLanguageScope={
                        setSelectedTtsLanguageScope
                      }
                    />
                  </Route>

                  <Route path="/tts/:token">
                    <TtsModelViewPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      enqueueTtsJob={enqueueTtsJob}
                      inferenceJobs={inferenceJobs}
                      ttsInferenceJobs={ttsInferenceJobs}
                      textBuffer={textBuffer}
                      setTextBuffer={setTextBuffer}
                      clearTextBuffer={clearTextBuffer}
                    />
                  </Route>

                  <Route path="/w2l/result/:token/edit">
                    <W2lResultEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/result/:token/delete">
                    <W2lResultDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/result/:token">
                    <W2lResultViewPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/:templateToken/edit">
                    <W2lTemplateEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/:templateToken/approval">
                    <W2lTemplateApprovePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/:templateToken/delete">
                    <W2lTemplateDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/w2l/:templateSlug">
                    <W2lTemplateViewPage
                      sessionWrapper={sessionWrapper}
                      enqueueW2lJob={enqueueW2lJob}
                      w2lInferenceJobs={w2lInferenceJobs}
                    />
                  </Route>

                  <Route path="/video">
                    <W2lTemplateListPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/upload/w2l_photo">
                    <UploadW2lPhotoPage
                      sessionWrapper={sessionWrapper}
                      w2lTemplateUploadJobs={w2lTemplateUploadJobs}
                      enqueueW2lTemplateUploadJob={
                        enqueueW2lTemplateUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/w2l_video">
                    <UploadW2lVideoPage
                      sessionWrapper={sessionWrapper}
                      w2lTemplateUploadJobs={w2lTemplateUploadJobs}
                      enqueueW2lTemplateUploadJob={
                        enqueueW2lTemplateUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/tts">
                    <UploadTtsModelPage
                      sessionWrapper={sessionWrapper}
                      ttsModelUploadJobs={ttsModelUploadJobs}
                      enqueueTtsModelUploadJob={
                        enqueueTtsModelUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/voice_conversion">
                    <UploadVoiceConversionModel
                      sessionWrapper={sessionWrapper}
                      voiceConversionModelUploadJobs={
                        voiceConversionModelUploadJobs
                      }
                      enqueueVoiceConversionModelUploadJob={
                        enqueueVoiceConversionModelUploadJob
                      }
                    />
                  </Route>

                  <Route path="/upload/vocoder" exact={true}>
                    <UploadVocoderPage
                      sessionWrapper={sessionWrapper}
                      vocoderUploadJobs={vocoderUploadJobs}
                      enqueueVocoderUploadJob={
                        enqueueVocoderUploadJob
                      }
                    />
                  </Route>

                  <Route path="/contribute">
                    <ContributeIndexPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/category/create">
                    <CreateCategoryPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/user/list">
                    <ModerationUserListFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/ip_bans/:ipAddress">
                    <ModerationViewIpBanFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/ip_bans">
                    <ModerationIpBanListFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/voice_stats">
                    <ModerationVoiceStatsFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/job_stats">
                    <ModerationJobStatsFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/job_control">
                    <ModerationJobControlPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/tts_category/list">
                    <ModerationTtsCategoryListPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/tts_category/edit/:token">
                    <ModerationTtsCategoryEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/category/delete/:token">
                    <ModerationCategoryDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation/approve/w2l_templates">
                    <ModerationPendingW2lTemplatesFc
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/moderation">
                    <ModerationFc sessionWrapper={sessionWrapper} />
                  </Route>

                  <Route exact={true} path="/clone">
                    <VoiceCloneRequestPage />
                  </Route>

                  <Route path="/patrons">
                    <PatronPage sessionWrapper={sessionWrapper} />
                  </Route>

                  <Route path="/product-usage">
                    <ProductUsageInfoPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/voice-conversion/:token/delete">
                    <VcModelDeletePage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/voice-conversion/:token/edit">
                    <VcModelEditPage
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/voice-conversion/:token">
                    <VcModelViewPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                      setMaybeSelectedInferenceJob={
                        maybeSelectedVoiceConversionModel
                      }
                    />
                  </Route>

                  <Route path="/voice-conversion">
                    <VcModelListPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      voiceConversionModels={voiceConversionModels}
                      setVoiceConversionModels={
                        setVoiceConversionModels
                      }
                      maybeSelectedVoiceConversionModel={
                        maybeSelectedVoiceConversionModel
                      }
                      setMaybeSelectedVoiceConversionModel={
                        setMaybeSelectedVoiceConversionModel
                      }
                      enqueueInferenceJob={enqueueInferenceJob}
                      inferenceJobs={inferenceJobs}
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                    />
                  </Route>

                  <Route path="/about">
                    <AboutPage />
                  </Route>

                  <Route path="/face-animator/:mediaToken?">
                    <FaceAnimator
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                        inferenceJobs: inferenceJobs,
                        inferenceJobsByCategory:
                          inferenceJobsByCategory,
                      }}
                    />
                  </Route>

                  <Route path="/commissions">
                    <CommunityCommissionsPage />
                  </Route>

                  <Route path="/terms">
                    <TermsPage />
                  </Route>

                  <Route path="/privacy">
                    <PrivacyPage />
                  </Route>

                  <Route path="/guide">
                    <GuidePage />
                  </Route>

                  <Route path="/old">
                    <VocodesPage />
                  </Route>

                  <Route path="/dev-upload">
                    <DevUpload />
                  </Route>

                  {/* Route for initial voice creation */}
                  <Route exact path="/voice-designer/create">
                    <VoiceDesignerFormPage
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionWrapper: sessionWrapper,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                      }}
                    />
                  </Route>

                  {/* Route for editing the dataset details */}
                  <Route
                    exact
                    path="/voice-designer/dataset/:dataset_token/edit"
                  >
                    <VoiceDesignerFormPage
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionWrapper: sessionWrapper,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                      }}
                    />
                  </Route>

                  {/* Route for handling dataset token for uploading samples */}
                  <Route
                    exact
                    path="/voice-designer/dataset/:dataset_token/upload"
                  >
                    <VoiceDesignerFormPage
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionWrapper: sessionWrapper,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                      }}
                    />
                  </Route>

                  <Route path="/voice-designer/voice/:voice_token/edit">
                    <VoiceDesignerVoiceEditPage />
                  </Route>

                  <Route path="/voice-designer/voice/:voice_token">
                    <VoiceDesignerUseVoicePage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      inferenceJobs={inferenceJobs}
                      enqueueInferenceJob={enqueueInferenceJob}
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                      ttsInferenceJobs={ttsInferenceJobs}
                    />
                  </Route>

                  <Route path="/engine-compositor">
                    <EngineCompositor
                      sessionWrapper={sessionWrapper}
                    />
                  </Route>

                  <Route path="/voice-designer">
                    <VoiceDesignerMainPage />
                  </Route>

                  <Route path="/generate-speech">
                    <GenerateSpeechPage />
                  </Route>

                  <Route path="/video-mocap/:mediaToken?">
                    <VideoMocap
                      {...{
                        enqueueInferenceJob: enqueueInferenceJob,
                        sessionSubscriptionsWrapper:
                          sessionSubscriptionsWrapper,
                        inferenceJobs: inferenceJobs,
                        inferenceJobsByCategory:
                          inferenceJobsByCategory,
                        sessionWrapper: sessionWrapper,
                      }}
                    />
                  </Route>

                  <Route path="/character/donald-trump">
                    <TrumpTtsPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      enqueueTtsJob={enqueueTtsJob}
                      inferenceJobs={inferenceJobs}
                      ttsInferenceJobs={ttsInferenceJobs}
                      ttsModelUploadJobs={ttsModelUploadJobs}
                      w2lInferenceJobs={w2lInferenceJobs}
                      w2lTemplateUploadJobs={w2lTemplateUploadJobs}
                      textBuffer={textBuffer}
                      setTextBuffer={setTextBuffer}
                      clearTextBuffer={clearTextBuffer}
                      ttsModels={ttsModels}
                      setTtsModels={setTtsModels}
                      allTtsCategories={allTtsCategories}
                      setAllTtsCategories={setAllTtsCategories}
                      allTtsCategoriesByTokenMap={
                        allTtsCategoriesByTokenMap
                      }
                      computedTtsCategoryAssignments={
                        computedTtsCategoryAssignments
                      }
                      setComputedTtsCategoryAssignments={
                        setComputedTtsCategoryAssignments
                      }
                      allTtsModelsByTokenMap={allTtsModelsByTokenMap}
                      ttsModelsByCategoryToken={
                        ttsModelsByCategoryToken
                      }
                      dropdownCategories={dropdownCategories}
                      setDropdownCategories={setDropdownCategories}
                      selectedCategories={selectedCategories}
                      setSelectedCategories={setSelectedCategories}
                      maybeSelectedTtsModel={maybeSelectedTtsModel}
                      setMaybeSelectedTtsModel={
                        setMaybeSelectedTtsModel
                      }
                      selectedTtsLanguageScope={
                        selectedTtsLanguageScope
                      }
                      setSelectedTtsLanguageScope={
                        setSelectedTtsLanguageScope
                      }
                    />
                  </Route>

                  <Route path="/tts" exact={true}>
                    <TtsModelListPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      isShowingVocodesNotice={isShowingVocodesNotice}
                      clearVocodesNotice={clearVocodesNotice}
                      isShowingLanguageNotice={
                        isShowingLangaugeNotice
                      }
                      clearLanguageNotice={clearLanguageNotice}
                      displayLanguage={displayLanguage}
                      isShowingTwitchTtsNotice={
                        isShowingTwitchTtsNotice
                      }
                      clearTwitchTtsNotice={clearTwitchTtsNotice}
                      isShowingPleaseFollowNotice={
                        isShowingPleaseFollowNotice
                      }
                      clearPleaseFollowNotice={
                        clearPleaseFollowNotice
                      }
                      isShowingBootstrapLanguageNotice={
                        isShowingBootstrapLanguageNotice
                      }
                      clearBootstrapLanguageNotice={
                        clearBootstrapLanguageNotice
                      }
                      enqueueInferenceJob={enqueueInferenceJob}
                      inferenceJobs={inferenceJobs}
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                      enqueueTtsJob={enqueueTtsJob}
                      ttsInferenceJobs={ttsInferenceJobs}
                      ttsModelUploadJobs={ttsModelUploadJobs}
                      w2lInferenceJobs={w2lInferenceJobs}
                      w2lTemplateUploadJobs={w2lTemplateUploadJobs}
                      textBuffer={textBuffer}
                      setTextBuffer={setTextBuffer}
                      clearTextBuffer={clearTextBuffer}
                      ttsModels={ttsModels}
                      setTtsModels={setTtsModels}
                      allTtsCategories={allTtsCategories}
                      setAllTtsCategories={setAllTtsCategories}
                      allTtsCategoriesByTokenMap={
                        allTtsCategoriesByTokenMap
                      }
                      computedTtsCategoryAssignments={
                        computedTtsCategoryAssignments
                      }
                      setComputedTtsCategoryAssignments={
                        setComputedTtsCategoryAssignments
                      }
                      allTtsModelsByTokenMap={allTtsModelsByTokenMap}
                      ttsModelsByCategoryToken={
                        ttsModelsByCategoryToken
                      }
                      dropdownCategories={dropdownCategories}
                      setDropdownCategories={setDropdownCategories}
                      selectedCategories={selectedCategories}
                      setSelectedCategories={setSelectedCategories}
                      maybeSelectedTtsModel={maybeSelectedTtsModel}
                      setMaybeSelectedTtsModel={
                        setMaybeSelectedTtsModel
                      }
                      selectedTtsLanguageScope={
                        selectedTtsLanguageScope
                      }
                      setSelectedTtsLanguageScope={
                        setSelectedTtsLanguageScope
                      }
                    />
                  </Route>

                  <Route path="/" exact={true}>
                    <LandingPage
                      sessionWrapper={sessionWrapper}
                      sessionSubscriptionsWrapper={
                        sessionSubscriptionsWrapper
                      }
                      enqueueInferenceJob={enqueueInferenceJob}
                      inferenceJobs={inferenceJobs}
                      inferenceJobsByCategory={
                        inferenceJobsByCategory
                      }
                      ttsInferenceJobs={ttsInferenceJobs}
                      enqueueTtsJob={enqueueTtsJob}
                    />
                  </Route>
                </Switch>
              </div>
              <FooterNav sessionWrapper={sessionWrapper} />
            </div>
          </div>
        </SearchProvider>
      </DomainConfigProvider>
    );
  
})

export default PageContainer;

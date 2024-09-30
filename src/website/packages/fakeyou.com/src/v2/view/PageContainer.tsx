import React from "react";
import { AboutPage } from "./pages/about/about_page/AboutPage";
import { GuidePage } from "./pages/about/guide_page/GuidePage";
import { FirehoseEventListPage } from "./pages/firehose/FirehoseEventListPage";
import { LoginPage } from "./pages/login/LoginPage";
import { ModerationPage } from "./pages/moderation/moderation_main/ModerationPage";
import { ModerationIpBanListFc } from "./pages/moderation/moderation_ip_ban_list/ModerationIpBanListFc";
import { ModerationViewIpBanFc } from "./pages/moderation/moderation_view_ip_ban/ModerationViewIpBanFc";
import FaceAnimator from "./pages/face_animator";
import VideoMocap from "./pages/video_mocap";
import { ProfileEditFc } from "./pages/profile/profile_edit/ProfileEditFc";
import { SignupPage } from "./pages/signup/SignupPage";
import { Outlet, Route, Routes, createBrowserRouter, createRoutesFromElements } from "react-router-dom";
import { TermsPage } from "./pages/about/terms_page/TermsPage";
import { TtsModelDeletePage } from "./pages/tts/tts_model_delete/TtsModelDeletePage";
import { TtsModelEditPage } from "./pages/tts/tts_model_edit/TtsModelEditPage";
import { TtsModelViewPage } from "./pages/tts/tts_model_view/TtsModelViewPage";
import { TtsResultDeletePage } from "./pages/tts/tts_result_delete/TtsResultDeletePage";
import { TtsResultViewPage } from "./pages/tts/tts_result_view/TtsResultViewPage";
import { ContributeIndexPage } from "./pages/contribute/ContributeIndexPage";
import { UploadTtsModelPage } from "./pages/upload/UploadTtsModelPage";
// import UploadSdWeightPage from "./pages/upload/UploadSdWeightPage";
// import UploadLoraWeightPage from "./pages/upload/UploadLoraWeightPage";
// import UploadWorkflowPage from "./pages/upload/UploadWorkflowPage";
import { W2lResultViewPage } from "./pages/w2l/w2l_result_view/W2lResultViewPage";
import { W2lTemplateListPage } from "./pages/w2l/w2l_template_list/W2lTemplateListPage";
import { TtsResultEditPage } from "./pages/tts/tts_result_edit/TtsResultEditPage";
import { W2lResultEditPage } from "./pages/w2l/w2l_result_edit/W2lResultEditPage";
import { W2lTemplateDeletePage } from "./pages/w2l/w2l_template_delete/W2lTemplateDeletePage";
import { W2lTemplateEditPage } from "./pages/w2l/w2l_template_edit/W2lTemplateEditPage";
import { W2lResultDeletePage } from "./pages/w2l/w2l_result_delete/W2lResultDeletePage";
import { W2lTemplateApprovePage } from "./pages/w2l/w2l_template_approve/W2lTemplateApprovePage";
import { ProfileBanFc } from "./pages/profile/profile_ban/ProfileBanFc";
import { ModerationUserListFc } from "./pages/moderation/moderation_user_list/ModerationUserList";
import { LeaderboardPage } from "./pages/leaderboard/LeaderboardPage";
import { ModerationJobStatsFc } from "./pages/moderation/moderation_job_stats/ModerationJobStatsFc";
import { ModerationUserFeatureFlagsPage } from "./pages/moderation/moderation_user_feature_flags/ModerationUserFeatureFlagsPage";
import { ModerationPendingW2lTemplatesFc } from "./pages/moderation/moderation_pending_w2l_templates/ModerationPendingW2lTemplatesFc";
import { ModerationVoiceStatsFc } from "./pages/moderation/moderation_voice_stats/ModerationVoiceStatsFc";
import { CreateCategoryPage } from "./pages/category/CreateCategoryPage";
import { TtsEditCategoriesPage } from "./pages/tts/tts_edit_categories/TtsEditCategoriesPage";
import { ModerationTtsCategoryListPage } from "./pages/moderation/categories/ModerationTtsCategoryListPage";
import { ModerationTtsCategoryEditPage } from "./pages/moderation/categories/ModerationTtsCategoryEditPage";
import { ModerationCategoryDeletePage } from "./pages/moderation/categories/ModerationCategoryDeletePage";
import { PatronPage } from "./pages/patrons/PatronPage";
import { VoiceCloneRequestPage } from "./pages/clone_voice_requests/VoiceCloneRequestPage";
import { VocodesPage } from "./pages/vocodes/VocodesPage";
import { PricingPage } from "./pages/premium/PricingPage";
import { CheckoutSuccessPage } from "./pages/premium/CheckoutSuccessPage";
import { CheckoutCancelPage } from "./pages/premium/CheckoutCancelPage";
import { PortalSuccessPage } from "./pages/premium/PortalSuccessPage";
import { PrivacyPage } from "./pages/about/privacy_page/PrivacyPage";
import { NewsPage } from "./pages/news/NewsPage";
import { LandingPage } from "./pages/landing/LandingPage";
import { CommunityCommissionsPage } from "./pages/contest/CommunityCommissionsPage";
import { ProductUsageInfoPage } from "./pages/product_usage_info/ProductUsageInfoPage";
// import VcModelViewPage from "./pages/vc/vc_model_view/VcModelViewPage";
// import VcModelEditPage from "./pages/vc/vc_model_edit/VcModelEditPage";
// import VcModelDeletePage from "./pages/vc/vc_model_delete/VcModelDeletePage";
import TopNav from "components/layout/TopNav/TopNav";
// import MediaPageSwitch from "./pages/media/MediaPageSwitch";
// import EditCoverImage from "./pages/media/EditCoverImage";
// import MediaRenamePage from "./pages/media/MediaRenamePage";
import { VoiceDesignerFormPage } from "./pages/voice_designer/VoiceDesignerFormPage";
import { VoiceDesignerMainPage } from "./pages/voice_designer/VoiceDesignerMainPage";
import { VoiceDesignerVoiceEditPage } from "./pages/voice_designer/VoiceDesignerVoiceEditPage";
// import VoiceDesignerUseVoicePage from "./pages/voice_designer/VoiceDesignerUseVoicePage";
import { PasswordResetEmailPage } from "./pages/password_reset/PasswordResetEmailPage";
import { PasswordResetVerificationPage } from "./pages/password_reset/PasswordResetVerificationPage";
// import InferenceJobsPage from "./pages/inference_jobs_page/InferenceJobsPage";
import { ModerationJobControlPage } from "./pages/moderation/job_control/ModerationJobControlPage";
// import WeightPage from "./pages/weight/WeightPage";
// import ExplorePage from "./pages/explore/ExplorePage";
// import SearchPage from "./pages/search/SearchPage";
// import WeightEditPage from "./pages/weight/WeightEditPage";
// import FbxToGltfPage from "./pages/fbx_to_gltf/FbxToGltfPage";
// import ScrollToTop from "./_common/ScrollToTop";
// import TextToImagePage from "./pages/text_to_image/TextToImagePage";
// import DevUpload from "./pages/dev_upload/DevUpload";
// import DevMediaInput from "./pages/dev_upload/DevMediaInput";
// import NewTTS from "./pages/audio_gen/tts/NewTTS";
// import NewTrumpTTS from "./pages/audio_gen/tts/NewTrumpTTS";
// import NewVC from "./pages/audio_gen/vc/NewVC";
// import DashboardPage from "./pages/dashboard/DashboardPage";
// import DevUploadAlt from "./pages/dev_upload/DevUploadAlt";
import { ModerationTokenInfoPage } from "./pages/moderation/ModerationTokenInfoPage";
import StyleVideo from "./pages/style-video";
// import CreateBetaKeyPage from "./pages/beta_key/CreateBetaKeyPage";
// import RedeemBetaKeyPage from "./pages/beta_key/RedeemBetaKeyPage";
// import RedeemSuccessPage from "./pages/beta_key/RedeemSuccessPage";
// import BetaKeysListPage from "./pages/beta_key/BetaKeysListPage";
import { ProfilePageV3 } from "./pages/profile/profile_view/ProfilePageV3";
import ProfileSidePanel from "components/layout/ProfileSidePanel/ProfileSidePanel";
// import CreatorToolsPage from "./pages/creator_tools/CreatorToolsPage";
// import WaitlistNextStepsPage from "./pages/waitlist_next_steps/WaitlistNextStepsPage";
import { CreatorTypeformPage } from "./pages/landing/storyteller/PostlaunchLanding/CreatorTypeformPage";
// import SignUpSuccessPage from "./pages/beta_key/SignUpSuccessPage";
import { StudioMobileCheckPage } from "./pages/landing/storyteller/PostlaunchLanding/StudioMobileCheckPage";
import { UploadNewTtsModelPage } from "./pages/upload/UploadNewTtsModelPage";
// import LivePortrait from "./pages/live_portrait/LivePortrait";
// import CameraLivePortrait from "./pages/live_portrait/CameraLivePortrait";
import { BetaLipSyncForm } from "./pages/beta_products/BetaLipSyncForm";
import { BetaLipSyncPage } from "./pages/beta_products/BetaLipSyncPage";
import { ToolsTestPage } from "./pages/tools_test/ToolsTestPage";
import { BetaVideoCompositorForm } from "./pages/beta_products/BetaVideoCompositorForm";
import { BetaVideoCompositorPage } from "./pages/beta_products/BetaVideoCompositorPage";
import { Beta3DVideoCompositorForm } from "./pages/beta_products/Beta3DVideoCompositorForm";
import { Beta3DVideoCompositorPage } from "./pages/beta_products/Beta3DVideoCompositorPage";
import { CoreServicesProvider } from "components/providers";
// import Lipsync from "./pages/lipsync/Lipsync";
// import SetUsernamePage from "./pages/signup/SetUsernameModal";

// NB: Google Sign In requires a global javascript function
declare global {
  function handleGoogleCredentialResponse(args: any): void;
}


export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="/" element={<LandingPage />} />

      <Route path="/firehose" element={<FirehoseEventListPage />} />
      <Route path="/news" element={<NewsPage />} />

      <Route path="/leaderboard" element={<LeaderboardPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/password-reset/verify" element={<PasswordResetVerificationPage />} />

      <Route path="/password-reset" element={<PasswordResetEmailPage />} />

      <Route path="/profile/:username/edit" element={<ProfileEditFc />} />

      <Route path="/profile/:username/ban" element={<ProfileBanFc />} />

      <Route path="/profile/:username" element={<ProfilePageV3 />} />

      <Route path="/signup" element={<SignupPage />} />

      <Route path="/set-username" lazy={() => import("./pages/signup/SetUsernameModal")} />

      <Route path="/pricing" element={<PricingPage />} />

      <Route path="/checkout_success" element={<CheckoutSuccessPage />} />

      <Route path="/checkout_cancel" element={<CheckoutCancelPage />} />

      <Route path="/portal_success" element={<PortalSuccessPage />} />

      <Route path="/media/rename/:media_file_token" lazy={() => import("./pages/media/MediaRenamePage")} />

      <Route path="/media/:token" lazy={() => import("./pages/media/MediaPageSwitch")} />

      <Route path="/edit-cover-image/:token" lazy={() => import("./pages/media/EditCoverImage")} />

      <Route path="/explore" lazy={() => import("./pages/explore/ExplorePage")} />

      <Route path="/weight/:weight_token/edit" lazy={() => import("./pages/weight/WeightEditPage")} />

      <Route path="/search/weights" lazy={() => import("./pages/search/SearchPage")} />

      <Route path="/tts/result/:token/edit" element={<TtsResultEditPage />} />

      <Route path="/tts/result/:token/delete" element={<TtsResultDeletePage />} />

      <Route path="/tts/result/:token" element={<TtsResultViewPage />} />

      <Route path="/tts/:token/edit" element={<TtsModelEditPage />} />

      <Route path="/tts/:token/delete" element={<TtsModelDeletePage />} />

      <Route path="/tts/:token/categories" element={<TtsEditCategoriesPage />} />

      <Route path="/tts/:token" element={<TtsModelViewPage />} />

      <Route path="/w2l/result/:token/edit" element={<W2lResultEditPage />} />
      <Route path="/w2l/result/:token/delete" element={<W2lResultDeletePage />} />
      <Route path="/w2l/result/:token" element={<W2lResultViewPage />} />
      <Route path="/w2l/:templateToken/edit" element={<W2lTemplateEditPage />} />
      <Route path="/w2l/:templateToken/approval" element={<W2lTemplateApprovePage />} />
      <Route path="/w2l/:templateToken/delete" element={<W2lTemplateDeletePage />} />
      <Route path="/video" element={<W2lTemplateListPage />} />
      <Route path="/upload/tts" element={<UploadTtsModelPage />} />
      <Route path="/upload/tts_model" element={<UploadNewTtsModelPage />} />
      <Route path="/upload/sd" lazy={() => import("./pages/upload/UploadSdWeightPage")} />
      <Route path="/upload/lora" lazy={() => import("./pages/upload/UploadLoraWeightPage")} />
      <Route path="/upload/workflow" lazy={() => import("./pages/upload/UploadWorkflowPage")} />
      <Route path="/contribute" element={<ContributeIndexPage />} />
      <Route path="/moderation/user/list" element={<ModerationUserListFc />} />

      <Route path="/moderation/user_feature_flags/:username?" element={<ModerationUserFeatureFlagsPage />} />
      <Route path="/moderation/ip_bans/:ipAddress" element={<ModerationViewIpBanFc />} />
      <Route path="/moderation/ip_bans" element={<ModerationIpBanListFc />} />
      <Route path="/moderation/voice_stats" element={<ModerationVoiceStatsFc />} />
      <Route path="/moderation/job_stats" element={<ModerationJobStatsFc />} />
      <Route path="/moderation/job_control" element={<ModerationJobControlPage />} />
      <Route path="/moderation/token_info" element={<ModerationTokenInfoPage />} />
      <Route path="/moderation/tts_category/list" element={<ModerationTtsCategoryListPage />} />
      <Route path="/moderation/tts_category/edit/:token" element={<ModerationTtsCategoryEditPage />} />
      <Route path="/moderation/category/delete/:token" element={<ModerationCategoryDeletePage />} />
      <Route path="/moderation/approve/w2l_templates" element={<ModerationPendingW2lTemplatesFc />} />
      <Route path="/moderation" element={<ModerationPage />} />
      <Route path="/clone" element={<VoiceCloneRequestPage />} />
      <Route path="/patrons" element={<PatronPage />} />
      <Route path="/product-usage" element={<ProductUsageInfoPage />} />
      <Route path="/voice-conversion/:token/delete" lazy={() => import("./pages/vc/vc_model_delete/VcModelDeletePage")} />
      <Route path="/voice-conversion/:token/edit" lazy={() => import("./pages/vc/vc_model_edit/VcModelEditPage")} />
      <Route path="/voice-conversion/:token" lazy={() => import("./pages/vc/vc_model_view/VcModelViewPage")} />
      <Route path="/dashboard" lazy={() => import("./pages/dashboard/DashboardPage")} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/face-animator/:mediaToken?" element={<FaceAnimator />} />
      <Route path="/fbx-to-gltf/:mediaToken?" lazy={() => import("./pages/fbx_to_gltf/FbxToGltfPage")} />
      <Route path="/commissions" element={<CommunityCommissionsPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/guide" element={<GuidePage />} />
      <Route path="/old" element={<VocodesPage />} />

      <Route path="/dev-upload" lazy={() => import("./pages/dev_upload/DevUpload")} />
      <Route path="/dev-upload-alt" lazy={() => import("./pages/dev_upload/DevUploadAlt")} />
      {/* <Route path="/dev-media-input" lazy={() => import("./pages/dev_upload/DevMediaInput")} /> */}


      <Route path="/tts" lazy={() => import("./pages/audio_gen/tts/NewTTS")} />
      <Route path="/voice-conversion" lazy={() => import("./pages/audio_gen/vc/NewVC")} />
      <Route path="/ai-live-portrait" lazy={() => import("./pages/live_portrait/LivePortrait")} />
      <Route path="/ai-lip-sync" lazy={() => import("./pages/lipsync/Lipsync")} />
      <Route path="/webcam-acting" lazy={() => import("./pages/live_portrait/CameraLivePortrait")} />
      <Route path="/voice-designer/create" element={<VoiceDesignerFormPage />} />
      <Route path="/voice-designer/dataset/:dataset_token/edit" element={<VoiceDesignerFormPage />} />
      <Route path="/voice-designer/dataset/:dataset_token/upload" element={<VoiceDesignerFormPage />} />
      <Route path="/voice-designer/voice/:voice_token/edit" element={<VoiceDesignerVoiceEditPage />} />
      <Route path="/voice-designer/voice/:voice_token" lazy={() => import("./pages/voice_designer/VoiceDesignerUseVoicePage")} />
      <Route path="/inference-jobs-list" lazy={() => import("./pages/inference_jobs_page/InferenceJobsPage")} />
      <Route path="/voice-designer" element={<VoiceDesignerMainPage />} />
      <Route path="/style-video/:mediaToken?" element={<StyleVideo />} />
      <Route path="/video-mocap/:mediaToken?" element={<VideoMocap />} />
      <Route path="/text-to-image" lazy={() => import("./pages/text_to_image/TextToImagePage")} />
      <Route path="/beta/3d-video-compositor/form" element={<Beta3DVideoCompositorForm />} />
      <Route path="/beta/3d-video-compositor" element={<Beta3DVideoCompositorPage />} />
      <Route path="/beta/2d-video-compositor/form" element={<BetaVideoCompositorForm />} />
      <Route path="/beta/2d-video-compositor" element={<BetaVideoCompositorPage />} />
      <Route path="/beta/lip-sync/form" element={<BetaLipSyncForm />} />
      <Route path="/beta/lip-sync" element={<BetaLipSyncPage />} />
      <Route path="/studio-mobile-check" element={<StudioMobileCheckPage />} />
      <Route path="/category/create" element={<CreateCategoryPage />} />
      <Route path="/creator-onboarding" element={<CreatorTypeformPage />} />
      <Route path="/welcome" lazy={() => import("./pages/beta_key/SignUpSuccessPage")} />


      {/* <Route path="/beta-key/create" lazy={() => { import("" />
      <Route path="/beta-key/redeem/success" element={<RedeemSuccessPage />} />
      <Route path="/beta-key/redeem/:token?" element={<RedeemBetaKeyPage />} />
      <Route path="/beta-key/list" element={<BetaKeysListPage />} />
      <Route path="/waitlist-next-steps" element={<WaitlistNextStepsPage />} /> */}




      <Route path="/dev/tools" element={<ToolsTestPage />} />
      <Route path="/tools" lazy={() => import("./pages/creator_tools/CreatorToolsPage")} />
    </Route>
    // </Routes>

  )
);


function Layout() {
  return (
    <>
      <div id="wrapper" className="no-padding">
        <CoreServicesProvider>
        <TopNav />
        <ProfileSidePanel />
        <Outlet />
        </CoreServicesProvider>
      </div>
    </>
  );
}


export default function PageContainer() {
  return (
    <>
      {/* <ScrollToTop /> */}
      {/* <Routes >
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />

          <Route path="/firehose" element={<FirehoseEventListPage />} />
          <Route path="/news" element={<NewsPage />} />

          <Route path="/leaderboard" element={<LeaderboardPage />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/password-reset/verify" element={<PasswordResetVerificationPage />} />

          <Route path="/password-reset" element={<PasswordResetEmailPage />} />

          <Route path="/profile/:username/edit" element={<ProfileEditFc />} />

          <Route path="/profile/:username/ban" element={<ProfileBanFc />} />

          <Route path="/profile/:username" element={<ProfilePageV3 />} />

          <Route path="/signup" element={<SignupPage />} />

          <Route path="/set-username" element={<SetUsernamePage />} />

          <Route path="/pricing" element={<PricingPage />} />

          <Route path="/checkout_success" element={<CheckoutSuccessPage />} />

          <Route path="/checkout_cancel" element={<CheckoutCancelPage />} />

          <Route path="/portal_success" element={<PortalSuccessPage />} />

          <Route path="/media/rename/:media_file_token" element={<MediaRenamePage />} />

          <Route path="/media/:token" element={<MediaPageSwitch />} />

          <Route path="/edit-cover-image/:token" element={<EditCoverImage />} />

          <Route path="/explore" element={<ExplorePage />} />

          <Route path="/weight/:weight_token/edit" element={<WeightEditPage />} />

          <Route path="/search/weights" element={<SearchPage />} />

          <Route path="/tts/result/:token/edit" element={<TtsResultEditPage />} />

          <Route path="/tts/result/:token/delete" element={<TtsResultDeletePage />} />

          <Route path="/tts/result/:token" element={<TtsResultViewPage />} />

          <Route path="/tts/:token/edit" element={<TtsModelEditPage />} />

          <Route path="/tts/:token/delete" element={<TtsModelDeletePage />} />

          <Route path="/tts/:token/categories" element={<TtsEditCategoriesPage />} />

          <Route path="/tts/:token" element={<TtsModelViewPage />} />

          <Route path="/w2l/result/:token/edit" element={<W2lResultEditPage />} />
          <Route path="/w2l/result/:token/delete" element={<W2lResultDeletePage />} />
          <Route path="/w2l/result/:token" element={<W2lResultViewPage />} />
          <Route path="/w2l/:templateToken/edit" element={<W2lTemplateEditPage />} />
          <Route path="/w2l/:templateToken/approval" element={<W2lTemplateApprovePage />} />
          <Route path="/w2l/:templateToken/delete" element={<W2lTemplateDeletePage />} />
          <Route path="/video" element={<W2lTemplateListPage />} />
          <Route path="/upload/tts" element={<UploadTtsModelPage />} />
          <Route path="/upload/tts_model" element={<UploadNewTtsModelPage />} />
          <Route path="/upload/sd" element={<UploadSdWeightPage />} />
          <Route path="/upload/lora" element={<UploadLoraWeightPage />} />
          <Route path="/upload/workflow" element={<UploadWorkflowPage />} />
          <Route path="/contribute" element={<ContributeIndexPage />} />
          <Route path="/moderation/user/list" element={<ModerationUserListFc />} />

          <Route path="/moderation/user_feature_flags/:username?" element={<ModerationUserFeatureFlagsPage />} />
          <Route path="/moderation/ip_bans/:ipAddress" element={<ModerationViewIpBanFc />} />
          <Route path="/moderation/ip_bans" element={<ModerationIpBanListFc />} />
          <Route path="/moderation/voice_stats" element={<ModerationVoiceStatsFc />} />
          <Route path="/moderation/job_stats" element={<ModerationJobStatsFc />} />
          <Route path="/moderation/job_control" element={<ModerationJobControlPage />} />
          <Route path="/moderation/token_info" element={<ModerationTokenInfoPage />} />
          <Route path="/moderation/tts_category/list" element={<ModerationTtsCategoryListPage />} />
          <Route path="/moderation/tts_category/edit/:token" element={<ModerationTtsCategoryEditPage />} />
          <Route path="/moderation/category/delete/:token" element={<ModerationCategoryDeletePage />} />
          <Route path="/moderation/approve/w2l_templates" element={<ModerationPendingW2lTemplatesFc />} />
          <Route path="/moderation" element={<ModerationPage />} />
          <Route path="/clone" element={<VoiceCloneRequestPage />} />
          <Route path="/patrons" element={<PatronPage />} />
          <Route path="/product-usage" element={<ProductUsageInfoPage />} />
          <Route path="/voice-conversion/:token/delete" element={<VcModelDeletePage />} />
          <Route path="/voice-conversion/:token/edit" element={<VcModelEditPage />} />
          <Route path="/voice-conversion/:token" element={<VcModelViewPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/face-animator/:mediaToken?" element={<FaceAnimator />} />
          <Route path="/fbx-to-gltf/:mediaToken?" element={<FbxToGltfPage />} />
          <Route path="/commissions" element={<CommunityCommissionsPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/old" element={<VocodesPage />} />
          <Route path="/dev-upload" element={<DevUpload />} />
          <Route path="/dev-upload-alt" element={<DevUploadAlt />} />
          <Route path="/dev-media-input" element={<DevMediaInput />} />
          <Route path="/tts" element={<NewTTS />} />
          <Route path="/voice-conversion" element={<NewVC />} />
          <Route path="/ai-live-portrait" element={<LivePortrait />} />
          <Route path="/ai-lip-sync" element={<Lipsync />} />
          <Route path="/webcam-acting" element={<CameraLivePortrait />} />
          <Route path="/voice-designer/create" element={<VoiceDesignerFormPage />} />
          <Route path="/voice-designer/dataset/:dataset_token/edit" element={<VoiceDesignerFormPage />} />
          <Route path="/voice-designer/dataset/:dataset_token/upload" element={<VoiceDesignerFormPage />} />
          <Route path="/voice-designer/voice/:voice_token/edit" element={<VoiceDesignerVoiceEditPage />} />
          <Route path="/voice-designer/voice/:voice_token" element={<VoiceDesignerUseVoicePage />} />
          <Route path="/inference-jobs-list" element={<InferenceJobsPage />} />
          <Route path="/voice-designer" element={<VoiceDesignerMainPage />} />
          <Route path="/style-video/:mediaToken?" element={<StyleVideo />} />
          <Route path="/video-mocap/:mediaToken?" element={<VideoMocap />} />
          <Route path="/text-to-image" element={<TextToImagePage />} />
          <Route path="/character/donald-trump" element={<NewTrumpTTS />} />
          <Route path="/beta/3d-video-compositor/form" element={<Beta3DVideoCompositorForm />} />
          <Route path="/beta/3d-video-compositor" element={<Beta3DVideoCompositorPage />} />
          <Route path="/beta/2d-video-compositor/form" element={<BetaVideoCompositorForm />} />
          <Route path="/beta/2d-video-compositor" element={<BetaVideoCompositorPage />} />
          <Route path="/beta/lip-sync/form" element={<BetaLipSyncForm />} />
          <Route path="/beta/lip-sync" element={<BetaLipSyncPage />} />
          <Route path="/studio-mobile-check" element={<StudioMobileCheckPage />} />
          <Route path="/category/create" element={<CreateCategoryPage />} />
          <Route path="/creator-onboarding" element={<CreatorTypeformPage />} />
          <Route path="/welcome" element={<SignUpSuccessPage />} />
          <Route path="/beta-key/create" element={<CreateBetaKeyPage />} />
          <Route path="/beta-key/redeem/success" element={<RedeemSuccessPage />} />
          <Route path="/beta-key/redeem/:token?" element={<RedeemBetaKeyPage />} />
          <Route path="/beta-key/list" element={<BetaKeysListPage />} />
          <Route path="/dev/tools" element={<ToolsTestPage />} />
          {/* <Route path="/tools" element={<CreatorToolsPage />} /> */}
          {/* <Route path="/waitlist-next-steps" element={<WaitlistNextStepsPage />} /> */}
        {/* </Route> */}
      {/* </Routes>  */}
  
    </>
  );
}

import React, { useState } from "react";
import {
  BillingCadence,
  CreateArtCraftPortalManagePlan,
  CreateArtCraftPortalSwitchPlan,
  CreateArtCraftSignupSubscriptionCheckout,
  CreateArtCraftSubscriptionCheckout,
} from "@storyteller/components/src/api/premium/ArtCraftBilling";
import {
  CreateStripePortalRedirect,
  CreateStripePortalRedirectIsSuccess,
} from "@storyteller/components/src/api/premium/CreateStripePortalRedirect";
import { PosthogClient } from "@storyteller/components/src/analytics/PosthogClient";
import { Analytics } from "../../../../common/Analytics";
import { usePrefixedDocumentTitle } from "../../../../common/UsePrefixedDocumentTitle";
import MentionsSection from "components/common/MentionsSection";
import { useSession } from "hooks";
import { ARTCRAFT_PLANS, ArtCraftPlan } from "./pricing/ArtCraftPlans";
import PricingPromoBanner from "./pricing/PricingPromoBanner";
import BillingToggle from "./pricing/BillingToggle";
import PlanCard from "./pricing/PlanCard";
import EnterpriseCard from "./pricing/EnterpriseCard";
import "./pricing/PricingPage.scss";

export default function PricingPage() {
  const { loggedIn, sessionSubscriptions } = useSession();
  PosthogClient.recordPageview();
  usePrefixedDocumentTitle("ArtCraft Pricing");

  const [cadence, setCadence] = useState<BillingCadence>("yearly");
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);
  const [portalBusy, setPortalBusy] = useState(false);
  const [error, setError] = useState(false);

  const activeArtCraftSlug =
    sessionSubscriptions?.getActiveArtCraftProductSlug();
  const hasLegacyFakeYouSub =
    sessionSubscriptions?.hasActiveFakeYouSubscription();

  const getButtonText = (plan: ArtCraftPlan): string => {
    if (plan.slug === activeArtCraftSlug) return "Current Plan";
    if (activeArtCraftSlug) return "Switch Plan";
    return "Get Plan";
  };

  const handleSelectPlan = async (plan: ArtCraftPlan) => {
    if (plan.slug === activeArtCraftSlug || processingPlan) return;

    setProcessingPlan(plan.slug);
    setError(false);
    Analytics.premiumSelectArtCraftPlan(plan.slug, cadence);

    try {
      if (!loggedIn) {
        // Stripe checkout creates the ArtCraft account — no signup detour.
        const response = await CreateArtCraftSignupSubscriptionCheckout(
          plan.slug,
          cadence,
          document.referrer || undefined,
          window.location.href
        );
        if (!response.success || !response.stripe_checkout_redirect_url) {
          throw new Error(response.error_message);
        }
        Analytics.premiumForwardToStripeCheckout();
        window.location.href = response.stripe_checkout_redirect_url;
        return;
      }

      if (activeArtCraftSlug) {
        const response = await CreateArtCraftPortalSwitchPlan(
          plan.slug,
          cadence
        );
        if (!response.success || !response.stripe_portal_url) {
          throw new Error(response.error_message);
        }
        Analytics.premiumForwardToStripePortal();
        window.location.href = response.stripe_portal_url;
        return;
      }

      const response = await CreateArtCraftSubscriptionCheckout(
        plan.slug,
        cadence
      );
      if (!response.success || !response.stripe_checkout_redirect_url) {
        throw new Error(response.error_message);
      }
      Analytics.premiumForwardToStripeCheckout();
      window.location.href = response.stripe_checkout_redirect_url;
    } catch (e) {
      Analytics.premiumArtCraftCheckoutError();
      setError(true);
      setProcessingPlan(null);
    }
  };

  const handleManageArtCraftPlan = async () => {
    setPortalBusy(true);
    const response = await CreateArtCraftPortalManagePlan();
    if (response.success && response.stripe_portal_url) {
      Analytics.premiumForwardToStripePortal();
      window.location.href = response.stripe_portal_url;
      return;
    }
    setPortalBusy(false);
  };

  const handleManageLegacyFakeYouPlan = async () => {
    setPortalBusy(true);
    Analytics.premiumForwardToStripePortal();
    const response = await CreateStripePortalRedirect();
    if (CreateStripePortalRedirectIsSuccess(response)) {
      window.location.href = response.stripe_portal_redirect_url;
      return;
    }
    setPortalBusy(false);
  };

  return (
    <>
      <div className="acp">
        <div className="acp-inner">
          <PricingPromoBanner />

          <div className="acp-hero">
            <span className="acp-hero-eyebrow">FakeYou is now ArtCraft</span>
            <h1>Pick a Plan</h1>
            <p className="acp-hero-sub">
              Get a ton of generations and invest in a tool you'll always own.
              Your subscription helps keep ArtCraft free and open for everyone.
            </p>
            <p className="acp-hero-note">
              You're subscribing to{" "}
              <a
                href="https://getartcraft.com"
                target="_blank"
                rel="noreferrer"
              >
                ArtCraft
              </a>
              , our AI voice generation and art studio. After payment you'll
              continue on getartcraft.com.
            </p>
          </div>

          <BillingToggle cadence={cadence} onChange={setCadence} />

          <div className="acp-grid">
            {ARTCRAFT_PLANS.map(plan => (
              <PlanCard
                key={plan.slug}
                plan={plan}
                isYearly={cadence === "yearly"}
                isCurrent={plan.slug === activeArtCraftSlug}
                buttonText={getButtonText(plan)}
                disabled={processingPlan !== null}
                processing={processingPlan === plan.slug}
                onSelect={handleSelectPlan}
              />
            ))}
            <EnterpriseCard
              onContactOpen={() => Analytics.premiumArtCraftEnterpriseContact()}
            />
          </div>

          {error && (
            <div className="acp-error">
              Couldn't start checkout. Please try again, or subscribe directly
              at{" "}
              <a
                href="https://getartcraft.com/pricing"
                target="_blank"
                rel="noreferrer"
              >
                getartcraft.com/pricing
              </a>
              .
            </div>
          )}

          {activeArtCraftSlug && (
            <div className="acp-manage">
              <button
                type="button"
                onClick={handleManageArtCraftPlan}
                disabled={portalBusy}
              >
                {portalBusy ? "Loading..." : "Manage Plan"}
              </button>
            </div>
          )}

          {hasLegacyFakeYouSub && (
            <div className="acp-manage">
              <button
                type="button"
                onClick={handleManageLegacyFakeYouPlan}
                disabled={portalBusy}
              >
                Manage your existing FakeYou subscription
              </button>
            </div>
          )}

          <p className="acp-footnote">
            FakeYou is now ArtCraft. Subscriptions are billed by ArtCraft and
            unlock credits for audio, image, and video generation at{" "}
            <a href="https://getartcraft.com" target="_blank" rel="noreferrer">
              getartcraft.com
            </a>
            .
          </p>
        </div>
      </div>
      <MentionsSection />
    </>
  );
}

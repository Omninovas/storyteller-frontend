import { ApiConfig } from "@storyteller/components";

export type ArtCraftPlanSlug = "artcraft_basic" | "artcraft_pro" | "artcraft_max";
export type BillingCadence = "yearly" | "monthly";

export interface ArtCraftCheckoutResponse {
  success: boolean;
  stripe_checkout_redirect_url?: string;
  error_message?: string;
}

export interface ArtCraftPortalResponse {
  success: boolean;
  stripe_portal_url?: string;
  error_message?: string;
}

async function postJson<T extends { success: boolean }>(
  endpoint: string,
  body: object
): Promise<T> {
  return await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(body),
  })
    .then(res => res.json())
    .then(res => {
      if (res && "success" in res) {
        return res as T;
      }
      return { success: false } as T;
    })
    .catch(() => {
      return { success: false } as T;
    });
}

export async function CreateArtCraftSubscriptionCheckout(
  plan: ArtCraftPlanSlug,
  cadence: BillingCadence
): Promise<ArtCraftCheckoutResponse> {
  const endpoint = new ApiConfig().artcraftSubscriptionCheckout();
  return await postJson<ArtCraftCheckoutResponse>(endpoint, { plan, cadence });
}

export async function CreateArtCraftSignupSubscriptionCheckout(
  plan: ArtCraftPlanSlug,
  cadence: BillingCadence,
  maybeReferralUrl?: string,
  maybeLandingUrl?: string
): Promise<ArtCraftCheckoutResponse> {
  const endpoint = new ApiConfig().artcraftSignupSubscriptionCheckout();
  return await postJson<ArtCraftCheckoutResponse>(endpoint, {
    plan,
    cadence,
    ...(maybeReferralUrl && { maybe_referral_url: maybeReferralUrl }),
    ...(maybeLandingUrl && { maybe_landing_url: maybeLandingUrl }),
  });
}

export async function CreateArtCraftPortalSwitchPlan(
  plan: ArtCraftPlanSlug,
  cadence: BillingCadence
): Promise<ArtCraftPortalResponse> {
  const endpoint = new ApiConfig().artcraftPortalSwitchPlan();
  return await postJson<ArtCraftPortalResponse>(endpoint, { plan, cadence });
}

export async function CreateArtCraftPortalManagePlan(): Promise<ArtCraftPortalResponse> {
  const endpoint = new ApiConfig().artcraftPortalManagePlan();
  return await postJson<ArtCraftPortalResponse>(endpoint, {});
}

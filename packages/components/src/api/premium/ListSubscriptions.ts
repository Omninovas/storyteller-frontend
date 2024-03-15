import MakeRequest from "../MakeRequest";

export interface ActiveSubscription {
  namespace: string,
  product_slug: string,
}

export interface ListSubscriptionsRequest {}

export interface ListSubscriptionsResponse {
  success: boolean,
  maybe_loyalty_program?: string,
  active_subscriptions: ActiveSubscription[],
}

export const ListSubscriptions = MakeRequest<string, ListSubscriptionsRequest, ListSubscriptionsResponse,{}>({
  method: "GET",
  routingFunction: () => `/v1/billing/active_subscriptions`,
});

import { useEffect, useState } from "react";
import deepEqual from "deep-equal";
import Cookies from "universal-cookie";
import { ListSubscriptions, ListSubscriptionsResponse } from "@storyteller/components/src/api/premium/ListSubscriptions";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { PosthogClient } from "@storyteller/components/src/analytics/PosthogClient";
import { useInterval } from "hooks";

declare const window: Window & { dataLayer: Record<string, unknown>[] };

export default function useSubscriptionsPoll() {
  const [subscriptions, subscriptionsSet] = useState<SessionWrapper>(SessionWrapper.emptySession());
  const [initialized,initializedSet] = useState(false);
  const defaultInt = 60000;

  // const interval = Math.max(defaultInt, session.refresh_interval_millis || defaultInt);

  const onTick = ({ eventProps: { subscriptions: currentSubscriptions } }: { eventProps: { subscriptions: any }}) => {
    ListSubscriptions("",{})
    .then((res: ListSubscriptionsResponse) => {

    });
  };

  const querySession = () =>  new Promise(() => onTick({ eventProps: { subscriptions } }));

  useEffect(() => {
    if (!initialized) {
      initializedSet(true);
      onTick({ eventProps: { subscriptions } });
    }

  },[initialized,subscriptions]);

  useInterval({ eventProps: { subscriptions }, interval: defaultInt, onTick, locked: !initialized, });

  return {
    subscriptions,
    querySession
  };
};
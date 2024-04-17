import { useState } from "react";
import deepEqual from "deep-equal";
import Cookies from "universal-cookie";
import { ListSubscriptions, ListSubscriptionsResponse } from "@storyteller/components/src/api/premium/ListSubscriptions";
import { SessionSubscriptionsWrapper } from "@storyteller/components/src/session/SessionSubscriptionsWrapper";
import { useInterval } from "hooks";

export interface SubscriptionOnTickEvent {
  restart?: () => void
};

export default function useSubscriptionsPoll() {
  const [subscriptions, subscriptionsSet] = useState<SessionSubscriptionsWrapper>( SessionSubscriptionsWrapper.emptySubscriptions());

  const onTick = ({ restart }: SubscriptionOnTickEvent) => {
    ListSubscriptions("",{})
    .then((res: ListSubscriptionsResponse) => {
      const newSubscriptions = SessionSubscriptionsWrapper.wrapResponse(res);
      const plan = newSubscriptions.getActiveProductSlug();
      const cookies = new Cookies();
      const subscriptionsMatch = deepEqual(subscriptions,newSubscriptions);

      // console.log("🩵",{ subscriptions,newSubscriptions, subscriptionsMatch});

      if (plan !== undefined) {
        cookies.set("logged_in_user_plan", plan, {
          path: "/",
          expires: new Date(Date.now() + 3 * 86400000),
        });
      } else {
        cookies.remove("logged_in_user_plan", { path: "/" });
      }

      if (!subscriptionsMatch && restart) {
        // console.log("👩🏻‍🎤",restart);
        subscriptionsSet(newSubscriptions);
        restart();
      }
    });
  };

  const querySubscriptions = () =>  new Promise(() => onTick({}));

  useInterval({
    debug: "subscriptions",
    interval: 6000,
    onTick
  });

  return {
    subscriptions,
    querySubscriptions
  };
};
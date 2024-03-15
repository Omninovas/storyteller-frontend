import { useEffect, useState } from "react";
import deepEqual from "deep-equal";
import Cookies from "universal-cookie";
import { GetSession, GetSessionResponse } from "@storyteller/components/src/api/account/GetSession";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { PosthogClient } from "@storyteller/components/src/analytics/PosthogClient";
import { useInterval } from "hooks";

declare const window: Window & { dataLayer: Record<string, unknown>[] };

export default function useSessionPoll() {
  const [session, sessionSet] = useState<SessionWrapper>(SessionWrapper.emptySession());
  const [initialized,initializedSet] = useState(false);
  const [kill,killSet] = useState(false);
  const defaultInt = 6000;

  // console.log("🟦",initialized);

  // const interval = Math.max(defaultInt, session.refresh_interval_millis || defaultInt);

  const onTick = ({ currentSession }: { currentSession: SessionWrapper }) => {
    GetSession("",{})
    .then((res: GetSessionResponse) => {
      const newSession = SessionWrapper.wrapResponse(res);
      const username = newSession.getDisplayName();
      const cookies = new Cookies();

      if (username !== undefined) {
        // Track only logged-in users (for now)
        PosthogClient.enablePosthog();
        PosthogClient.setUsername(username);
        cookies.set("logged_in_username", username, {
          path: "/",
          expires: new Date(Date.now() + 3 * 86400000),
        });
        window.dataLayer.push({ user_id: username });

      } else {
        cookies.remove("logged_in_username", { path: "/" });
      }

      if (!deepEqual(newSession, currentSession)) {
        console.log("😬",{newSession,currentSession});
        sessionSet(newSession);
        killSet(true);
        // initializedSet(false);
      }

    });
  };

  const querySession = () =>  new Promise(() => onTick({ currentSession: session }));

  useEffect(() => {
    if (!initialized) {
      initializedSet(true);
      onTick({ currentSession: session });
    }

  },[initialized,kill,session]);

  useInterval({ currentSession: session, debug: true, interval: defaultInt, onTick, locked: kill || !initialized, });

  return {
    session,
    querySession
  };
};
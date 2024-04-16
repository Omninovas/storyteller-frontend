import { useEffect, useState } from "react";
import deepEqual from "deep-equal";
import Cookies from "universal-cookie";
import { GetSession, GetSessionResponse } from "@storyteller/components/src/api/account/GetSession";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { PosthogClient } from "@storyteller/components/src/analytics/PosthogClient";
import { useInterval } from "hooks";

export interface sessionOnTickEvent { eventProps: { session: SessionWrapper } };

declare const window: Window & { dataLayer: Record<string, unknown>[] };

export default function useSessionPoll() {
  const [session, sessionSet] = useState<SessionWrapper>(SessionWrapper.emptySession());
  const [initialized,initializedSet] = useState(false);
  const [kill,killSet] = useState(false);
  const defaultInt = 6000;

  console.log("🟦",initialized,kill);

  // const interval = Math.max(defaultInt, session.refresh_interval_millis || defaultInt);

  const onTick = ({ eventProps: { session: currentSession } }: sessionOnTickEvent) => {

    GetSession("",{})
    .then((res: GetSessionResponse) => {
      const newSession = SessionWrapper.wrapResponse(res);
      const username = newSession.getDisplayName();
      const cookies = new Cookies();

      console.log("😎",currentSession, newSession);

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

      const { maybe_feature_flags, ...currentThing } = currentSession.sessionStateResponse?.user || { maybe_feature_flags: [] };
      const { maybe_feature_flags: abx, ...newThing } = newSession.sessionStateResponse?.user || { maybe_feature_flags: [] };

      console.log("🟢",deepEqual(currentThing,newThing), currentThing,newThing );

      if (!deepEqual(newSession.sessionStateResponse, currentSession.sessionStateResponse)) {
        console.log("😬",{
          a: newSession.sessionStateResponse,
          b: currentSession.sessionStateResponse
        });

        sessionSet(newSession);
        killSet(true);
        // initializedSet(false);
      }

    });
  };


  const querySession = () =>  new Promise(() => onTick({ eventProps: { session } }));

  useEffect(() => {
    if (!initialized) {
      initializedSet(true);
      onTick({ eventProps: { session } });
    }

    if (kill) {
      killSet(false);
    }

  },[initialized,kill,session]);

  useInterval({
    debug: "useSessionPoll",
    eventProps: { session },
    interval: defaultInt,
    locked: kill || !initialized,
    onTick
  });

  return {
    session,
    querySession
  };
};
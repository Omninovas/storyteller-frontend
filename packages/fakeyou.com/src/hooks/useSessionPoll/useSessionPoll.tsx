import { useState } from "react";
import deepEqual from "deep-equal";
import Cookies from "universal-cookie";
import { GetSession, GetSessionResponse } from "@storyteller/components/src/api/account/GetSession";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { PosthogClient } from "@storyteller/components/src/analytics/PosthogClient";
import { useInterval } from "hooks";

export interface sessionOnTickEvent { restart?: () => void };

declare const window: Window & { dataLayer: Record<string, unknown>[] };

export default function useSessionPoll() {
  const [session, sessionSet] = useState<SessionWrapper>(SessionWrapper.emptySession());

  const onTick = ({ restart }: sessionOnTickEvent) => {

    GetSession("",{})
    .then((res: GetSessionResponse) => {
      const newSession = SessionWrapper.wrapResponse(res);
      const username = newSession.getDisplayName();
      const cookies = new Cookies();
      const sessionsMatch = deepEqual(newSession,session);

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

      if (restart && !sessionsMatch) {
        sessionSet(newSession);
        restart();
      }

    });
  };

  const querySession = () =>  new Promise(() => onTick({}));

  useInterval({
    debug: "useSessionPoll",
    interval: 6000,
    onTick
  });

  return {
    session,
    querySession
  };
};
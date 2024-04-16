import { useEffect, useState } from "react";
import deepEqual from "deep-equal";
import Cookies from "universal-cookie";
import { GetSession, GetSessionResponse } from "@storyteller/components/src/api/account/GetSession";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { PosthogClient } from "@storyteller/components/src/analytics/PosthogClient";
import { useInterval } from "hooks";

<<<<<<< HEAD
export interface sessionOnTickEvent { eventProps: { session: SessionWrapper } };

=======
>>>>>>> f074da6b (setup session polling and rewrote PageContainer as a functional component)
declare const window: Window & { dataLayer: Record<string, unknown>[] };

export default function useSessionPoll() {
  const [session, sessionSet] = useState<SessionWrapper>(SessionWrapper.emptySession());
  const [initialized,initializedSet] = useState(false);
<<<<<<< HEAD
  const [kill,killSet] = useState(false);
  const defaultInt = 6000;

  console.log("🟦",initialized,kill);

  // const interval = Math.max(defaultInt, session.refresh_interval_millis || defaultInt);

  const onTick = ({ eventProps: { session: currentSession } }: sessionOnTickEvent) => {
=======
  const defaultInt = 60000;

  console.log("🔥",session);
  // const interval = Math.max(defaultInt, session.refresh_interval_millis || defaultInt);

  const onTick = ({ currentSession }: { currentSession: SessionWrapper }) => {
>>>>>>> f074da6b (setup session polling and rewrote PageContainer as a functional component)
    GetSession("",{})
    .then((res: GetSessionResponse) => {
      const newSession = SessionWrapper.wrapResponse(res);
      const username = newSession.getDisplayName();
      const cookies = new Cookies();

<<<<<<< HEAD
      console.log("😎",currentSession, newSession);
=======
      console.log("😎",username);
>>>>>>> f074da6b (setup session polling and rewrote PageContainer as a functional component)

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

<<<<<<< HEAD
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
=======
      if (!deepEqual(newSession, currentSession)) {
        sessionSet(newSession);
>>>>>>> f074da6b (setup session polling and rewrote PageContainer as a functional component)
      }

    });
  };

<<<<<<< HEAD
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
=======
  useEffect(() => {
    if (!initialized) {
      initializedSet(true);
      onTick({ currentSession: session });
    }

  },[initialized,session]);

  useInterval({ interval: defaultInt, onTick, locked: !initialized, });

  return session;
>>>>>>> f074da6b (setup session polling and rewrote PageContainer as a functional component)
};
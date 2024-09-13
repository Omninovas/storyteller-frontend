import React from "react";
import {
  AppStatusProvider,
  InferenceJobsProvider,
  ModalProvider,
  NotificationProvider,
  SessionProvider,
  SignUpQuestionnaireProvider,
} from "components/providers";
import ServerStatusChecker from "./ServerStatusChecker";

interface Props {
  children?: any;
  querySession: any;
  querySubscriptions: any;
  state: any;
}

export default function CoreServicesProvider({
  children,
  querySession,
  querySubscriptions,
  state,
}: Props) {
  const sessionProps = {
    querySession: querySession,
    querySubscriptions,
    sessionSubscriptions: state.sessionSubscriptionsWrapper,
    sessionWrapper: state.sessionWrapper,
    sessionFetched: state.sessionFetched,
  };

  return (
    <AppStatusProvider>
      <SessionProvider {...sessionProps}>
        <InferenceJobsProvider>
          <NotificationProvider>
            <ServerStatusChecker />
            <ModalProvider>
              <SignUpQuestionnaireProvider>
                {children}
              </SignUpQuestionnaireProvider>
            </ModalProvider>
          </NotificationProvider>
        </InferenceJobsProvider>
      </SessionProvider>
    </AppStatusProvider>
  );
}

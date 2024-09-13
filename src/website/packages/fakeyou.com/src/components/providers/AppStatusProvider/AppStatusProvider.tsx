import React, { createContext } from "react";

import {
  GetAppState,
  GetAppStateResponse,
} from "@storyteller/components/src/api/app_state/GetAppState";
import { useInterval } from "hooks";

interface AppStatusProviderProps {
  children: any;
}

interface AppStatusType {}

export const AppStatusContext = createContext<AppStatusType>({});

export default function AppStatusProvider({
  children,
}: AppStatusProviderProps) {
  const interval = 5000;

  const onTick = () => {
    console.log("🐸");
    GetAppState("", {}).then((res: GetAppStateResponse) => {
      console.log("😎", res);
      // serverStatusSet(res);
    });
  };

  useInterval({ interval, onTick, locked: false });

  return (
    <AppStatusContext.Provider
      {...{
        value: {},
      }}
    >
      {children}
    </AppStatusContext.Provider>
  );
}

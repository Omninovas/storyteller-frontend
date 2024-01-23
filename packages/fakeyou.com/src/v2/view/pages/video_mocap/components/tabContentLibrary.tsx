import SelectModal from "components/common/SelectModal/SelectModal";
import React from "react";
import { states, Action, State } from "../videoMocapReducer";
import ButtonGenerateMocap from "./buttonGenerateMocap";

export default function TabContentLibrary({
  t, pageState, dispatchPageState
}:{
  t: Function;
  pageState: State;
  dispatchPageState: (action: Action) => void;
}){
  /*
  const handleOnSelect = (token: string|null)=>{
    if(token)
      dispatchPageState({
        type: "selectedMedia",
        payload:{
          mediaFileToken: token
        }
      })
    else
      dispatchPageState({type:"restart"})
  }
  */
  
  return (
    <>
      <SelectModal
        modalTitle={t("modal.selectVideo")}
        label={t("label.selectVideo")}
        // onSelect={handleOnSelect}
        tabs={[
          {
            label: "All Videos",
            tabKey: "allVideos",
            mediaTypeFilter: "video",
            searcher: false,
            type: "media",
          },
        ]}
      />
      {pageState.status === states.MEDIA_SELECTED &&
        <ButtonGenerateMocap
          {...{t, pageState, dispatchPageState}}
        />
      }
    </>
  );
}

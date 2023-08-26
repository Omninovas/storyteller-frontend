import React from "react";
import Panel from "../../common/Panel/Panel";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface PageHeaderModelViewProps {
  titleIcon?: IconDefinition;
  title: string;
  subText?: React.ReactNode;
  ratingBtn?: React.ReactNode;
  ratingStats?: React.ReactNode;
  extras?: React.ReactNode;
  view?: "regular" | "edit" | "delete";
  modelType?: "TTS" | "V2V";
  search?: React.ReactNode;
}

export default function PageHeaderModelView({
  titleIcon,
  title,
  subText,
  ratingBtn,
  ratingStats,
  extras,
  view = "regular",
  modelType = "TTS",
  search,
}: PageHeaderModelViewProps) {
  const icon = (
    <>{titleIcon && <FontAwesomeIcon icon={titleIcon} className="me-3" />}</>
  );

  return (
    <div className="pt-2 pt-lg-4 pb-4">
      {view === "regular" && (
        <Panel padding>
          <h2 className="fw-bold mb-4">
            {icon}
            {title}
          </h2>
          {subText}
          {search}

          <hr className="my-4" />

          <div className="d-flex flex-column flex-lg-row flex-column-reverse gap-3">
            <div className="d-flex gap-3">
              {ratingBtn}
              <div className="d-lg-none">{extras}</div>
            </div>
            {ratingStats}
            <div className="flex-grow-1 d-none d-lg-flex justify-content-end">
              {extras}
            </div>
          </div>
        </Panel>
      )}

      {view === "edit" && (
        <Panel padding>
          <div className="d-flex">
            <div className="flex-grow-1">
              <h2 className="fw-bold mb-0">
                {icon}Edit {modelType} Model
              </h2>
            </div>
          </div>
        </Panel>
      )}

      {view === "delete" && (
        <Panel padding>
          <div className="d-flex">
            <div className="flex-grow-1">
              <h2 className="fw-bold mb-0">
                {icon}Delete {modelType} Model
              </h2>
            </div>
          </div>
        </Panel>
      )}
    </div>
  );
}

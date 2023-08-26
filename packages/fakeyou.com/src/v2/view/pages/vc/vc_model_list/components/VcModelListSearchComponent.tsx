import { VoiceConversionModelListItem } from "@storyteller/components/src/api/voice_conversion/ListVoiceConversionModels";
import React, { useState } from "react";
import { Select } from "components/common/Inputs/Inputs";
import { FastReactSelectOption } from "../../../../_common/react_select/FastReactSelectOption";
import { Analytics } from "../../../../../../common/Analytics";
import { FixedSingleValueSelectOption } from "../../../../_common/react_select/FixedSingleValueSelectOption";
import { createFilter } from "react-select";
import { faMicrophone } from "@fortawesome/pro-solid-svg-icons";
import { Link } from "react-router-dom";

interface Props {
  voiceConversionModels: Array<VoiceConversionModelListItem>;
  setVoiceConversionModels: (
    ttsVoices: Array<VoiceConversionModelListItem>
  ) => void;

  maybeSelectedVoiceConversionModel?: VoiceConversionModelListItem;
  setMaybeSelectedVoiceConversionModel: (
    maybeSelectedVoiceConversionModel: VoiceConversionModelListItem
  ) => void;
}

function VcModelListSearch(props: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleChange = (option: any, actionMeta: any) => {
    const voiceConversionModelToken = option?.value;
    // TODO: Cache a lookup table
    //const maybeNewVoiceConversionModel = props.allVoiceConversionModelsByTokenMap.get(token);
    const maybeNewVoiceConversionModel = props.voiceConversionModels.find(
      (voiceConversionModel) => {
        return voiceConversionModel.token === voiceConversionModelToken;
      }
    );
    if (maybeNewVoiceConversionModel !== undefined) {
      props.setMaybeSelectedVoiceConversionModel(maybeNewVoiceConversionModel);
    }
  };

  interface DropdownOption {
    label: string;
    value: string;
    creatorName?: string;
    modelType?: string;
  }

  let options: DropdownOption[] = props.voiceConversionModels.map(
    (voiceConversionModel) => {
      return {
        label: voiceConversionModel.title,
        value: voiceConversionModel.token,
        creatorName: voiceConversionModel.creator.display_name,
        modelType: voiceConversionModel.model_type,
      };
    }
  );

  let selectedOption = options.find(
    (option) => option.value === props.maybeSelectedVoiceConversionModel?.token
  );

  if (selectedOption === undefined && options.length > 0) {
    // NB: We shouldn't select the first item in the list since that won't update the currently
    // selected model. If the user were to close the dialogue, they'd think they had picked a voice,
    // when in reality no state would have changed. By forcing the user to choose, the user will set
    // the state appropriately.
    selectedOption = {
      label: "Select voice...",
      value: "*",
      creatorName: undefined,
    };
  }

  let isLoading = false;

  if (props.voiceConversionModels.length === 0) {
    // NB: react-select will cache values, even across different instances (!!!)
    // This can cause confusion when initializing a select instance before the data
    // is loaded, and the select will never update to show the new data.
    // The proper way to change voices after load from a placeholder "Loading..."
    // label is to use controlled props / value as is done here:
    isLoading = true;
    selectedOption = {
      label: "Loading...",
      value: "*",
      creatorName: undefined,
    };
  } else if (options.length === 0) {
    // NB: Perhaps the user has refined their search to be too narrow (langauge + category)
    selectedOption = {
      label: "No results (remove some filters)",
      value: "*",
      creatorName: undefined,
    };
  }

  const formatOptionLabel = (data: unknown): React.ReactNode => {
    const dropdownData = data as DropdownOption;

    let creatorName = <></>;
    if (dropdownData.creatorName !== undefined && isMenuOpen) {
      creatorName = (
        <span className="opacity-50"> - {dropdownData.creatorName}</span>
      );
    }

    let modelType = <></>;
    if (dropdownData.modelType === "so_vits_svc") {
      modelType = <span className="badge-model badge-model-svc ms-2">SVC</span>;
    } else if (dropdownData.modelType === "rvc_v2") {
      modelType = (
        <span className="badge-model badge-model-rvc ms-2">RVCv2</span>
      );
    }

    return (
      <div>
        {dropdownData.label}
        {modelType}
        {creatorName}
      </div>
    );
  };

  let modelCreatorLink = `/profile/${selectedOption?.creatorName}`;
  let tags = ["Speaking", "English", "Character", "Singing", "Spanish"];

  return (
    <>
      <Select
        label="Select Voice (1317 to choose from)"
        icon={faMicrophone}
        value={selectedOption}
        options={options}
        onChange={handleChange}
        onMenuOpen={() => {
          setIsMenuOpen(true);
          Analytics.ttsOpenPrimaryVoiceConversionSelectMenu();
        }}
        onMenuClose={() => {
          setIsMenuOpen(false);
        }}
        autoFocus={false}
        isLoading={isLoading}
        isSearchable={true}
        // NB: The following settings improve upon performance.
        // See: https://github.com/JedWatson/react-select/issues/3128
        filterOption={createFilter({ ignoreAccents: false })}
        components={
          {
            SingleValue: FixedSingleValueSelectOption,
            Option: FastReactSelectOption,
          } as any
        }
        formatOptionLabel={formatOptionLabel}
      />
      <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3 mt-3">
        <div className="d-flex align-items-center gap-2 flex-grow-1">
          <p>
            Model created by{" "}
            <Link to={modelCreatorLink}>{selectedOption?.creatorName}</Link>
          </p>
        </div>

        <div>
          <div className="d-flex gap-2 flex-wrap">
            {tags &&
              tags.map((tag, index) => (
                <div key={index}>
                  <span className="badge badge-tag">{tag}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

export { VcModelListSearch };

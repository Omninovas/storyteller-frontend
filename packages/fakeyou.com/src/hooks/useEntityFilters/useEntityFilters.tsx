// import { useEffect, useState } from "react";
import {
  AudioTypes,
  FilterCollection,
  EngineAssetTypes,
  EngineSceneTypes,
  EntityInputMode,
  MediaCategories,
  WeightsCategories,
  WeightsFilters,
  TestMediaCategories,
} from "components/entities/EntityTypes";
import { BaseOption } from "components/common";
import { enumToKeyArr } from "resources";
import { useLocalize } from "hooks";

export const valueByMode = (value: string) =>
  value === "engine_asset"
    ? enumToKeyArr(EngineAssetTypes).join(",")
    : value === "engine_scene"
      ? enumToKeyArr(EngineSceneTypes).join(",")
      : value;

export default function useEntityFilters() {
  const { t } = useLocalize("EntityGeneral");

  const multiFilterBaseState = enumToKeyArr(EntityInputMode).reduce(
    (obj, modeType, i) => {
      return {
        [modeType]: enumToKeyArr(
          [
            { ...MediaCategories, ...WeightsFilters },
            MediaCategories,
            WeightsFilters,
            WeightsFilters,
          ][i]
        ).map((item, i) => {
          return valueByMode(item);
        }),
        ...obj,
      };
    },
    {}
  );

  const makeFilterOptions = (
    filterEnum: FilterCollection,
    nameSpace?: string
  ): BaseOption[] =>
    enumToKeyArr(filterEnum).map(
      (value: string, i): BaseOption => ({
        value: valueByMode(value),
        label: t(`${nameSpace || ""}.${value}`),
      })
    );

  const categoryOptions = (mode: EntityInputMode): BaseOption[] => {
    switch (mode) {
      // category options
      case EntityInputMode.bookmarks:
        return makeFilterOptions({ ...MediaCategories, ...WeightsCategories });
      case EntityInputMode.weights:
      case EntityInputMode.searchWeights:
        return makeFilterOptions(WeightsCategories);
      case EntityInputMode.media:
      default:
        return makeFilterOptions(MediaCategories, "EntityCategories");
    }
  };

  const getMediaTypesByCategory = (mediaCategory: TestMediaCategories) => {
    console.log("⚙️", mediaCategory);
    return AudioTypes;
    // return enumToKeyArr(
    //   [
    //     {
    //       ...AudioTypes,
    //       ...ImageTypes,
    //       ...VideoTypes,
    //       ...EngineAssetTypes,
    //       ...EngineSceneTypes,
    //     },
    //     AudioTypes,
    //     ImageTypes,
    //     VideoTypes,
    //     EngineAssetTypes,
    //     EngineSceneTypes,
    //   ][mediaCategory]
    // );
  };

  return {
    categoryOptions,
    getMediaTypesByCategory,
    modeOptions: makeFilterOptions(EntityInputMode, "EntityInputMode"),
    multiFilterBaseState,
  };
}

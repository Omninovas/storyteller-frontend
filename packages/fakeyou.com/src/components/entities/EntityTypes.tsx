import { enumToKeyArr } from "resources";
import { UploadMediaResponse } from "@storyteller/components/src/api/media_files/UploadMedia";
import { UploadEngineAssetResponse } from "@storyteller/components/src/api/media_files/UploadEngineAsset";

// 1

// entity type is the broadest category of entities
// 1. Entity type > 2. Media/Weight category > 3. file extensions/weight names

export enum EntityType {
  unknown,
  media,
  weights,
}

// 2

// Media classes are broader categories of media, whereas MediaCategories below is mixed
export enum MediaClasses {
  unknown,
  audio,
  image,
  video,
  dimensional,
}

// MediaCategories is probably better titled MediaCategories
// I have to make that change in a couple places

export enum TestMediaCategories {
  all = "all",
  audio = "audio",
  image = "image",
  video = "video",
  engine_asset = "engine_asset",
  engine_scene = "engine_scene",
}

export enum MediaCategories {
  all,
  audio,
  image,
  video,
  engine_asset,
  engine_scene,
}

export enum WeightsCategories {
  all,
  faceAnimation,
  tts,
  voiceConversion,
}

// 3

// WeightsFilters should be broken into enums described in WeightsCategories below
// as I have with the video/image/audio enums below
// the benefit of this is both granular and broad selection of types

export enum WeightsFilters {
  all,
  hifigan_tt2,
  rvc_v2,
  sd_1,
  "sd_1.5",
  sdxl,
  so_vits_svc,
  tt2,
  loRA,
  vall_e,
}

// media file types

export enum EngineAssetTypes {
  bvh,
  fbx,
  glb,
  gltf,
  obj,
  ron,
  pmd,
  vmd,
  pmx,
}

export enum EngineSceneTypes {
  scene_ron,
  scene_json,
}

export enum AudioTypes {
  mp3,
  wav,
}

export enum ImageTypes {
  jpg,
  png,
}

export enum VideoTypes {
  mp4,
}

// this enum refers to the endpoints for accessing entities

export enum EntityInputMode {
  bookmarks,
  media,
  weights,
  searchWeights,
}

// these prop types allow for strings to be matched against the enums above
// like when setting an allowed types on an input
// that is why they are in lowercase, so there is no complexity between the string values
// what you see is what you get

// Categories

export type MediaFilterProp = keyof typeof MediaCategories;
export type TestMediaFilterProp = keyof typeof TestMediaCategories;
export type WeightCategoriesProp = keyof typeof WeightsCategories;

// Weight types (to be broken down by category)

export type WeightFilterProp = keyof typeof WeightsFilters;

// Media filter types
export type EntityModeProp = keyof typeof EntityInputMode;
export type EngineFilterProp = keyof typeof EngineAssetTypes;
export type AudioFilterProp = keyof typeof AudioTypes;
export type ImageFilterProp = keyof typeof ImageTypes;
export type VideoFilterProp = keyof typeof VideoTypes;

// Endpoint type

export type AcceptTypes = MediaFilterProp | WeightCategoriesProp;
export type TestAcceptTypes = TestMediaFilterProp | WeightCategoriesProp;
export type JobSelection = WeightCategoriesProp | WeightFilterProp;
export type UploaderResponse = UploadEngineAssetResponse | UploadMediaResponse;

export type FilterCollection =
  | typeof EntityInputMode
  | typeof MediaCategories
  | typeof WeightsCategories
  | typeof WeightsFilters;

export const getMediaTypesByCategory = (mediaCategory: MediaCategories) => {
  console.log("💓", mediaCategory);
  return enumToKeyArr(
    [
      {
        ...AudioTypes,
        ...ImageTypes,
        ...VideoTypes,
        ...EngineAssetTypes,
        ...EngineSceneTypes,
      },
      AudioTypes,
      ImageTypes,
      VideoTypes,
      EngineAssetTypes,
      EngineSceneTypes,
    ][mediaCategory]
  );
};

export const isSelectedType = (
  mediaCategory: MediaCategories,
  fileExtension: string
) => getMediaTypesByCategory(mediaCategory).includes(fileExtension);

export const mediaCategoryfromString = (categoryStr: string) => {
  // console.log(
  //   "🔥",
  //   categoryStr === TestMediaCategories.audio,
  //   Object.keys(TestMediaCategories).indexOf(categoryStr)
  // );
  const categoryIndex = enumToKeyArr(MediaCategories).indexOf(categoryStr);
  const isEngineAsset =
    categoryStr === enumToKeyArr(EngineAssetTypes).join(",");
  const isEngineScene =
    categoryStr === enumToKeyArr(EngineSceneTypes).join(",");

  const mediaCategory =
    categoryIndex > -1
      ? categoryIndex
      : isEngineAsset
        ? MediaCategories.engine_asset
        : isEngineScene
          ? MediaCategories.engine_scene
          : -1;

  return mediaCategory;
};

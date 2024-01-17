import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import WeightsCards from "components/common/Card/WeightsCards";
import { TempSelect } from "components/common";
import {
  faArrowDownWideShort,
  faFilter,
} from "@fortawesome/pro-solid-svg-icons";
import AudioPlayerProvider from "components/common/AudioPlayer/AudioPlayerContext";
import SkeletonCard from "components/common/Card/SkeletonCard";
import { ListWeights } from "@storyteller/components/src/api/weights/ListWeights";
import { Weight } from "@storyteller/components/src/api/weights/GetWeight";
import { useBookmarks, useLazyLists, useRatings } from "hooks";
import prepFilter from "resources/prepFilter";
import { Masonry, useInfiniteLoader } from "masonic";
import ImageCard from "components/common/Card/ImageCard";

export default function WeightsTab() {
  const { search } = useLocation();
  const urlQueries = new URLSearchParams(search);
  const bookmarks = useBookmarks();
  const ratings = useRatings();
  const [weightType, weightTypeSet] = useState(
    urlQueries.get("maybe_scoped_weight_type") || "all"
  );
  const [weightCategory, weightCategorySet] = useState(
    urlQueries.get("maybe_scoped_weight_category") || "all"
  );
  const [showMasonryGrid, setShowMasonryGrid] = useState(true);
  const [list, listSet] = useState<Weight[]>([]);
  const weights = useLazyLists({
    addQueries: {
      page_size: 24,
      ...prepFilter(weightType, "weight_type"),
    },
    addSetters: { weightCategorySet, weightTypeSet },
    debug: "explore weights tab",
    fetcher: ListWeights,
    list,
    listSet,
    onInputChange: () => setShowMasonryGrid(false),
    // onSuccess: res => {
    //   bookmarks.gather({ res, expand: true, key: "weight_token" });
    //   ratings.gather({ res, expand: true, key: "weight_token" });
    //   setShowMasonryGrid(true);
    // },
    requestList: true,
  });

  const weightTypeOpts = [
    // these probably need beter labels
    { value: "all", label: "All weight types" },
    { value: "hifigan_tt2", label: "hifigan_tt2" },
    { value: "sd_1.5", label: "sd_1.5" },
    { value: "sdxl", label: "sdxl" },
    { value: "so_vits_svc", label: "so_vits_svc" },
    { value: "tt2", label: "tt2" },
    { value: "loRA", label: "loRA" },
    { value: "vall_e", label: "vall_e" },
  ];

  const weightCategoryOpts = [
    { value: "all", label: "All weight categories" },
    { value: "image_generation", label: "Image generation" },
    { value: "text_to_speech", label: "Text to speech" },
    { value: "vocoder", label: "Vocoder" },
    { value: "voice_conversion", label: "Voice conversion" },
  ];

  const sortOptions = [
    { value: false, label: "Newest" },
    { value: true, label: "Oldest" },
  ];

  const maybeLoadMore = useInfiniteLoader(
    (startIndex, stopIndex, currentItems) => {
      if (
        startIndex <= currentItems.length &&
        !weights.isLoading &&
        weights.next
      ) {
        weights.getMore();
      }
    },
    {
      isItemLoaded: (index, items) => !weights.next || index < items.length,
    }
  );

  return (
    <>
      <div className="d-flex flex-wrap gap-3 mb-3">
        <div className="d-flex flex-grow-1 flex-wrap gap-2">
          <TempSelect
            {...{
              icon: faArrowDownWideShort,
              options: sortOptions,
              name: "sort",
              onChange: weights.onChange,
              value: weights.sort,
            }}
          />
          <TempSelect
            {...{
              icon: faFilter,
              options: weightCategoryOpts,
              name: "weightCategory",
              onChange: weights.onChange,
              value: weightCategory,
            }}
          />
          <TempSelect
            {...{
              icon: faFilter,
              options: weightTypeOpts,
              name: "weightType",
              onChange: weights.onChange,
              value: weightType,
            }}
          />
          {/* {selectedFilter === "tts" && (
            <TempSelect
              options={modelTtsOptions}
              defaultValue={modelTtsOptions[0]}
              isSearchable={false}
            />
          )}
          {selectedFilter === "sd" && (
            <Select
              options={modelSdOptions}
              defaultValue={modelSdOptions[0]}
              isSearchable={false}
            />
          )}
          {selectedFilter === "vc" && (
            <Select
              options={modelVcOptions}
              defaultValue={modelVcOptions[0]}
              isSearchable={false}
            />
          )} */}
        </div>
      </div>
      <AudioPlayerProvider>
        {weights.isLoading && !weights.list.length ? (
          <div className="row gx-3 gy-3">
            {Array.from({ length: 12 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : (
          <>
            {showMasonryGrid && weights.list.length > 0 && (
              <Masonry
                items={weights.list}
                render={({ data }) => (
                  <WeightsCards
                    {...{
                      type: (data as { weight_category: string })
                        .weight_category,
                      props: {
                        bookmarks,
                        data,
                        ratings,
                        showCreator: true,
                        type: "weights",
                      },
                    }}
                  />
                )}
                columnGutter={16}
                columnCount={3}
                onRender={maybeLoadMore}
              />
            )}
          </>
        )}
      </AudioPlayerProvider>
    </>
  );
}

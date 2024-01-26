import React, { useState, useEffect, memo } from "react";
import { Masonry, useInfiniteLoader } from "masonic";

import prepFilter from "resources/prepFilter";
import MediaCards from "../Card/MediaCards";
import { MediaFile } from "@storyteller/components/src/api/media_files/GetMediaFile";
import { ListMediaFiles } from "@storyteller/components/src/api/media_files/ListMediaFiles";

import { useLazyListsV2 } from "hooks";
import Spinner from "../Spinner";

interface SelectMediaListProps {
  mediaType: string;
  listKey: string;
  onResultSelect?: (selectedValue: string) => void;
}


const SelectMediaList = memo( function SelectMediaList({
  mediaType,
  listKey,
  onResultSelect,
}: SelectMediaListProps) {
  const [items, setItems] = useState<MediaFile[]>([]);
  const handleSetItems = (newItems: MediaFile[]) =>{
    setItems([...items, ...newItems])
  };
  const lazyList = useLazyListsV2({
    queryParams: new URLSearchParams({
      "page_size": "9",
      ...prepFilter(mediaType, "filter_media_type"),
    }),
    debug: "Media List",
    fetcher: ListMediaFiles,
    fetcherCallback: handleSetItems,
    disableUrlQueries: true,
  });

  if (items.length === 0){
    lazyList.fetch();
  }
  
  const fetchMoreItems = async (): Promise<void> => {
    lazyList.fetch();
  }

  const maybeLoadMore = useInfiniteLoader(fetchMoreItems, {
    isItemLoaded: (index, items) => !!items[index],
  });

  if (!items || items.length === 0){
    return(
      <div className="searcher-container in-modal" id={listKey}>
        <div className="d-flex align-items-center justify-content-center">
          <Spinner />
        </div>
      </div>
    );
  }else{
    return (
      <div className="searcher-container in-modal" id={listKey}>
          <Masonry
            items={items}
            columnWidth={300}
            columnGutter={18}
            maxColumnCount={3}
            onRender={maybeLoadMore}
            render={(item)=>{
              const props = {
                data: item,
                showCreator: true,
                type: "media",
                inSelectModal : true,
              };
              return(
                <MediaCards {...{ type: mediaType, props }} />
              );
            }}
          />
      </div>
    );
  }
});

export default SelectMediaList

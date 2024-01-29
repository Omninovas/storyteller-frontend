import React, { useState, memo } from "react";
import { Masonry, useInfiniteLoader } from "masonic";

import prepFilter from "resources/prepFilter";
import { MediaCardV2 } from "../CardV2";
// import { MediaFile } from "@storyteller/components/src/api/media_files/GetMediaFile";
import { ListMediaFiles } from "@storyteller/components/src/api/media_files/ListMediaFiles";
import { FetchStatus } from "@storyteller/components/src/api/_common/SharedFetchTypes";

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
  
  //cerate the LazyList
  const lazyList = useLazyListsV2({
    queries: {
      page_size:9,
      ...prepFilter(mediaType, "filter_media_type"),
    },
    debug: "Media List",
    fetcher: ListMediaFiles,
    disableUrlQueries: true,
  });

  const endOfList = lazyList.listState.endOfList;
  const fetch = lazyList.fetch;
  const LazyList = lazyList.listState.list;
  const status = lazyList.listState.status;


  const fetchMoreItems = ()=>{
    console.log(`list currently have ${LazyList.length} items`);
    if (!endOfList && status === FetchStatus.ready){
      fetch();
    }else{
      console.log("NOT FETCHTING");
    }
  }

  if (LazyList && LazyList.length === 0){
    console.log("FIRST FETCH");
    fetchMoreItems();
  }

  const maybeLoadMore = useInfiniteLoader(fetchMoreItems, {});

  if (!LazyList || LazyList.length === 0){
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
            items={LazyList}
            columnWidth={300}
            columnGutter={18}
            maxColumnCount={3}
            onRender={maybeLoadMore}
            render={(item)=>{
              const props = {
                data: item.data,
                showCreator: true,
                type: "media",
                inSelectModal : true,
                onResultSelect
              };
              return(
                <MediaCardV2 {...{ type: mediaType, props }} />
              );
            }}
          />
          {!endOfList && <div className="d-flex align-items-center justify-content-center">
            <Spinner />
          </div>}
          {endOfList && <p className="text-center mt-4 opacity-75">No more results.</p>}
      </div>
    );
  }
});

export default SelectMediaList

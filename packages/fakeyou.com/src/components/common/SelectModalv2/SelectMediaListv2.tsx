import React, { useState, memo } from "react";
import { Masonry, useInfiniteLoader } from "masonic";

import prepFilter from "resources/prepFilter";
import { MediaCardV2 } from "../CardV2";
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
  const [itemCount, setItemCount] =useState<number>(-1);
  const [endOfList, setEndOfList] = useState<boolean>(false);
  const handleSetItems = (newItems: MediaFile[]) =>{
    if (newItems.length !== 0) {
      setItems([...items, ...newItems])
    }else{
      setEndOfList(true);
    }
  };
  const lazyList = useLazyListsV2({
    queries: {
      page_size:9,
      ...prepFilter(mediaType, "filter_media_type"),
    },
    debug: "Media List",
    fetcher: ListMediaFiles,
    fetcherCallback: handleSetItems,
    disableUrlQueries: true,
  });

  if (items.length > itemCount && lazyList.status === 1){
    console.log("FIRST FETCH");
    setItemCount(items.length);
    lazyList.fetch();
  }
  if (items.length > itemCount && lazyList.status !=1){
    lazyList.canGetMore();
  }
  
  const fetchMoreItems = async ()=> {
    if (items.length > itemCount && lazyList.status !=1){
      lazyList.canGetMore();
    }else if (!endOfList){
      console.log("FETCH MOOOORE");
      lazyList.fetch();
    }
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

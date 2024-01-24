import React, { useState } from "react";
import { Masonry, useInfiniteLoader } from "masonic";

import prepFilter from "resources/prepFilter";
import MediaCards from "../Card/MediaCards";
import { MediaFile } from "@storyteller/components/src/api/media_files/GetMediaFile";
import { ListMediaFiles } from "@storyteller/components/src/api/media_files/ListMediaFiles";
import { useLazyLists } from "hooks";

interface SelectMediaListProps {
  mediaType: string;
  listKey: string;
  onResultSelect?: () => void;
}

export default function SelectMediaList({
  mediaType,
  listKey,
  onResultSelect,
}: SelectMediaListProps) {
  const fakeProps = {
    data : {token : "lalala"},
    showCreator: true,
    type: "media",
    inSelectModal : false,
  };
  const [list, setList] = useState<MediaFile[]>([]);
  
  const media = useLazyLists({
    addQueries: {
      page_size: 9,
      ...prepFilter(mediaType, "filter_media_type"),
    },
    debug: "Media List",
    fetcher: ListMediaFiles,
    list,
    listSet:setList,
    requestList: true,
    disableUrlQueries: true,
  });

  const fetchMoreItems = async (
    startIndex: number,
    stopIndex:number,
    currentItems: Object
  ): Promise<void> => {
    // const nextItems = await fetch();
    // setItems((current) => [...current, ...nextItems]);
  }

  const maybeLoadMore = useInfiniteLoader(fetchMoreItems, {
    isItemLoaded: (index, items) => !!items[index],
  });


  return (
    <div className="searcher-container in-modal" id={listKey}>
        <Masonry
          items={media.list}
          columnWidth={300}
          columnGutter={18}
          maxColumnCount={3}
          onRender={maybeLoadMore}
          render={(props)=>{
            console.log(props);
            return(
              <MediaCards {...{ type:mediaType, props:fakeProps }} />
            );
          }}
        />
    </div>
  );
}

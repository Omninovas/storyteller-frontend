import { useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { FetchStatus } from "@storyteller/components/src/api/_common/SharedFetchTypes";

interface Props {
  queries?: any;
  debug?: string;
  fetcher: any;
  disableUrlQueries?: boolean;
}

export default function useLazyLists({
  queries,
  debug = "",
  fetcher, //the fetch function
  disableUrlQueries = false,
}: Props): any {

  //init fetch status
  const [listState, setListState] = useState<{
    list:any[];
    status: number;
    nextPage: string;
    searchString: string;
    endOfList:boolean;
  }>({
    list: [],
    status: FetchStatus.ready,
    nextPage: "",
    searchString: "",
    endOfList: false
  });

  //extact and combine necessary query params
  const { pathname, search: locSearch } = useLocation();
  const history = useHistory();
  const urlQueries = new URLSearchParams(locSearch);


  const fetch = () => {
    const combinedQueries = {
      ...queries, // eventually we should provide a way to type this ... or not. It works
      ...( (listState.nextPage!=="" && listState.nextPage !== null)
        ? {cursor: listState.nextPage}
        : {}
      ),
      ...( (urlQueries.get("sort_ascending")==="true")
        ? {sort_ascending: true}
        :{}
      ),
    };

    const search = new URLSearchParams(combinedQueries).toString();
    !disableUrlQueries && history.replace({ pathname, search });

    if (listState.status === FetchStatus.ready) {
      //process lock down
      setListState((curr)=>({
        ...curr,
        status: FetchStatus.in_progress,
        searchString: search,
      }));
      
      fetcher("", {}, combinedQueries).then((res: any) => {
        if(res.success){
          if (debug)
            console.log(`🐞 useLazyLists success debug at: ${debug}`, res);

            if (res.results && res.results.length>0){
              setListState((curr)=>({
                ...curr,
                status: FetchStatus.ready,
                nextPage: res.pagination.maybe_next,
                list: [...curr.list, ...res.results]
              }));
            }else{
              setListState((curr)=>({
                ...curr,
                endOfList: true
              }));
            }
        }else{
          setListState((curr)=>({
            ...curr,
            status: FetchStatus.error
          }));
        }
      }).catch((reason:any)=>{
        setListState((curr)=>({
          ...curr,
          status: FetchStatus.error
        }));
      });//END FETCHER FUCNTION
    }else{
      // FETCH FUNCTION WONT RUN
      // duplicated call, no nothing
    }//END FETCH BLOCK
  };//END FETCH Object

  return {
    fetch,
    listState,
  };
}

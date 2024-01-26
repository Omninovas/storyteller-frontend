import { useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { FetchStatus } from "@storyteller/components/src/api/_common/SharedFetchTypes";

interface Props {
  queries?: any;
  debug?: string;
  fetcher: any;
  fetcherCallback: Function;
  disableUrlQueries?: boolean;
}

export default function useLazyLists({
  queries,
  debug = "",
  fetcher,
  fetcherCallback,
  disableUrlQueries = false,
}: Props): any {

  //init fetch status
  const [fetchState, setFetchState] = useState({
    status: FetchStatus.ready,
    nextPage: "",
    searchString: "",
  });
  const canGetMore = ()=>{
    setFetchState((curr)=>({...curr, status:FetchStatus.ready}));
  }

  //extact and combine necessary query params
  const { pathname, search: locSearch } = useLocation();
  const history = useHistory();
  const urlQueries = new URLSearchParams(locSearch);
  const combinedQueries = {
    ...queries, // eventually we should provide a way to type this ... or not. It works
    ...( (fetchState.nextPage!=="")
      ? {cursor: fetchState.nextPage}
      : {}
    ),
    ...( (urlQueries.get("sort_ascending")==="true")
      ? {sort_ascending: true}
      :{}
    ),
  };


  function fetch() {
    const search = new URLSearchParams(combinedQueries).toString();
    !disableUrlQueries && history.replace({ pathname, search });

    console.log(combinedQueries)
    if (fetchState.status === FetchStatus.ready) {
      //process lock down
      setFetchState((curr)=>({
        ...curr,
        status: FetchStatus.in_progress,
        searchString: search,
      }));
      
      fetcher("", {}, combinedQueries).then((res: any) => {
        if (debug)
          console.log(`🐞 useLazyLists success debug at: ${debug}`, res);

        setFetchState((currState)=>({
          ...currState,
          status: FetchStatus.paused,
          nextPage: res.pagination.maybe_next,
        }));
        fetcherCallback(res.results);

      });//END FETCHER FUCNTION
    }else{
      if (search !== fetchState.searchString){
        if (debug) console.log("SAME FETCH, BLOCKED and DROPPED")
        if (debug) console.log(`search: ${fetchState.searchString}`)
      }
    }//END FETCH BLOCK
  };//END FETCH Object

  return {
    fetch,
    status: fetchState.status,
    canGetMore
  };
}

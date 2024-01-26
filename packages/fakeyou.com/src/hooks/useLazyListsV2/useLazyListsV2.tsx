import { useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { FetchStatus } from "@storyteller/components/src/api/_common/SharedFetchTypes";

interface Props {
  queryParams?: URLSearchParams;
  debug?: string;
  fetcher: any;
  fetcherCallback: Function;
  disableUrlQueries?: boolean;
}

export default function useLazyLists({
  queryParams = new URLSearchParams(),
  debug = "",
  fetcher,
  fetcherCallback,
  disableUrlQueries = false,
}: Props): any {

  //init fetch status
  const [status, statusSet] = useState( FetchStatus.ready );
  //init next Page
  const [nextPage, setNextPage] = useState ("");


  //extact and combine necessary query params
  const { pathname, search: locSearch } = useLocation();
  const history = useHistory();
  const urlQueryParams = new URLSearchParams(locSearch);
  queryParams.set("sort_ascending", urlQueryParams.get("sort_ascending") || "");
  queryParams.set("cursor", nextPage);


  const fetch = () => {
    if (status === FetchStatus.ready) {
      //process lock down
      statusSet(FetchStatus.in_progress);

      const search = new URLSearchParams(queryParams).toString();
      !disableUrlQueries && history.replace({ pathname, search });
      console.log("FETCH CALLED");
      fetcher("", {}, queryParams).then((res: any) => {
        if (debug)
          console.log(`🐞 useLazyLists success debug at: ${debug}`, res);
        statusSet(FetchStatus.success); // process release
        // onSuccess(res);
        if (res.results) {
          fetcherCallback(res.results);
          setNextPage(res.pagination.maybe_next || "");
        }
      });//END FETCHER FUCNTION
    }//END FETCH BLOCK
  };//END FETCH Object

  return {
    fetch,
  };
}

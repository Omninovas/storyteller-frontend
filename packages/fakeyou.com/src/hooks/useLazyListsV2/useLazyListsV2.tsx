import { useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { FetchStatus } from "@storyteller/components/src/api/_common/SharedFetchTypes";

interface Props {
  queryParams?: URLSearchParams;
  debug?: string;
  fetcher: any;
  disableUrlQueries?: boolean;
}

export default function useLazyLists({
  queryParams = new URLSearchParams(),
  debug = "",
  fetcher,
  disableUrlQueries = false,
}: Props): any {

  //extact and combine necessary query params
  const { pathname, search: locSearch } = useLocation();
  const history = useHistory();
  const urlQueryParams = new URLSearchParams(locSearch);
  queryParams.set("sort_ascending", urlQueryParams.get("sort_ascending") || "");

  //init fetch status
  const [status, statusSet] = useState( FetchStatus.ready );

  const fetch = async ()=>{
    if (status === FetchStatus.ready) {
      //lock down
      statusSet(FetchStatus.in_progress);

      const search = new URLSearchParams(queryParams).toString();
      !disableUrlQueries && history.replace({ pathname, search });

      fetcher("", {}, queryParams).then((res: any) => {
        if (debug)
          console.log(`🐞 useLazyLists success debug at: ${debug}`, res);
        statusSet(FetchStatus.success);
        // onSuccess(res);
        if (res.results && res.pagination) {
          return res;
          // listSet((prevObj: any) => {
          //   let keyExists = listKeys.find(
          //     key => key.split("#")[1] === res.pagination.maybe_next
          //   );
          //   if (!next && !totalKeys) {
          //     return { [0 + "#initial"]: res.results }; // save as object so we can track what has been loaded
          //   } else if (!keyExists) {
          //     return {
          //       ...prevObj,
          //       [`${totalKeys}#${next}`]: res.results,
          //     };
          //   } else {
          //     // Key exists, just update the existing data
          //     const updatedObj = { ...prevObj };
          //     updatedObj[keyExists] = res.results;
          //     return updatedObj;
          //   }
          // });
          // nextSet(res.pagination.maybe_next || "");
          // previousSet(res.pagination.maybe_next);
        }
      });//END FETCH
    }
  };

  return {
    fetch
  };
}

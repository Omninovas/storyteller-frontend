import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faTimes } from "@fortawesome/pro-solid-svg-icons";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Container, Panel } from "components/common";
import PageHeader from "components/layout/PageHeader";
import {
  BetaKey,
  ListBetaKeys,
  ListBetaKeysResponse,
} from "@storyteller/components/src/api/beta_key/ListBetaKeys";
import "./BetaKey.scss";
import { Gravatar } from "@storyteller/components/src/elements/Gravatar";
import { useSession } from "hooks";

interface CustomColumnMeta {
  className?: string;
  headerClassName?: string;
}

export default function BetaKeysListPage() {
  const [data, setData] = useState<BetaKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const { user } = useSession();

  useEffect(() => {
    const fetchCurrentUser = async () => {
      setCurrentUser(user?.username ?? null);
    };

    fetchCurrentUser();
  }, [user]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response: ListBetaKeysResponse = await ListBetaKeys("", {});
        if (response.success) {
          setData(response.beta_keys);
        } else {
          console.error("Error fetching data: API call unsuccessful");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const columnHelper = createColumnHelper<BetaKey>();

  const columns = [
    columnHelper.accessor("maybe_redeemed_at", {
      header: "Redeemed?",
      cell: info => {
        const value = info.getValue();
        return value ? (
          <FontAwesomeIcon icon={faCheck} className="fs-5 text-success" />
        ) : (
          <FontAwesomeIcon icon={faTimes} className="fs-5 text-danger" />
        );
      },
      meta: {
        className: "status-cell",
        headerClassName: "status-header",
      } as CustomColumnMeta,
    }),
    columnHelper.accessor("key_value", {
      header: "Key",
      cell: info => {
        const key = info.getValue();
        const referrer = info.row.original.maybe_referrer?.username;
        const creator = info.row.original.creator.username;

        if (
          currentUser &&
          (currentUser === referrer || currentUser === creator)
        ) {
          return key;
        } else {
          return "********";
        }
      },
    }),
    columnHelper.accessor("maybe_referrer.username", {
      header: "Referrer",
      cell: info => {
        const username = info.getValue();
        const userData = info.row.original.maybe_referrer;
        const userEmailHash = userData?.gravatar_hash || "";

        return username ? (
          <div className="d-flex gap-1 align-items-center">
            <Gravatar
              size={18}
              username={username}
              email_hash={userEmailHash}
              avatarIndex={userData?.default_avatar.image_index}
              backgroundIndex={userData?.default_avatar.color_index}
            />
            <Link to={`/profile/${username}`}>{username}</Link>
          </div>
        ) : (
          "None"
        );
      },
    }),
    columnHelper.accessor("maybe_redeemer.username", {
      header: "Redeemed by",
      cell: info => {
        const username = info.getValue();
        const userData = info.row.original.maybe_redeemer;
        const userEmailHash = userData?.gravatar_hash || "";
        return username ? (
          <div className="d-flex gap-1 align-items-center">
            <Gravatar
              size={18}
              username={username}
              email_hash={userEmailHash}
              avatarIndex={userData?.default_avatar.image_index}
              backgroundIndex={userData?.default_avatar.color_index}
            />
            <Link to={`/profile/${username}`}>{username}</Link>
          </div>
        ) : (
          ""
        );
      },
    }),
    columnHelper.accessor("created_at", {
      header: "Created Date",
      cell: info => new Date(info.getValue()).toLocaleDateString(),
    }),
    columnHelper.accessor("maybe_redeemed_at", {
      header: "Redemption Date",
      cell: info => {
        const value = info.getValue();
        return value ? new Date(value).toLocaleDateString() : "";
      },
    }),
    columnHelper.accessor("creator.username", {
      header: "Key Creator",
      cell: info => {
        const username = info.getValue();
        const userData = info.row.original.creator;
        const userEmailHash = userData?.gravatar_hash || "";
        return (
          <div className="d-flex gap-1 align-items-center">
            <Gravatar
              size={18}
              username={username}
              email_hash={userEmailHash}
              avatarIndex={userData?.default_avatar.image_index}
              backgroundIndex={userData?.default_avatar.color_index}
            />
            <Link to={`/profile/${username}`}>{username}</Link>
          </div>
        );
      },
    }),
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <Container type="panel-full">
        <PageHeader title="List of Beta Keys" />
        <Panel padding={true}>
          <div>
            {loading ? (
              <div>Loading...</div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table w-100">
                    <thead>
                      {table
                        .getHeaderGroups()
                        .map((headerGroup, headerGroupIndex) => (
                          <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header, headerIndex) => (
                              <th
                                key={`${headerGroup.id}_${header.id}_${headerGroupIndex}_${headerIndex}`}
                                scope="row"
                              >
                                {header.isPlaceholder
                                  ? null
                                  : flexRender(
                                      header.column.columnDef.header,
                                      header.getContext()
                                    )}
                              </th>
                            ))}
                          </tr>
                        ))}
                    </thead>
                    <tbody>
                      {table.getRowModel().rows.map((row, rowIndex) => (
                        <tr key={row.id}>
                          {row.getVisibleCells().map((cell, cellIndex) => (
                            <td
                              key={`${row.id}_${cell.id}_${rowIndex}_${cellIndex}`}
                              className={
                                (cell.column.columnDef.meta as CustomColumnMeta)
                                  ?.className
                              }
                            >
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext()
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {data.length === 0 && (
                  <div className="mt-5">No data available</div>
                )}
              </>
            )}
          </div>
        </Panel>
      </Container>
    </>
  );
}

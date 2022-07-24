import React, { useState, useEffect } from "react";
import { ApiConfig } from "@storyteller/components";
import { Link } from "react-router-dom";
import { formatDistance } from "date-fns";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

interface TtsModelListResponsePayload {
  success: boolean;
  models: Array<TtsModel>;
}

interface TtsModel {
  model_token: string;
  tts_model_type: string;
  title: string;
  updatable_slug: string;
  // TODO: No need for "creator_*" fields. Remove them from backend.
  is_mod_disabled: boolean;
  created_at: string;
  updated_at: string;
}

interface Props {
  username: string;
}

function ProfileTtsModelListFc(props: Props) {
  const [ttsModels, setTtsModels] = useState<Array<TtsModel>>([]);

  useEffect(() => {
    const api = new ApiConfig();
    const endpointUrl = api.listTtsModelsForUser(props.username);

    fetch(endpointUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      credentials: "include",
    })
      .then((res) => res.json())
      .then((res) => {
        const modelsResponse: TtsModelListResponsePayload = res;
        if (!modelsResponse.success) {
          return;
        }

        setTtsModels(modelsResponse.models);
      })
      .catch((e) => { });
  }, [props.username]);
  // NB: Empty array dependency sets to run ONLY on mount

  const now = new Date();

  let rows: Array<JSX.Element> = [];

  const pages = Math.ceil(ttsModels.length / 10)
  let currentPage = 1
  let startingPoint = 0
  let previousCursor = false
  let nextCursor = true
  let prevDisabled = !previousCursor && rows.length !== 0;
  let nextDisabled = !nextCursor && rows.length !== 0;

  ttsModels.slice(startingPoint, 10).forEach((model) => {
    rows = []
    startingPoint = (startingPoint + 10) - 1

    const modelTitle =
      model.title.length < 5 ? `Model: ${model.title}` : model.title;

    const modelLink = `/tts/${model.model_token}`;

    const createTime = new Date(model.created_at);
    const relativeCreateTime = formatDistance(createTime, now, {
      addSuffix: true,
    });

    rows.push(
      <tr key={model.model_token}>
        <th>
          <Link to={modelLink}>{modelTitle}</Link>
        </th>
        <td>{relativeCreateTime}</td>
      </tr>
    );
  });

  const getPage = (direction: string) => {
    if (currentPage < 1) {
      currentPage = 1
      previousCursor = false
    } else previousCursor = true

    if (currentPage > pages) {
      currentPage = pages
      nextCursor = false
    } else nextCursor = true

    if (direction === 'back') prevPage()

    if (direction === 'next') nextPage()
  }

  const prevPage = () => {
    if (currentPage > 1) {
      currentPage--
    }
  }

  const nextPage = () => {
    if (currentPage < pages) {
      currentPage++
    }
  }

  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th>
              <abbr title="Model Name">Model Name</abbr>
            </th>
            <th>
              <abbr title="Creation Date">Creation Time</abbr>
            </th>
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
      <div className="d-flex justify-content-center gap-3">
        <button
          className="btn btn-secondary"
          onClick={() => getPage('back')}
          disabled={prevDisabled}
        >
          <FontAwesomeIcon icon={faArrowLeft} className="me-2" /> Get newer
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => getPage('next')}
          disabled={nextDisabled}
        >
          Get older <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
        </button>
      </div>
    </div >
  );
}

export { ProfileTtsModelListFc };

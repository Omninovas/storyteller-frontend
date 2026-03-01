import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faSparkles,
  faVolumeLow,
  faVolumeXmark,
} from "@fortawesome/pro-solid-svg-icons";

import "./SeedanceBanner.scss";

const THUMBNAIL =
  "https://i.vimeocdn.com/video/2127993182-ed49a2e4eb3f16aa248031f15f5abd1d5c7b05009a7701570994240c8dd3c3c8-d_1280?region=us";
const VIMEO_ORIGIN = "https://player.vimeo.com";

function sendVimeoCommand(
  iframe: HTMLIFrameElement,
  method: string,
  value?: unknown
) {
  iframe.contentWindow?.postMessage(
    JSON.stringify({ method, value }),
    VIMEO_ORIGIN
  );
}

export default function SeedanceBanner() {
  const [loaded, setLoaded] = useState(false);
  const [muted, setMuted] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== VIMEO_ORIGIN || !iframeRef.current) return;
      try {
        const data = JSON.parse(e.data as string);
        if (data.event === "ready") {
          sendVimeoCommand(iframeRef.current, "setVolume", 0);
        }
      } catch {}
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  function toggleMute() {
    if (!iframeRef.current) return;
    const newMuted = !muted;
    sendVimeoCommand(iframeRef.current, "setVolume", newMuted ? 0 : 0.15);
    setMuted(newMuted);
  }

  return (
    <div className="seedance-banner-container mb-4">
      <div className="seedance-blob" />

      <div className="seedance-inner">
        {/* 16:9 Video Box on the left (or top on mobile) */}
        <div className="seedance-video-wrapper">
          {!loaded && (
            <div className="seedance-video-loading">
              <img
                src={THUMBNAIL}
                className="seedance-video-thumbnail"
                alt=""
              />
              <div className="seedance-spinner" />
            </div>
          )}
          <iframe
            ref={iframeRef}
            className="seedance-video"
            src="https://player.vimeo.com/video/1169289718?autoplay=1&loop=1&background=1&muted=1"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Seedance 2.0 Preview"
            style={{
              border: 0,
              opacity: loaded ? 1 : 0,
              transition: "opacity 0.4s ease",
            }}
            onLoad={() => setLoaded(true)}
          />
          {loaded && (
            <button
              className={`seedance-mute-btn${
                muted ? "" : " seedance-mute-btn--active"
              }`}
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
            >
              <FontAwesomeIcon icon={muted ? faVolumeXmark : faVolumeLow} />
            </button>
          )}
        </div>

        <div className="seedance-content">
          <div className="seedance-label">
            <span className="seedance-label-badge">NEW</span>
            <FontAwesomeIcon icon={faSparkles} />
            <span>From the FakeYou team</span>
          </div>

          <h2 className="seedance-title">Seedance 2.0 - Now in ArtCraft</h2>

          <p className="seedance-desc">
            The most cinematic AI video model yet. Generate breathtaking motion,
            fluid characters, and Hollywood-level scenes - right inside
            ArtCraft.
          </p>

          <a
            href="https://getartcraft.com/?utm_source=fakeyou.com&utm_campaign=seedance2"
            className="seedance-btn"
          >
            Try ArtCraft Now
            <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </div>
    </div>
  );
}

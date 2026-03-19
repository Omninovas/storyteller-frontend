import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoins,
  faDownload,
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
            src="https://player.vimeo.com/video/1170882965?autoplay=1&loop=1&background=1&muted=1"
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
            <span>ArtCraft · by the FakeYou Team</span>
          </div>

          <h2 className="seedance-title">
            <span className="seedance-title-highlight">Seedance 2.0</span> — you
            can make movies just like this!
          </h2>

          <p className="seedance-desc">
            Seedance 2.0 model is live on ArtCraft before anywhere else. Create
            cinematic AI video with fluid motion and Hollywood-level scenes.
          </p>

          <div className="seedance-btns">
            <a
              href="https://getartcraft.com/?utm_source=fakeyou.com&utm_campaign=seedance2"
              className="seedance-btn"
            >
              <FontAwesomeIcon icon={faDownload} />
              Download ArtCraft
            </a>
            <a
              href="https://getartcraft.com/pricing?utm_source=fakeyou.com&utm_campaign=seedance2&ref=sd2fakeyou"
              className="seedance-btn seedance-btn--secondary"
            >
              <FontAwesomeIcon icon={faCoins} />
              Buy Seedance Credits
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

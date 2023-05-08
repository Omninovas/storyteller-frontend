import React, { useState, useRef } from "react";
import ReactPlayer from "react-player";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause } from "@fortawesome/pro-solid-svg-icons";
import { Range } from "react-range";

interface MusicPlayerProps {
  url: string;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
}

function MusicPlayer({ isPlaying, onPlay, onPause, url }: MusicPlayerProps) {
  const [playedSeconds, setPlayedSeconds] = useState<number>(0);
  const [mediaDuration, setMediaDuration] = useState<number>(0);

  const handleSeek = (seconds: number) => {
    setPlayedSeconds(seconds);
  };

  const handleProgress = (state: any) => {
    if (!isPlaying) return;
    setPlayedSeconds(state.playedSeconds);
  };

  const handleDuration = (duration: number) => {
    setMediaDuration(duration);
  };

  // create a reference to the Range component
  const rangeRef = useRef<any>(null);

  return (
    <div className="music-player-container">
      <div className="container">
        <ReactPlayer
          url={url}
          width="100%"
          height="100%"
          playing={isPlaying}
          onPlay={onPlay}
          onPause={onPause}
          onSeek={handleSeek}
          onProgress={handleProgress}
          onDuration={handleDuration}
          progressInterval={100}
        />
        <div className="d-flex align-items-center gap-2">
          <button
            onClick={isPlaying ? onPause : onPlay}
            className="btn btn-primary btn-square"
          >
            {isPlaying ? (
              <FontAwesomeIcon icon={faPause} />
            ) : (
              <FontAwesomeIcon icon={faPlay} />
            )}
          </button>

          <div className="music-player-time">
            {formatTime(playedSeconds)} / {formatTime(mediaDuration)}
          </div>

          <div className="w-100">
            {mediaDuration > 0 && (
              <Range
                ref={rangeRef}
                step={0.01}
                min={0}
                max={mediaDuration}
                values={[playedSeconds]}
                onChange={(values) => setPlayedSeconds(values[0])}
                renderTrack={({ props, children }) => (
                  <div
                    {...props}
                    style={{ ...props.style, height: "5px", width: "100%" }}
                  >
                    <div
                      className="range-progress"
                      style={{
                        width: `${(playedSeconds / mediaDuration) * 100}%`,
                        height: "100%",
                        backgroundColor: "#007bff",
                        borderRadius: "4px",
                        position: "absolute",
                        top: 0,
                        left: 0,
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: `${(playedSeconds / mediaDuration) * 100}%`,
                        height: "100%",
                        width: `calc(${
                          100 - (playedSeconds / mediaDuration) * 100
                        }% - 8px)`,
                        backgroundColor: "white",
                        borderRadius: "4px",
                      }}
                    />
                    {children}
                  </div>
                )}
                renderThumb={({ props }) => (
                  <div
                    {...props}
                    style={{
                      ...props.style,
                      height: "16px",
                      width: "16px",
                      borderRadius: "50%",
                      backgroundColor: "#007bff",
                    }}
                  />
                )}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export default MusicPlayer;

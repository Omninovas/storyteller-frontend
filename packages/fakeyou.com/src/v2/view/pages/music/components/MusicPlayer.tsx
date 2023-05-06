import React from "react";
import ReactPlayer from "react-player";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause } from "@fortawesome/pro-solid-svg-icons";

interface MusicPlayerProps {
  url: string;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
}

function MusicPlayer({ isPlaying, onPlay, onPause, url }: MusicPlayerProps) {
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
        />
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
      </div>
    </div>
  );
}

export default MusicPlayer;

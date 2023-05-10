import React, { useState } from "react";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { motion } from "framer-motion";
import { container, item, panel } from "../../../../data/animation";
import { usePrefixedDocumentTitle } from "../../../../common/UsePrefixedDocumentTitle";
import MusicPlayer from "./components/MusicPlayer";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faListMusic,
  faPause,
  faPlay,
  faSparkles,
} from "@fortawesome/pro-solid-svg-icons";

interface Props {
  sessionWrapper: SessionWrapper;
}

interface PlaylistItem {
  url: string;
  title: string;
  artist: string;
}

const playlistFeatured: PlaylistItem[] = [
  {
    url: "https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav",
    title: "BabyElephantWalk60",
    artist: "Test",
  },
  {
    url: "https://www2.cs.uic.edu/~i101/SoundFiles/CantinaBand60.wav",
    title: "CantinaBand60",
    artist: "Test",
  },
  {
    url: "https://www2.cs.uic.edu/~i101/SoundFiles/PinkPanther60.wav",
    title: "PinkPanther60",
    artist: "Test",
  },
  {
    url: "https://www2.cs.uic.edu/~i101/SoundFiles/Fanfare60.wav",
    title: "Fanfare60",
    artist: "Test",
  },
  {
    url: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav",
    title: "StarWars60",
    artist: "Test",
  },
  {
    url: "https://www2.cs.uic.edu/~i101/SoundFiles/ImperialMarch60.wav",
    title: "ImperialMarch60",
    artist: "Test",
  },
];

function MusicPage(props: Props) {
  usePrefixedDocumentTitle("AI Music");

  const [currentItem, setCurrentItem] = useState<PlaylistItem>(
    playlistFeatured[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  function handleSongClick(item: PlaylistItem) {
    if (currentItem && currentItem.url === item.url) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentItem(item);
      setIsPlaying(true);
    }
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container pt-5 pb-4">
        <motion.div className="d-flex align-items-center" variants={item}>
          <h1 className="fw-bold flex-grow-1 m-0">AI Music</h1>
          <Link to="/" className="btn btn-primary">
            Upload Your Track
          </Link>
        </motion.div>
      </div>

      <motion.div className="container-panel" variants={panel}>
        <div className="panel panel-light">
          <h2 className="small-title fw-semibold p-3">
            <FontAwesomeIcon icon={faSparkles} className="me-2" />
            Featured Songs
          </h2>
          <ul className="playlist">
            {playlistFeatured.map((item, index) => (
              <li
                key={item.url}
                onClick={() => handleSongClick(item)}
                className={`playlist-item ${
                  currentItem && currentItem.url === item.url ? "active" : ""
                }`}
              >
                <div className="d-flex gap-3 align-items-center">
                  <span>{index + 1}</span>
                  <div className="album-cover-small">
                    <img
                      src="/images/placeholders/album-placeholder.png"
                      alt=""
                    />
                  </div>
                  <div className="d-flex align-items-center w-100">
                    <div className="flex-grow-1">
                      {item.artist} - {item.title}
                    </div>
                    <div>
                      {currentItem && currentItem.url === item.url && (
                        <button
                          className="btn btn-link fs-5 p-0 pe-1 text-white opacity-75"
                          onClick={() => setIsPlaying(!isPlaying)}
                        >
                          {isPlaying ? (
                            <FontAwesomeIcon icon={faPause} />
                          ) : (
                            <FontAwesomeIcon icon={faPlay} />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <motion.div className="container-panel mt-5" variants={panel}>
        <div className="panel panel-light">
          <h2 className="small-title fw-semibold p-3">
            <FontAwesomeIcon icon={faListMusic} className="me-2" />
            Recently Uploaded Tracks
          </h2>
          <ul className="playlist">
            {playlistFeatured.map((item, index) => (
              <li
                key={item.url}
                onClick={() => handleSongClick(item)}
                className={`playlist-item ${
                  currentItem && currentItem.url === item.url ? "active" : ""
                }`}
              >
                <div className="d-flex gap-3 align-items-center">
                  <span>{index + 1}</span>
                  <div className="album-cover-small">
                    <img
                      src="/images/placeholders/album-placeholder.png"
                      alt=""
                    />
                  </div>
                  <div className="d-flex align-items-center w-100">
                    <div className="flex-grow-1">
                      {item.artist} - {item.title}
                    </div>
                    <div>
                      {currentItem && currentItem.url === item.url && (
                        <button
                          className="btn btn-link fs-5 p-0 pe-1 text-white opacity-75"
                          onClick={() => setIsPlaying(!isPlaying)}
                        >
                          {isPlaying ? (
                            <FontAwesomeIcon icon={faPause} />
                          ) : (
                            <FontAwesomeIcon icon={faPlay} />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {currentItem && (
        <MusicPlayer
          isPlaying={isPlaying}
          url={currentItem.url}
          onPlay={handlePlay}
          onPause={handlePause}
        />
      )}
    </motion.div>
  );
}

export { MusicPage };

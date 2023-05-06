import React, { useState } from "react";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";
import { motion } from "framer-motion";
import { container, item, panel } from "../../../../data/animation";
import { usePrefixedDocumentTitle } from "../../../../common/UsePrefixedDocumentTitle";
import MusicPlayer from "./components/MusicPlayer";
import { Link } from "react-router-dom";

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
    url: "https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav",
    title: "BabyElephantWalk60",
    artist: "Test",
  },
  {
    url: "https://www2.cs.uic.edu/~i101/SoundFiles/CantinaBand60.wav",
    title: "CantinaBand60",
    artist: "Test",
  },
];

function MusicPage(props: Props) {
  usePrefixedDocumentTitle("AI Music");

  const [currentItem, setCurrentItem] = useState<PlaylistItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  function handleSongClick(item: PlaylistItem) {
    setCurrentItem(item);
    setIsPlaying(true);
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <div className="container pt-5 pb-4">
        <motion.div className="d-flex algin-items-center" variants={item}>
          <h1 className="fw-bold text-center text-lg-start flex-grow-1">
            Music AI
          </h1>
          <Link to="/" className="btn btn-primary">
            Upload Your Track
          </Link>
        </motion.div>
      </div>
      <div className="container-panel">
        <div className="panel">
          <h2 className="small-title fw-semibold p-3">Featured Songs</h2>
          <ul className="playlist">
            {playlistFeatured.map((item, index) => (
              <li
                key={item.url}
                onClick={() => handleSongClick(item)}
                className="playlist-item"
              >
                <div className="d-flex gap-3 align-items-center">
                  <span>{index + 1}</span>
                  <div className="album-cover-small">
                    <img
                      src="/images/placeholders/album-placeholder.png"
                      alt=""
                    />
                  </div>
                  {item.artist} - {item.title}
                </div>
              </li>
            ))}
          </ul>
          {/* <div className="d-flex p-3">
            <div className="album-cover-small">
              <img src="/mascot/vc.webp" className="img-fluid" />
            </div>
          </div> */}
        </div>
      </div>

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

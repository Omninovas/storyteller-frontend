import React, { useState } from "react";
import { Badge, Button, Container, Label, Panel } from "components/common";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEquals,
  faPhotoFilm,
  faPlus,
} from "@fortawesome/pro-solid-svg-icons";
import "./LivePortrait.scss";
import ThumbnailMediaPicker from "./ThumbnailMediaPicker";
import { MediaFileCropArea } from "@storyteller/components/src/api/workflows/EnqueueFaceMirror";

interface LivePortraitProps {}

export default function LivePortrait(props: LivePortraitProps) {
  const [selectedSourceIndex, setSelectedSourceIndex] = useState(0);
  const [selectedMotionIndex, setSelectedMotionIndex] = useState(0);

  const [cropArea, cropAreaSet] = useState<MediaFileCropArea>({
    height: 0,
    width: 0,
    x: 0,
    y: 0,
  });

  const videoSet = [
    {
      src: "/videos/landing/vst/1-original.mp4",
      thumbnail: "/videos/landing/vst/1-original.jpg",
    },
    {
      src: "/videos/landing/vst/2-original.mp4",
      thumbnail: "/videos/landing/vst/2-original.jpg",
    },
    {
      src: "/videos/landing/vst/1-original.mp4",
      thumbnail: "/videos/landing/vst/1-original.jpg",
    },
    {
      src: "/videos/landing/vst/2-original.mp4",
      thumbnail: "/videos/landing/vst/2-original.jpg",
    },
  ];

  const videoSet2 = [
    {
      src: "/videos/landing/vst/1-original.mp4",
      thumbnail: "/videos/landing/vst/1-original.jpg",
    },
    {
      src: "/videos/landing/vst/2-original.mp4",
      thumbnail: "/videos/landing/vst/2-original.jpg",
    },
    {
      src: "/videos/landing/vst/1-original.mp4",
      thumbnail: "/videos/landing/vst/1-original.jpg",
    },
    {
      src: "/videos/landing/vst/2-original.mp4",
      thumbnail: "/videos/landing/vst/2-original.jpg",
    },
  ];

  const precomputedVideos = [
    {
      src: "",
    },
    {
      src: "",
    },
  ];

  const handleSourceSelect = (index: number) => {
    console.log("Thumbnail clicked:", index);
    setSelectedSourceIndex(index);
  };

  const handleMotionSelect = (index: number) => {
    console.log("Thumbnail clicked:", index);
    setSelectedMotionIndex(index);
  };

  return (
    <Container type="panel">
      <Panel padding={true} className="mt-5">
        <h1 className="fw-bold fs-1 mb-0">Live Portrait</h1>
        <p className="mb-4 opacity-75 fw-medium">
          Use AI to transfer facial expressions, audio, and vocals from one face
          video to an image or video.
        </p>
        <div className="row gx-0">
          <div className="col-12 col-lg-3 d-flex gap-3 flex-column justify-content-center">
            <ThumbnailMediaPicker
              videoSet={videoSet}
              selectedIndex={selectedSourceIndex}
              handleThumbnailClick={handleSourceSelect}
              title="Select Source"
              description="This image or video is what the final video will look like."
              badgeLabel="Source Media"
            />
            <Button
              icon={faPhotoFilm}
              label="Upload your own"
              variant="secondary"
            />
          </div>

          <div className="col-12 col-lg-1 d-flex align-items-center justify-content-center">
            <FontAwesomeIcon
              icon={faPlus}
              className="display-4 opacity-75 d-none d-lg-block"
              style={{ marginBottom: "14rem" }}
            />
          </div>

          <div className="col-12 col-lg-3 d-flex gap-3 flex-column justify-content-center">
            <ThumbnailMediaPicker
              videoSet={videoSet2}
              selectedIndex={selectedMotionIndex}
              handleThumbnailClick={handleMotionSelect}
              title="Select Motion Reference"
              description="This is what the face video will move like (contains audio)."
              badgeLabel="Motion Reference"
              cropper={true}
            />
            <Button
              icon={faPhotoFilm}
              label="Upload your own"
              variant="secondary"
            />
          </div>

          <div className="col-12 col-lg-1 d-flex align-items-center justify-content-center">
            <FontAwesomeIcon
              icon={faEquals}
              className="display-4 opacity-75 d-none d-lg-block"
              style={{ marginBottom: "14rem" }}
            />
          </div>

          <div className="col-12 col-lg-4 d-flex gap-3 justify-content-center flex-column-reverse flex-lg-column">
            <div className="ratio ratio-1x1 lp-media">
              <video
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                preload="auto"
              >
                <source
                  src={
                    precomputedVideos[
                      selectedSourceIndex * 4 + selectedMotionIndex
                    ]?.src
                  }
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
              <div className="lp-tag">
                <div>
                  <Badge label="Output Video" color="gray" />
                </div>
              </div>
            </div>
            <Button label="Animate" />
            <div className="mt-2">
              <Label label="Output" />
              <div className="panel panel-inner rounded p-3">Jobs</div>
            </div>
          </div>
        </div>
      </Panel>
    </Container>
  );
}

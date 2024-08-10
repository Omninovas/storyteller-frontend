import React, { useCallback, useEffect, useState } from "react";
import { Badge, Button } from "components/common";
import FaceCropper from "./FaceCropper";

interface ThumbnailMediaPickerProps {
  videoSet: { src: string; thumbnail: string }[];
  selectedIndex: number;
  handleThumbnailClick: (index: number) => void;
  title?: string;
  description?: string;
  badgeLabel?: string;
  cropper?: true;
}

const ThumbnailMediaPicker: React.FC<ThumbnailMediaPickerProps> = ({
  videoSet,
  selectedIndex,
  handleThumbnailClick,
  badgeLabel = "Media",
  title = "Select Source",
  description = "This image or video is what the final video will look like.",
  cropper = false,
}) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isCropping, setIsCropping] = useState(false);

  useEffect(() => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  }, [selectedIndex]);

  const onCropChange = useCallback(
    crop => {
      if (isCropping) {
        setCrop(crop);
      }
    },
    [isCropping]
  );

  const onZoomChange = useCallback(
    zoom => {
      if (isCropping) {
        setZoom(zoom);
      }
    },
    [isCropping]
  );

  return (
    <div className="d-flex gap-3 flex-column">
      <div className="lp-media">
        <div className="lp-tag">
          <div>{!isCropping && <Badge label={badgeLabel} color="gray" />}</div>
          {cropper && (
            <div>
              <Button
                label={isCropping ? "Done" : "Crop Face"}
                className="py-1 px-2 fs-7"
                variant={isCropping ? "primary" : "action"}
                onClick={() => setIsCropping(prev => !prev)}
              />
            </div>
          )}
        </div>
        {cropper ? (
          <FaceCropper
            videoSrc={videoSet[selectedIndex].src}
            crop={crop}
            zoom={zoom}
            onCropChange={onCropChange}
            onZoomChange={onZoomChange}
            showGrid={isCropping ? true : false}
            zoomWithScroll={isCropping ? true : false}
            isCropping={isCropping}
          />
        ) : (
          <div className="ratio ratio-1x1">
            <video
              key={selectedIndex}
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              preload="auto"
              className="w-100 h-100 object-fit-contain"
            >
              <source src={videoSet[selectedIndex].src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>
      <div>
        <h2 className="fs-6 mb-1 fw-semibold">{title}</h2>
        <p className="fw-medium fs-7 opacity-75">{description}</p>
      </div>

      <div className="row g-2">
        {videoSet.map((video, index) => (
          <div className="col-3" key={index}>
            <div
              className={`lp-thumbnail ratio ratio-1x1 ${
                index === selectedIndex ? "active" : ""
              }`}
              onClick={() => handleThumbnailClick(index)}
            >
              <img
                src={video.thumbnail}
                alt="Video Thumbnail"
                className="w-100 h-100 object-fit-cover"
                draggable="false"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThumbnailMediaPicker;

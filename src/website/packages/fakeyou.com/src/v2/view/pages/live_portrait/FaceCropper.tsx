import React, { useEffect, useRef } from "react";
import Cropper from "react-easy-crop";

interface FaceCropperProps {
  videoSrc: string;
  crop: { x: number; y: number };
  zoom: number;
  onCropChange: (crop: { x: number; y: number }) => void;
  onZoomChange: (zoom: number) => void;
  zoomWithScroll?: boolean;
  showGrid?: boolean;
  isCropping?: boolean;
  mediaProps?: any;
}

const FaceCropper: React.FC<FaceCropperProps> = ({
  videoSrc,
  crop,
  zoom,
  onCropChange,
  onZoomChange,
  zoomWithScroll = false,
  showGrid = false,
  isCropping,
  ...props
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.src = videoSrc;
    }
  }, [videoSrc]);

  return (
    <div>
      <video
        ref={videoRef}
        controls
        style={{ width: "100%", height: "100%" }}
      />
      <Cropper
        video={videoSrc}
        crop={crop}
        zoom={zoom}
        zoomWithScroll={zoomWithScroll}
        aspect={1}
        onCropChange={onCropChange}
        onZoomChange={onZoomChange}
        objectFit="cover"
        showGrid={showGrid}
        classes={{
          cropAreaClassName: `border-0 ${
            isCropping ? "" : "cursor-default"
          }`.trim(),
        }}
        zoomSpeed={0.25}
        {...props}
      />
    </div>
  );
};

export default FaceCropper;

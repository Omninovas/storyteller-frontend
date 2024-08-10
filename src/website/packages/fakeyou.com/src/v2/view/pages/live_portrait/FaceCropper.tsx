import React from "react";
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
}) => {
  return (
    <div className="ratio ratio-1x1">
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
      />
    </div>
  );
};

export default FaceCropper;

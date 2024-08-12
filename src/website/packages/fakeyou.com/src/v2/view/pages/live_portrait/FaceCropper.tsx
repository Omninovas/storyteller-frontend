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
  return (
    <div>
      <Cropper
        video={videoSrc}
        crop={crop}
        zoom={zoom}
        zoomWithScroll={zoomWithScroll}
        aspect={1}
        onCropChange={onCropChange}
        onZoomChange={onZoomChange}
        showGrid={showGrid}
        objectFit="cover"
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

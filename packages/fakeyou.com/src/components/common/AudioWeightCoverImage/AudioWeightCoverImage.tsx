import React from "react";

interface AudioWeightCoverImageProps {
  src: string;
}

export default function AudioWeightCoverImage({
  src,
}: AudioWeightCoverImageProps) {
  return (
    <div className="cover-img">
      {/* replace source image with api data */}
      <img src={src} alt="Cover" width={100} />
    </div>
  );
}

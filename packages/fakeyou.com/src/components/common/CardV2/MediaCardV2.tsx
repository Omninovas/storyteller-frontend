import React from "react";
import AudioCard from "./AudioCard";
import ImageCard from "./ImageCard";
import MocapCard from "./MocapCard";
import VideoCardV2 from "./VideoCardV2";

interface Props {
  props: any,
  type: string
}

export default function MediaCards({ props, type }: Props) {
  switch (type) {
    case "audio":
      return <AudioCard {...props} />;
    case "image":
      return <ImageCard {...props} />;
    case "mocap":
      return <MocapCard {...props} />;
    case "video":
      return <VideoCardV2 {...props} />;
    default:
      return <div>Unsupported media type</div>;
  }
};
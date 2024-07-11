import React, { useCallback, useState } from "react";
import Wavesurfer from "react-wavesurfer.js";

interface Props {
  filename: string;
  play: boolean;
  onFinish?: () => void;
}

export default function DemoTtsAudioPlayer(props: Props) {
  const [position, setPosition] = useState(0);

  const handleFinish = useCallback(() => {
    setPosition(0);
    props.onFinish && props.onFinish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.onFinish]);

  return (
    <div className="flex-grow-1 h-100 overflow-hidden">
      <Wavesurfer
        key={props.filename}
        onFinish={handleFinish}
        pos={position}
        src={props.filename || ""}
        height={36}
        progressColor="#7c72e3"
        waveColor="#7c72e3"
        cursorColor="#7c72e3"
        playing={props.play}
        responsive={true}
        normalize={true}
      />
    </div>
  );
}

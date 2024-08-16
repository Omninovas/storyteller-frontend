import React, { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { a, useSpring } from "@react-spring/web";
import { useInterval } from "hooks";
import CapturePreview from "./CapturePreview";
// import { MediaRecorder, IMediaRecorder } from "extendable-media-recorder";
import "./CameraCapture.scss";

import { ModalUtilities } from "components/common";

// interface Props {
//   value?: any;
// }

export default function CameraCapture({ handleClose }: ModalUtilities) {
  // const interval = 1000;
  const webcamRef = useRef<Webcam>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [capturing, capturingSet] = useState(false);
  const [recordedChunks, recordedChunksSet] = useState([]);
  const [counter, counterSet] = useState(0);

  const hours = Math.floor(counter / 3600);
  const minutes = Math.floor((counter - hours * 3600) / 60);
  const seconds = counter - hours * 3600 - minutes * 60;

  const timeString =
    hours.toString().padStart(2, "0") +
    ":" +
    minutes.toString().padStart(2, "0") +
    ":" +
    seconds.toString().padStart(2, "0");

  useInterval({
    eventProps: { capturing, counter },
    interval: 1000,
    locked: !capturing,
    onTick: () => {
      if (capturing) {
        counterSet(currentCounter => currentCounter + 1);
      }
    },
  });

  useEffect(() => {
    if (!capturing && recordedChunks.length) {
    }
  }, [capturing, recordedChunks]);

  const handleDataAvailable = useCallback(
    ({ data }) => {
      if (data.size > 0) {
        recordedChunksSet(prev => prev.concat(data));
      }
    },
    [recordedChunksSet]
  );

  const mainToggleClick = () => {
    if (!capturing) {
      capturingSet(true);
      // startTimeSet(Date.now());

      if (webcamRef.current && webcamRef.current.stream) {
        console.log("🧢", webcamRef.current.stream);
        mediaRecorderRef.current = new MediaRecorder(webcamRef.current.stream, {
          mimeType: "video/mp4",
        });

        mediaRecorderRef.current.addEventListener(
          "dataavailable",
          handleDataAvailable
        );
        mediaRecorderRef.current.start();
      }
    } else {
      capturingSet(false);

      if (mediaRecorderRef.current !== null) {
        mediaRecorderRef.current.stop();
      }
    }
  };

  const mainToggleStyle = useSpring({
    rx: capturing ? 1 : 8,
    size: capturing ? 14 : 16,
    xy: capturing ? 9 : 8,
  });

  return (
    <div
      {...{
        className: "fy-camera-capture-modal",
      }}
    >
      {!capturing && recordedChunks.length ? (
        <CapturePreview
          {...{
            blob: new Blob(recordedChunks, {
              type: "video/webm",
            }),
          }}
        />
      ) : (
        <>
          <Webcam
            audio
            {...{
              muted: true,
              // audioConstraints: {
              //   sampleSize: 16,
              //   channelCount: 2,
              // },
              className: "fy-camera-capture-display",
              ref: webcamRef,
              videoConstraints: {
                width: 512,
                height: 512,
                facingMode: "user",
              },
            }}
          />
          <div {...{ className: "fy-camera-capture-controls" }}>
            <button
              {...{
                className: "fy-camera-capture-record-toggle",
                onClick: mainToggleClick,
              }}
            >
              <svg>
                <circle
                  {...{
                    cx: 16,
                    cy: 16,
                    r: 15,
                  }}
                />
                <a.rect
                  {...{
                    x: mainToggleStyle.xy,
                    y: mainToggleStyle.xy,
                    height: mainToggleStyle.size,
                    width: mainToggleStyle.size,
                    rx: mainToggleStyle.rx,
                  }}
                />
              </svg>
              {capturing ? timeString : "Record"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

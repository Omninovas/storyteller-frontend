import React from "react";
import { useMediaUploader } from "hooks";
import { Button } from "components/common";

interface Props {
  blob: Blob;
}

export default function CapturePreview({ blob }: Props) {
  const url = URL.createObjectURL(blob);

  const {
    // busy: uploaderBusy,
    createUpload,
  } = useMediaUploader({
    // autoUpload: true,
    // onSuccess: (res: UploaderResponse) => {
    //   reload();
    //   selectToken(res.media_file_token);
    // },
  });

  const upload = () =>
    createUpload(new File([blob], "test-upload.mp4", { type: "video/mp4" }));

  return (
    <div>
      <video
        controls
        {...{ className: "fy-camera-capture-preview", src: url }}
      />
      <Button
        {...{
          className: "fy-camera-capture-float-button",
          label: "Try again",
          variant: "secondary",
        }}
      />
      <Button
        {...{
          className: "fy-camera-capture-float-button",
          label: "Upload and use",
          variant: "primary",
          onClick: upload,
        }}
      />
    </div>
  );
}

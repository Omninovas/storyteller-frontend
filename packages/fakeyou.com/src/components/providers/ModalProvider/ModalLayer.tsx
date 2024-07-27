import React from "react";
import { a, easings, useTransition } from "@react-spring/web";
import { ModalConfig } from "./ModalProvider";
import "./ModalLayer.scss";

interface Props {
  modalState: ModalConfig | null;
  content?: React.ElementType | null;
}

export default function ModalLayer({ content: Content, modalState }: Props) {
  const tintTransition = useTransition(modalState, {
    config: {
      easing: modalState ? easings.easeOutQuad : easings.easeInQuad,
      duration: 175,
    },
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
  });
  // const ModalContent = () => ;
  return tintTransition(
    (tinter, shade) =>
      modalState && (
        <a.div {...{ className: "fy-modal-layer", style: { ...tinter } }}>
          <div {...{ className: "fy-modal-body" }}>
            {Content && <Content {...{}} />}
          </div>
        </a.div>
      )
  );
}

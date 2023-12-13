import { CanvasProviderElement, ViewerElement } from "@storyteller/studio-web";
import React from "react";

declare global {
  export namespace JSX {
    export interface IntrinsicElements {
      "sts-viewer": React.HTMLProps<
        React.HTMLAttributes<ViewerElement>,
        ViewerElement
      > & {
        objectId?: string;
        skyboxId?: string;
      };
      "sts-canvas-provider": React.HTMLProps<
        React.HTMLAttributes<CanvasProviderElement>,
        CanvasProviderElement,
      >;
    }
  }
}

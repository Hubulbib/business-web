/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />
// для поддержки "?component" и "?react"
declare module "*.svg?component" {
  import * as React from "react";
  const content: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  export default content;
}
declare module "*.svg?react" {
  import * as React from "react";
  const content: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  export default content;
}

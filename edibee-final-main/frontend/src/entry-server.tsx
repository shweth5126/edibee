import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { Site } from "./Site";

// Build time only (scripts/prerender.mjs): bakes each page's HTML so search engines and link previews see real text.
export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <Site path={path} />
    </StrictMode>,
  );

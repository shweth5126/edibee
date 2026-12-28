import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import { Site } from "./Site";
import { Feedback } from "./components/Feedback";

const { pathname, hash } = window.location;
const container = document.getElementById("root")!;

// Links shared before the case studies had their own pages.
const moved: Record<string, string> = { "#dna-run": "/dna-run", "#case-study": "/sevaco" };
if (pathname === "/" && moved[hash]) window.location.replace(moved[hash]);

// /feedback is served from dist/feedback.html, an un-prerendered copy of the template.
const page = <StrictMode>{pathname.replace(/\/+$/, "") === "/feedback" ? <Feedback /> : <Site path={pathname} />}</StrictMode>;
if (container.hasChildNodes()) hydrateRoot(container, page);
else createRoot(container).render(page);

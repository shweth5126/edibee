import { Analytics } from "@vercel/analytics/react";
import App from "./App";
import { CasePage } from "./CasePage";

/* Which page an address shows. Each one is pre-rendered by scripts/prerender.mjs. */
export function Site({ path }: { path: string }) {
  const p = path.replace(/\/+$/, "");
  return (
    <>
      {p === "/sevaco" || p === "/dna-run" ? <CasePage which={p === "/sevaco" ? "sevaco" : "dna-run"} /> : <App />}
      <Analytics />
    </>
  );
}

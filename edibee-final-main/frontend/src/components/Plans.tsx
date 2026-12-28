import { useState } from "react";
import { WHATSAPP } from "../lib/contact";

/* Edit the rows freely: [what, Starter, Growth, Scale]. */
type Row = [string, string, string, string];
const TIERS = ["Starter", "Growth", "Scale"];
const PLANS: Record<"brand" | "creator", Row[]> = {
  brand: [
    ["Reels", "4", "9", "14"],
    ["Graphic posts", "4", "6", "8"],
    ["Stories", "5", "7", "10"],
    ["Shoot days", "1, on phone", "2, on camera", "3, multi-camera and drone"],
    ["Scripts", "Not included", "Included", "Included"],
    ["Meta ads", "Not included", "Included", "Included, with strategy"],
    ["Product photography", "Not included", "Not included", "Included"],
  ],
  creator: [
    ["Reels", "4, shot on phone", "9, shot on camera", "13, multi-camera"],
    ["Thumbnails", "2", "9", "13"],
    ["Scripts", "Help with scripts", "Help with scripts and hooks", "Full monthly content"],
    ["Planning", "Monthly report", "Content calendar and trend research", "Trend and competitor research"],
    ["Personal branding", "Not included", "Basic strategy", "Advanced strategy"],
  ],
};

export function Plans() {
  const [who, setWho] = useState<"brand" | "creator">("brand");
  const rows = PLANS[who];
  return (
    <section id="plans" className="bg-cream py-20 md:py-28">
      <div className="wrap">
        <h2 className="h2">Plans start at ₹30,000</h2>
        <p className="mt-5 max-w-[34em] text-[18px] md:text-xl">
          Three starting points for a month. We change them to fit you before you pay anything.
        </p>
        <div className="mt-8 inline-flex overflow-hidden rounded-lg border-2 border-black text-[17px] font-semibold" role="group" aria-label="Show plans for">
          {(["brand", "creator"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={who === k} data-testid={`pricing-toggle-${k}`} onClick={() => setWho(k)} className={`cursor-pointer px-5 py-3 ${who === k ? "bg-black text-honey" : "hover:bg-honey"}`}>
              {k === "brand" ? "For businesses" : "For creators"}
            </button>
          ))}
        </div>

        <table className="mt-10 hidden w-full border-separate border-spacing-0 text-left text-[19px] md:table">
          <thead>
            <tr>
              <th scope="col" className="w-[28%] border-b-[3px] border-black py-5 pr-6 text-[17px] font-medium">Each month</th>
              {TIERS.map((t, i) => (
                <th key={t} scope="col" className={`w-[24%] border-b-[3px] border-black px-6 py-5 font-display text-[30px] font-black leading-none tracking-[-0.02em] ${i === 1 ? "bg-honey" : ""}`}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([what, ...cells], r) => (
              <tr key={what}>
                <th scope="row" className={`py-[18px] pr-6 font-medium ${r < rows.length - 1 ? "border-b border-black" : ""}`}>{what}</th>
                {cells.map((c, i) => (
                  <td key={i} className={`px-6 py-[18px] ${r < rows.length - 1 ? "border-b border-black" : ""} ${i === 1 ? "bg-honey font-semibold" : ""}`}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-8 md:hidden">
          {TIERS.map((t, i) => (
            <div key={t} className={`-mx-5 px-5 py-7 ${i === 1 ? "bg-honey" : ""}`}>
              <h3 className="font-display text-[30px] font-black leading-none tracking-[-0.02em]">{t}</h3>
              <dl className="mt-4 border-t-[3px] border-black">
                {rows.filter((r) => r[i + 1] !== "Not included").map((r) => (
                  <div key={r[0]} className="flex justify-between gap-6 border-b border-black py-3">
                    <dt>{r[0]}</dt>
                    <dd className="text-right font-semibold">{r[i + 1]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[18px] md:text-[19px]">
          Need just one shoot or one video? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="link font-semibold">Ask on WhatsApp</a>
        </p>
      </div>
    </section>
  );
}

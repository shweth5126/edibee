import { Reveal } from "./Reveal";

/*
 * Case study: DNA Run for Glory (Margao, 19 Dec 2026). Share link: edibee.in/#dna-run
 * Instagram numbers: @dnarunforglory insights, 27 Nov to 26 Dec 2026.
 * Ads: Meta Ads Manager, both DNA campaigns (₹2,556.51 + ₹1,807.44; 1,62,022 impressions, so at most 12% of views were paid).
 * Registrations: Edibee's count.
 */

// Views per day in thousands, read off the Instagram insights graph.
const views = [14, 8, 20, 48, 41, 49, 59, 79, 49, 62, 42, 49, 25, 17, 24, 45, 83, 62, 47, 23, 32, 116, 158, 96, 33, 27, 29, 23, 10, 18];
const RACE_DAY = 22; // 19 Dec

const stats = [
  { value: "13.6L", label: "Views in 30 days", sub: "163,748 people watched" },
  { value: "88%", label: "Views without ads", sub: "At least 88 of every 100 views came from content, not ad spend" },
  { value: "₹4,364", label: "Total Meta ad spend", sub: "About ₹6 for every registration" },
  { value: "13K", label: "Profile visits", sub: "2,700 taps on the registration link" },
];

const delivered = [
  "Hype reels",
  "Daily posts",
  "Stories",
  "Influencer collabs",
  "Meta ads",
  "Info posters",
  "Sponsor offers",
  "Race-day coverage",
];

function HypeChart() {
  const max = Math.max(...views);
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-ink p-6 text-offwhite md:p-8">
      <figcaption>
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-offwhite/70">Views per day</p>
        <p className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-3xl">
          The hype peaked on race day<span className="text-honey">.</span>
        </p>
      </figcaption>
      <div className="mt-12 flex-1" role="img" aria-label="Daily views from 27 November to 26 December, peaking at about 1.6 lakh on race day, 19 December">
        <div className="relative flex h-44 items-end gap-[3px] md:h-56 md:gap-1.5">
          {views.map((v, i) => (
            <div key={i} className="relative flex h-full flex-1 items-end">
              {i === RACE_DAY && (
                <span className="absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-full bg-honey px-2.5 py-0.5 text-[12px] font-semibold text-ink">
                  1.6L views
                </span>
              )}
              <div
                className={`w-full rounded-t-[3px] ${i === RACE_DAY ? "bg-honey" : "bg-offwhite/25"}`}
                style={{ height: `${(v / max) * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div className="relative mt-3 h-5 text-[12px] text-offwhite/60">
          <span className="absolute left-0">27 Nov</span>
          <span
            className="absolute -translate-x-1/2 whitespace-nowrap font-semibold text-honey"
            style={{ left: `${((RACE_DAY + 0.5) / views.length) * 100}%` }}
          >
            Race day
          </span>
          <span className="absolute right-0">26 Dec</span>
        </div>
      </div>
    </figure>
  );
}

export function DnaCase() {
  return (
    <section id="dna-run" className="relative bg-paper px-6 py-20 text-ink md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal y={20}>
          <span className="text-xs font-medium uppercase tracking-[0.32em] text-charcoal/70">
            ( Case study · DNA Run for Glory )
          </span>
          <h2
            className="mt-4 max-w-4xl font-display font-semibold leading-[0.95] tracking-tightest"
            style={{ fontSize: "clamp(2.2rem, 4.6vw, 4rem)" }}
          >
            <span className="relative z-0 inline-block whitespace-nowrap">
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.06em] bottom-[0.06em] -z-10 h-[0.4em] rounded-[0.08em] bg-honey"
              />
              700+ runners
            </span>{" "}
            signed up. The ads cost ₹4,364.
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-charcoal/80 md:text-base">
            A run in Margao had a date, a form and an Instagram page almost nobody knew. We made it the thing
            people didn't want to miss: reels, daily posts and creators, all building to one morning.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-3 md:mt-16 md:gap-4 lg:grid-cols-2">
          <Reveal y={20}>
            <HypeChart />
          </Reveal>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.06 + i * 0.06} y={20}>
                <div className="flex h-full flex-col rounded-2xl border border-black/10 bg-offwhite p-5 md:p-6">
                  <p className="font-display text-[1.95rem] font-semibold leading-none tracking-[-0.03em] sm:text-5xl">
                    {s.value}
                  </p>
                  <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.08em]">{s.label}</p>
                  <p className="mt-1 text-[13px] leading-snug text-charcoal/75">{s.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} y={20}>
          <div className="mt-12 md:mt-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-charcoal/65">What we delivered</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {delivered.map((d) => (
                <li key={d} className="rounded-full border border-black/15 px-3.5 py-1.5 text-[13px] text-charcoal">
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[12px] leading-relaxed text-charcoal/65">
              Views, visits and link taps from Instagram insights, 27 Nov to 26 Dec 2026. Ad spend from Meta Ads
              Manager.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

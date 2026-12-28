import { useState } from "react";
import { Header } from "./components/Header";
import { Contact } from "./components/Contact";
import { FilmTile } from "./components/Films";
import { films } from "./lib/films";

/*
 * Case study pages: /sevaco and /dna-run. Facts only.
 * Sevaco: Meta Ads Manager, 13 Oct to 25 Dec 2026, pulled 27 Dec 2026.
 * DNA: ads from Meta Ads Manager (₹2,556.51 + ₹1,807.44; 1,62,022 impressions, so at most 12% of views were paid),
 * Instagram insights 27 Nov to 26 Dec 2026, registrations are Edibee's count.
 */
export type CaseKey = "sevaco" | "dna-run";

function Top({ line1, line2, children }: { line1: string; line2: string; children: React.ReactNode }) {
  return (
    <section className="bg-honey pb-16 pt-7 md:pb-24 md:pt-12">
      <div className="wrap">
        <h1 className="font-display font-black leading-[0.95] tracking-[-0.045em]" style={{ fontSize: "clamp(46px, 7.3vw, 106px)" }}>
          {line1}
          <br />
          {line2}
        </h1>
        <p className="mt-6 max-w-[33em] text-[18px] font-medium leading-[1.45] md:mt-9 md:text-[21px]">{children}</p>
      </div>
    </section>
  );
}

function Numbers({ title, rows }: { title: string; rows: [string, string, string][] }) {
  return (
    <div>
      <h2 className="h2">{title}</h2>
      <dl className="mt-8 border-t-[3px] border-black md:mt-12">
        {rows.map(([n, what, more]) => (
          <div key={what} className="grid gap-x-8 gap-y-1 border-b border-black py-6 last:border-b-0 md:grid-cols-[1fr_1.4fr] md:items-baseline">
            <dd className="font-display text-[46px] font-black leading-none tracking-[-0.04em] text-indigo md:text-[64px]">{n}</dd>
            <dt className="text-[18px] md:text-xl">
              <span className="font-semibold">{what}</span>
              <br />
              {more}
            </dt>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Made({ items, next, nextHref }: { items: string[]; next: string; nextHref: string }) {
  return (
    <section className="bg-honey pt-16 md:pt-28">
      <div className="wrap">
        <div className="grid gap-8 border-b-[3px] border-black pb-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20 md:pb-20">
          <h2 className="h2">What we made</h2>
          <ul className="grid grid-cols-2 gap-x-5 text-[17px] font-medium sm:gap-x-12 md:text-xl">
            {items.map((i) => <li key={i} className="py-2">{i}</li>)}
          </ul>
        </div>
        <a href={nextHref} className="link mt-6 inline-block py-2 text-xl font-semibold">{next}</a>
      </div>
    </section>
  );
}

function CostBars() {
  return (
    <div>
      <h2 className="h2 max-w-[13em]">Each install cost ₹3.75, not ₹20</h2>
      <div className="mt-8 space-y-6 text-[18px] md:mt-12 md:text-xl">
        {[["Edibee for Sevaco", "₹3.75", 18.75, "bg-indigo"], ["Most app categories in India", "₹20 or more", 100, "bg-black"]].map(([l, v, w, c]) => (
          <div key={l as string}>
            <p className="flex justify-between gap-4"><span className="font-semibold">{l}</span><span className="shrink-0">{v}</span></p>
            <div className={`mt-2 h-12 md:h-16 ${c}`} style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SevacoFilms() {
  const [on, setOn] = useState<string | null>(null);
  const list = [{ name: "Founder story", kind: "reel", file: "sevaco-hero" }, films.find((f) => f.file === "sevaco")!];
  return (
    <section className="bg-black py-16 text-cream md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 className="h2">Two of the films</h2>
          <p className="mt-4 max-w-[24em] text-[18px] md:text-xl">The founder told people why Sevaco went quiet. Then the ads showed them what to do with it.</p>
        </div>
        <div className="flex gap-1.5 md:gap-3">
          {list.map((f) => (
            <FilmTile key={f.file} film={f} sound={on === f.file} onSound={(s) => setOn(s ? f.file : null)} className="aspect-[9/16] w-[calc(50vw-23px)] max-w-[330px]" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Sevaco() {
  return (
    <>
      <Top line1="₹18,000 on ads." line2="4,806 app installs.">
        Sevaco is a Goa app for posting everyday tasks. It had gone quiet during a funding delay, and the founder wanted a
        real campaign, not only reels. We ran all of it, from his story to the ads that put the app on phones.
      </Top>
      <section className="bg-cream py-16 md:py-28"><div className="wrap"><CostBars /></div></section>
      <SevacoFilms />
      <section className="bg-cream py-16 md:py-28">
        <div className="wrap">
          <Numbers
            title="What the ads did"
            rows={[
              ["4,806", "app installs", "From install ads between 1 November and 25 December."],
              ["₹17", "for every 1,000 views", "India's typical Meta rate is over ₹100."],
              ["1.6 lakh", "people reached by one ₹1,966 campaign", "That's 83 people for each rupee."],
              ["22,000+", "people watched to the end", "They finished the reel instead of scrolling past."],
            ]}
          />
          <p className="mt-8 max-w-[44em] text-[17px]">
            Sevaco figures are from Meta Ads Manager, October to December 2026. India rates are from{" "}
            <a className="link" href="https://vmobify.com/blog/app-install-cost-india" target="_blank" rel="noopener noreferrer">this install cost guide</a> and{" "}
            <a className="link" href="https://productgrowth.in/numbers/meta-ads-cpm-india/" target="_blank" rel="noopener noreferrer">this Meta ad rate guide</a>.
          </p>
        </div>
      </section>
      <Made
        items={["Campaign strategy", "Founder story reels", "Campus vox-pop", "Meta ads", "Daily posts", "Push notifications", "Moment-marketing posters", "Mascot design", "Instagram profile refresh", "Motion graphics promo", "Brand Ambassador Program", "Reel contest"]}
        next="Next: how 700+ people signed up for a run"
        nextHref="/dna-run"
      />
    </>
  );
}

// Views per day in thousands, read off the Instagram insights graph, 27 Nov to 26 Dec.
const views = [14, 8, 20, 48, 41, 49, 59, 79, 49, 62, 42, 49, 25, 17, 24, 45, 83, 62, 47, 23, 32, 116, 158, 96, 33, 27, 29, 23, 10, 18];
const RACE = 22; // 19 Dec

function Hype() {
  const max = Math.max(...views);
  const x = ((RACE + 0.5) / views.length) * 100;
  return (
    <section className="bg-black py-16 text-cream md:py-28">
      <div className="wrap">
        <h2 className="h2 max-w-[13em]">The hype peaked on race day</h2>
        <p className="mt-4 max-w-[34em] text-[18px] md:text-xl">Views per day on the run's Instagram. Every reel and post pointed at one morning.</p>
        <div role="img" aria-label="Daily views from 27 November to 26 December, peaking at about 1.6 lakh on race day, 19 December" className="mt-20 md:mt-24">
          <div className="relative flex h-56 items-end gap-[3px] md:h-96 md:gap-2">
            <span className="absolute bottom-full mb-3 -translate-x-1/2 whitespace-nowrap font-display text-[26px] font-black leading-none tracking-[-0.03em] text-honey md:text-[40px]" style={{ left: `${x}%` }}>
              1.6 lakh views
            </span>
            {views.map((v, i) => (
              <div key={i} className={`flex-1 ${i === RACE ? "bg-honey" : "bg-cream/45"}`} style={{ height: `${(v / max) * 100}%` }} />
            ))}
          </div>
          <div className="relative mt-3 h-7 text-[17px]">
            <span className="absolute left-0">27 Nov</span>
            <span className="absolute -translate-x-1/2 whitespace-nowrap font-semibold text-honey" style={{ left: `${x}%` }}>19 Dec</span>
            <span className="absolute right-0 hidden sm:block">26 Dec</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dna() {
  return (
    <>
      <Top line1="₹4,364 on ads." line2="700+ people signed up.">
        DNA Run for Glory had a date in Margao, a sign-up form and 134 Instagram followers. We made it the morning people
        didn't want to miss, with reels, daily posts and creators all building to 19 December.
      </Top>
      <Hype />
      <section className="bg-cream py-16 md:py-28">
        <div className="wrap">
          <Numbers
            title="What 30 days did"
            rows={[
              ["13.6 lakh", "views", "1,63,748 different people watched."],
              ["88%", "of those views came without ads", "At least. The rest came from two small ad campaigns."],
              ["₹6", "in ads for each registration", "₹4,364 across 700+ sign-ups."],
              ["13,000", "profile visits", "And 2,700 taps on the registration link."],
              ["632", "followers, up from 134", "In one month."],
            ]}
          />
          <p className="mt-8 max-w-[44em] text-[17px]">Views, visits, taps and followers are from Instagram insights, 27 November to 26 December 2026. Ad spend is from Meta Ads Manager.</p>
        </div>
      </section>
      <Made
        items={["Hype reels", "Daily posts", "Stories", "Influencer collabs", "Meta ads", "Info posters", "Sponsor offers", "Race-day coverage"]}
        next="Next: how Sevaco got 4,806 installs"
        nextHref="/sevaco"
      />
    </>
  );
}

export function CasePage({ which }: { which: CaseKey }) {
  return (
    <>
      <Header />
      <main>{which === "sevaco" ? <Sevaco /> : <Dna />}</main>
      <Contact />
    </>
  );
}

import { Header } from "./components/Header";
import { Films } from "./components/Films";
import { Plans } from "./components/Plans";
import { Contact } from "./components/Contact";
import { WHATSAPP } from "./lib/contact";

/* What went in, what came out. Ad figures: Meta Ads Manager, pulled 27 Dec 2026. Registrations: Edibee's count. */
const results = [
  { client: "Sevaco", about: "Task app from Goa", href: "/sevaco", spent: "₹18,000", got: "4,806 app installs", note: "₹3.75 each. Most apps in India pay ₹20 or more." },
  { client: "DNA Run for Glory", about: "Running event, Margao", href: "/dna-run", spent: "₹4,364", got: "700+ registrations", note: "13.6 lakh views in 30 days, at least 88% of them without ads." },
  { client: "Our own reel", about: "@edibee.media", spent: "₹74", got: "41,552 people", note: "We test on ourselves before we spend yours." },
];

const services = [
  ["Make the content", "Reels, films, podcasts, motion graphics, photography and daily posts."],
  ["Run the ads", "Meta ads that bring installs, sign-ups and visits, not only views."],
  ["Plan the campaign", "The story, the calendar, the influencers and the launch, in one plan."],
  ["Show you the numbers", "Your own login to see spend, results and reports without asking us."],
];

function Hero() {
  return (
    <section id="top" className="bg-honey">
      <div className="wrap grid gap-x-12 pt-7 md:pt-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-end">
        <div className="lg:pb-22">
          <h1 className="font-display font-black leading-[0.95] tracking-[-0.045em]" style={{ fontSize: "clamp(46px, 7.3vw, 106px)" }}>
            ₹4,364 on ads.
            <br />
            700+ people signed up.
          </h1>
          <p className="mt-6 max-w-[33em] text-[18px] font-medium leading-[1.45] md:mt-9 md:text-[21px]">
            That was a run in Margao whose Instagram had 134 followers a month earlier. We're Edibee, your creative
            growth partner in Goa. We make the reels, run the ads and show you what each rupee brought back.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 md:mt-9">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn w-full py-[18px] text-[19px] sm:hidden">WhatsApp us</a>
            <a href="#contact" className="btn hidden px-[30px] py-[18px] text-[19px] sm:inline-block">Tell us about your business</a>
            <a href="#results" className="link py-2.5 text-[19px] font-semibold">See the results</a>
          </div>
        </div>
        <div className="mt-20 grid grid-cols-2 items-end gap-2.5 sm:mx-auto sm:w-[480px] md:gap-4 lg:mx-0 lg:mt-24 lg:w-full">
          <img src="/work/work-summer.jpg" alt="Street reel by Edibee, a man talking to camera with the word STOP over him" className="aspect-[9/13] w-full object-cover object-top" />
          <div className="relative">
            <img src="/bee.webp" width="1012" height="924" alt="" className="bee-float absolute bottom-[calc(100%-10px)] right-2 z-10 h-auto w-[84px] md:right-3 md:w-32" />
            <video src="/work/work-sevaco-hero.mp4" poster="/work/work-sevaco-hero.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Sevaco founder reel by Edibee" className="block aspect-[9/16] w-full bg-black object-cover object-top" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="results" className="bg-cream py-16 md:py-28">
      <div className="wrap">
        <h2 className="h2 max-w-[14em]">What went in, what came out</h2>
        <p className="mt-5 max-w-[42em] text-[18px] md:text-xl">Spend and installs are from Meta Ads Manager. Views are from Instagram insights.</p>
        <div role="table" aria-label="Ad money in and result out, by client" className="mt-9 md:mt-14">
          <div role="row" className="hidden grid-cols-[1.25fr_1fr_2.75fr] gap-6 border-b-[3px] border-black pb-3.5 text-[17px] font-medium md:grid">
            <span role="columnheader">Client</span>
            <span role="columnheader">Ad money in</span>
            <span role="columnheader">Result out</span>
          </div>
          <div className="border-t-[3px] border-black md:border-t-0" role="rowgroup">
            {results.map((r) => (
              <div role="row" key={r.client} className="grid grid-cols-[1fr_auto] gap-x-6 border-b border-black py-6 last:border-b-0 md:grid-cols-[1.25fr_1fr_2.75fr] md:py-8">
                <div role="rowheader">
                  <p className="text-[19px] font-semibold md:text-[22px]">{r.client}</p>
                  <p className="text-[17px]">{r.about}</p>
                </div>
                <p role="cell" className="text-right font-display text-[22px] font-extrabold leading-tight md:text-left md:text-[32px]">
                  {r.spent}
                </p>
                <div role="cell" className="col-span-2 mt-4 md:col-span-1 md:-mt-2">
                  <p className="font-display font-black leading-[0.95] tracking-[-0.04em] text-indigo" style={{ fontSize: "clamp(42px, 5.3vw, 76px)" }}>
                    {r.got}
                  </p>
                  <p className="mt-3 text-[17px] md:text-lg">{r.note}</p>
                  {r.href && (
                    <a href={r.href} className="link mt-1 inline-block py-2 text-[17px] font-semibold md:text-lg">
                      How we did it<span className="sr-only"> for {r.client}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-honey py-16 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="h2">What we do for you</h2>
        <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2 md:gap-y-10">
          {services.map(([t, d]) => (
            <div key={t}>
              <h3 className="text-[23px] font-semibold leading-tight md:text-[25px]">{t}</h3>
              <p className="mt-2 text-[18px]">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* One real review, big. More can be collected at /feedback. */
function Review() {
  return (
    <section aria-label="Client review" className="bg-indigo py-16 text-cream md:py-26">
      <figure className="wrap">
        <blockquote className="max-w-[22em] text-pretty font-display font-extrabold leading-[1.14] tracking-[-0.025em]" style={{ fontSize: "clamp(28px, 3.7vw, 54px)" }}>
          “I must say they are commendable and did an amazing job! I am very much satisfied… Indeed looking forward to
          future projects.”
        </blockquote>
        <figcaption className="mt-7 flex items-center gap-4 text-xl font-medium">
          <img src="/testimonials/samruddhi.jpg" alt="" loading="lazy" className="h-14 w-14 rounded-full object-cover" />
          Samruddhi, client
        </figcaption>
      </figure>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Results />
        <Films />
        <Services />
        <Review />
        <Plans />
      </main>
      <Contact />
    </>
  );
}

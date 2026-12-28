import { useEffect, useRef, useState } from "react";

import { films, type Film } from "../lib/films";

/* Loads only when it comes near the screen, plays silently while visible, and a tap turns the sound on. */
export function FilmTile({ film, sound, onSound, className }: { film: Film; sound: boolean; onSound: (on: boolean) => void; className: string }) {
  const box = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const load = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), load.disconnect()), { rootMargin: "150px" });
    load.observe(el);
    return () => load.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current!;
    if (!near) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const play = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) {
        v.pause();
        if (!v.muted) onSound(false);
      } else if (!still) v.play().catch(() => {});
    }, { threshold: 0.4 });
    play.observe(v);
    return () => play.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near]);

  useEffect(() => {
    if (video.current) video.current.muted = !sound;
  }, [sound]);

  return (
    <figure className="shrink-0 snap-start">
      <button
        ref={box}
        type="button"
        aria-pressed={sound}
        aria-label={`${film.name}, ${film.kind}. ${sound ? "Turn sound off" : "Play with sound"}`}
        onClick={() => {
          const v = video.current!;
          if (!sound) {
            v.muted = false;
            v.currentTime = 0;
            v.play().catch(() => {});
          }
          onSound(!sound);
        }}
        className={`relative block cursor-pointer overflow-hidden bg-black ${className}`}
      >
        <video ref={video} src={near ? `/work/work-${film.file}.mp4` : undefined} poster={`/work/work-${film.file}.jpg`} loop muted playsInline preload="none" className="h-full w-full object-cover" />
        <span className={`absolute bottom-3 left-3 rounded-lg px-3 py-1.5 text-[15px] font-semibold ${sound ? "bg-honey text-black" : "bg-black/80 text-white"}`}>
          {sound ? "Sound on" : "Play with sound"}
        </span>
      </button>
      <figcaption className="pt-3.5 text-[17px] md:text-lg">
        <strong className="font-semibold">{film.name}</strong>, {film.kind}
      </figcaption>
    </figure>
  );
}

export function Films() {
  const [on, setOn] = useState<string | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const move = (dir: number) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.7, behavior: "smooth" });
  return (
    <section id="work" className="bg-black py-16 text-cream md:py-28">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <div>
          <h2 className="h2">Watch the work</h2>
          <p className="mt-4 max-w-[28em] text-[17px] md:text-[19px]">Reels, event films and ads by our own team. Tap any film to hear it.</p>
        </div>
        <div className="hidden gap-3 md:flex">
          <button type="button" onClick={() => move(-1)} className="cursor-pointer rounded-lg border-2 border-cream px-5 py-3 font-semibold hover:bg-cream hover:text-black">Back</button>
          <button type="button" onClick={() => move(1)} className="cursor-pointer rounded-lg border-2 border-cream px-5 py-3 font-semibold hover:bg-cream hover:text-black">More films</button>
        </div>
      </div>
      <div ref={strip} tabIndex={0} role="group" aria-label="Films, scroll sideways for more" className="film-strip mt-9 flex gap-1.5 overflow-x-auto md:mt-13">
        {films.map((f) => (
          <FilmTile key={f.file} film={f} sound={on === f.file} onSound={(s) => setOn(s ? f.file : null)} className={`h-[400px] md:h-[440px] ${f.wide ? "w-[82vw] max-w-[640px] md:w-[640px]" : "w-[225px] md:w-[248px]"}`} />
        ))}
      </div>
    </section>
  );
}

import { useState } from "react";
import { Wordmark } from "./Wordmark";
import { WHATSAPP } from "../lib/contact";

const DASHBOARD = "https://edibeeos.vercel.app";
const links = [
  { label: "Results", href: "/#results" },
  { label: "Work", href: "/#work" },
  { label: "Plans", href: "/#plans" },
  { label: "Client login", href: DASHBOARD },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-20 bg-honey">
      <div className="wrap flex items-center gap-x-9 py-4 md:py-7">
        <a href="/" aria-label="ediBee, home" className="mr-auto py-2 font-king-rounded text-[30px] leading-none tracking-[-0.03em] md:text-[34px]">
          <Wordmark />
        </a>
        <nav aria-label="Main" className="hidden gap-8 text-[17px] font-medium md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="py-2.5 underline-offset-[7px] hover:underline hover:decoration-2">
              {l.label}
            </a>
          ))}
        </nav>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn hidden px-[22px] py-[13px] text-[17px] md:inline-block">
          WhatsApp us
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="phone-menu"
          onClick={() => setOpen(!open)}
          data-testid="nav-menu-trigger"
          className="min-h-11 py-2 text-[17px] font-semibold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="phone-menu" aria-label="Menu" className="wrap border-t-[3px] border-black pb-6 pt-2 md:hidden">
          {[...links, { label: "Contact", href: "#contact" }].map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block border-b border-black py-4 font-display text-[28px] font-extrabold leading-tight tracking-[-0.02em]">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

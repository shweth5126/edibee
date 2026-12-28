import { useState } from "react";
import { WEB3FORMS_KEY } from "../lib/web3forms";
import { EMAIL, INSTAGRAM, PHONE, WHATSAPP } from "../lib/contact";

const BUSINESSES = ["Cafe or restaurant", "Shop or showroom", "Gym or fitness", "Salon or beauty", "Real estate", "Startup or app", "Creator or personal brand", "Event", "Other"];
const BUDGETS = ["₹30,000 to ₹50,000", "₹50,000 to ₹1 lakh", "Above ₹1 lakh", "One-off project", "Not sure yet"];

export function Contact() {
  return (
    <footer id="contact" className="bg-honey pb-10 pt-20 md:pt-28">
      <div className="wrap grid gap-14 md:grid-cols-2 md:gap-24">
        <div>
          <h2 className="font-display font-black leading-[0.96] tracking-[-0.045em]" style={{ fontSize: "clamp(44px, 6vw, 88px)" }}>
            Tell us about your business
          </h2>
          <p className="mt-7 max-w-[26em] text-[19px] leading-[1.45] md:text-xl">
            We'll reply on WhatsApp within 24 hours with what we'd do first.
          </p>
          <ul className="mt-6 text-[19px] font-semibold md:text-xl">
            <li><a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="link inline-block py-1.5">Message us on WhatsApp</a></li>
            <li><a href={`tel:${PHONE.tel}`} className="link inline-block py-1.5">{PHONE.display}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="link inline-block py-1.5">{EMAIL}</a></li>
            <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="link inline-block py-1.5">@edibee.media</a></li>
          </ul>
        </div>
        <Form />
      </div>
      <div className="wrap mt-20 md:mt-28">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t-[3px] border-black pt-5 text-[17px]">
          <span className="py-1">© {new Date().getFullYear()} Edibee Media, Goa</span>
          <span className="flex gap-8">
            <a href="/feedback" className="link py-1">Leave a review</a>
            <a href="/privacy" className="link py-1">Privacy policy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

const empty = { name: "", phone: "", business: "", budget: "", message: "" };
type State = "idle" | "sending" | "sent" | "error";

function Form() {
  const [f, setF] = useState(empty);
  const [bot, setBot] = useState(""); // honeypot
  const [state, setState] = useState<State>("idle");
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending" || bot) return;
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New project enquiry${f.name ? ` — ${f.name}` : ""}`,
          from_name: "Edibee website",
          name: f.name,
          whatsapp: f.phone,
          business: f.business || "Not given",
          budget: f.budget || "Not given",
          message: f.message,
        }),
      });
      if (!(await res.json()).success) throw new Error();
      setF(empty);
      setState("sent");
    } catch {
      setState("error");
    }
  };

  if (state === "sent")
    return (
      <div role="status" className="self-start border-[3px] border-black bg-white p-7 md:p-9">
        <p className="font-display text-[32px] font-black leading-none tracking-[-0.03em]">Sent. We've got it.</p>
        <p className="mt-3 text-[19px]">Look out for a WhatsApp message from {PHONE.display}.</p>
      </div>
    );

  return (
    <form onSubmit={submit} data-testid="footer-contact-form" className="flex flex-col gap-5">
      <label className="field">
        Your name
        <input type="text" autoComplete="name" required value={f.name} onChange={set("name")} data-testid="footer-name" />
      </label>
      <label className="field">
        WhatsApp number
        <input
          type="tel"
          autoComplete="tel"
          required
          value={f.phone}
          onChange={(e) => {
            const v = e.target.value;
            e.target.setCustomValidity(v && v.replace(/\D/g, "").length < 10 ? "Enter a number with at least 10 digits" : "");
            set("phone")(e);
          }}
          data-testid="footer-phone-input"
        />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field">
          Type of business
          <select value={f.business} onChange={set("business")} data-testid="footer-business">
            <option value="">Choose one</option>
            {BUSINESSES.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="field">
          Monthly budget
          <select value={f.budget} onChange={set("budget")} data-testid="footer-budget">
            <option value="">Choose one</option>
            {BUDGETS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label className="field">
        What do you need? (optional)
        <textarea rows={3} value={f.message} onChange={set("message")} data-testid="footer-message" />
      </label>
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" value={bot} onChange={(e) => setBot(e.target.value)} className="hidden" aria-hidden="true" />
      <button type="submit" disabled={state === "sending"} data-testid="footer-submit" className="btn w-full py-5 text-xl disabled:opacity-70">
        {state === "sending" ? "Sending" : "Send to Edibee"}
      </button>
      {state === "error" && (
        <p role="alert" className="text-[17px] font-semibold">
          That didn't send. Try again, or <a href={WHATSAPP} className="link">message us on WhatsApp</a>.
        </p>
      )}
    </form>
  );
}

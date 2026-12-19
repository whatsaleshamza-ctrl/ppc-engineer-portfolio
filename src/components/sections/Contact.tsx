"use client";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { stage } from "@/lib/stage";
import { Magnetic } from "@/components/ui/Magnetic";
import { ScrollLink } from "@/components/ui/SmoothScroll";

const { contact, social } = site;
const goals = ["More qualified leads", "Scaling ad spend", "Fixing tracking", "Better landing pages", "Something else"];

/** Uses whichever channel is configured, and the confirmed Instagram account until then. */
const channel = contact.email
  ? { kind: "email" as const, label: "Send by email" }
  : contact.whatsapp
    ? { kind: "whatsapp" as const, label: "Send on WhatsApp" }
    : { kind: "instagram" as const, label: "Copy and open Instagram" };

function Brief() {
  const [note, setNote] = useState("");
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      `Hi Hamza, I’m ${f.get("name")}${f.get("business") ? ` from ${f.get("business")}` : ""}.`,
      f.getAll("goal").length ? `What I need help with: ${f.getAll("goal").join(", ")}.` : "",
      String(f.get("message") ?? ""),
    ].filter(Boolean).join("\n\n");
    if (channel.kind === "email") {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Growth enquiry")}&body=${encodeURIComponent(text)}`;
      setNote("Your email app should open with the message filled in.");
    } else if (channel.kind === "whatsapp") {
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setNote("WhatsApp should open with the message filled in.");
    } else {
      // Copy first: the page loses clipboard access once the new tab takes focus
      const copied = await navigator.clipboard.writeText(text).then(() => true, () => false);
      setNote(copied
        ? "Message copied. Paste it into a direct message to @theppcengineer."
        : "Couldn’t copy the message. Please send it as a direct message to @theppcengineer.");
      window.open(social.instagram, "_blank", "noopener");
    }
  };
  return (
    <form onSubmit={submit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block font-semibold">Your name<input className="field font-normal" name="name" required autoComplete="name" /></label>
        <label className="block font-semibold">Business (optional)<input className="field font-normal" name="business" autoComplete="organization" /></label>
      </div>
      <fieldset>
        <legend className="mb-4 font-semibold">What do you need help with?</legend>
        <div className="flex flex-wrap gap-2.5">
          {goals.map((g) => (
            <label key={g} className="cursor-pointer rounded-[3px] border-2 border-navy px-4 py-2.5 font-semibold transition-colors has-checked:bg-navy has-checked:text-yellow has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-navy">
              <input type="checkbox" name="goal" value={g} className="sr-only" />{g}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block font-semibold">What’s the growth challenge?<textarea className="field resize-none font-normal" name="message" rows={4} required placeholder="Where things are now, and where you want them" /></label>
      <div className="flex flex-wrap items-center gap-5">
        <Magnetic><button className="btn btn-navy"><span>{channel.label}</span><ArrowRight size={20} aria-hidden /></button></Magnetic>
        <p role="status" className="max-w-xs font-semibold">{note}</p>
      </div>
    </form>
  );
}

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const ask = SplitText.create(".ask", { type: "words,chars", mask: "words" });
      ask.masks.forEach((m) => m.classList.add("kinetic-mask"));
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".pin", start: "top top", end: "bottom bottom", scrub: 0.4 },
        defaults: { ease: "none" },
      });
      tl.from(ask.chars, { yPercent: 115, rotate: 8, stagger: 0.004, duration: 0.13, ease: "power3.out" }, 0)
        .to(".ask", { "--w": 108, duration: 0.36 }, 0)
        .to(ask.chars, { yPercent: -115, stagger: 0.004, duration: 0.1, ease: "power2.in" }, 0.27)
        // Growth takes over the frame, from the centre of the output gear
        .fromTo(".flood", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(78% at 50% 50%)", duration: 0.36, ease: "power2.in" }, 0.42)
        .fromTo(".answer", { scale: 0.55, "--w": 66 }, { scale: 1, "--w": 112, duration: 0.42, ease: "power2.out" }, 0.48)
        .fromTo(".answer-foot", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" }, 0.8)
        .set({}, {}, 1.05);
      ScrollTrigger.create({ trigger: ref.current, start: "top bottom", end: "bottom bottom", onUpdate: (s) => { stage.contact = s.progress; } });
      ScrollTrigger.create({ trigger: ref.current, start: "top bottom", end: "bottom top", onToggle: (s) => { stage.scene = s.isActive ? "contact" : "hero"; } });
      return () => { stage.contact = 0; ask.revert(); };
    });
  }, { scope: ref });

  return (
    <>
      <section ref={ref} className="front" aria-labelledby="contact-title">
        <h2 id="contact-title" className="sr-only">Have a growth challenge? Let’s engineer the solution.</h2>
        <div className="pin" style={{ "--len": "2300px" } as React.CSSProperties}><div className="scene motion-reduce:!py-0">
          <div className="motion-only gutter absolute inset-0 flex flex-col justify-center narrow:justify-start narrow:pt-28" aria-hidden>
            <p className="ask type-mega whitespace-nowrap !text-[clamp(2.7rem,8.6vw,10rem)]" style={{ "--w": 70 } as React.CSSProperties}>Have a<br />growth<br />challenge?</p>
          </div>
          <div className="flood gutter grid place-items-center bg-yellow text-center text-navy motion-safe:absolute motion-safe:inset-0 motion-reduce:py-28">
            <div>
              <p className="answer type-mega mx-auto max-w-[11ch] narrow:!text-[13vw]" style={{ "--w": 112 } as React.CSSProperties} aria-hidden>Let’s engineer the solution.</p>
              <div className="answer-foot mt-10 flex flex-wrap justify-center gap-3">
                <Magnetic><ScrollLink to="contact" className="btn btn-navy"><span>Start a Conversation</span><ArrowRight size={20} aria-hidden /></ScrollLink></Magnetic>
                <Magnetic>
                  <a href={social.linkedin ?? social.instagram} target="_blank" rel="noreferrer" className="btn btn-line on-light"><span>{social.linkedin ? "Connect on LinkedIn" : "Connect on Instagram"}</span></a>
                </Magnetic>
              </div>
            </div>
          </div>
        </div></div>
      </section>

      <section id="contact" data-opaque className="front bg-yellow text-navy outline-none [&_:focus-visible]:outline-navy" aria-label="Start a conversation">
        <div className="gutter grid gap-16 pb-24 pt-28 wide:pt-36 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="type-voice max-w-[19ch] text-[clamp(1.9rem,3.3vw,3.2rem)]">Whether you’re looking to generate more qualified leads, scale your advertising or build a stronger performance marketing system, let’s talk.</p>
            <p className="mt-6 max-w-[26rem] text-lg font-semibold">The first consultation is free. We’ll look at where you are, what you need and how I’d approach it. No pressure, no jargon.</p>
            <ul className="mt-10 space-y-3 text-lg font-semibold">
              {contact.booking && <li><a className="link" href={contact.booking} target="_blank" rel="noreferrer">Book a call</a></li>}
              {contact.email && <li><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {contact.whatsapp && <li><a className="link" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></li>}
              {social.linkedin && <li><a className="link" href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
              <li><a className="link inline-flex items-center gap-1.5" href={social.instagram} target="_blank" rel="noreferrer">@theppcengineer on Instagram<ArrowUpRight size={18} aria-hidden /></a></li>
              <li><a className="link inline-flex items-center gap-1.5" href={social.youtube} target="_blank" rel="noreferrer">The Hamza Yaqoob Show on YouTube<ArrowUpRight size={18} aria-hidden /></a></li>
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7"><Brief /></div>
        </div>
        <footer className="gutter">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-navy py-7 font-semibold">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <ScrollLink to="home" className="link">Back to top</ScrollLink>
          </div>
        </footer>
      </section>
    </>
  );
}

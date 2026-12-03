"use client";

import { FormEvent, useState } from "react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SOCIAL_LINKS } from "@/lib/social-links";

const EMAIL = "coreframeagency@gmail.com";
const instagram = SOCIAL_LINKS.find((l) => l.label === "INSTAGRAM")?.href ?? "https://instagram.com/coreframe.agency";
const facebook = SOCIAL_LINKS.find((l) => l.label === "FACEBOOK")?.href;

const TILES = [
  {
    id: "email",
    label: "Email",
    value: EMAIL,
    note: "Best for briefs, files and quotes",
    href: `mailto:${EMAIL}`,
    external: false,
    primary: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@coreframe.agency",
    note: "DM us — we reply the same day",
    href: instagram,
    external: true,
    primary: true,
  },
  ...(facebook
    ? [
        {
          id: "facebook",
          label: "Facebook",
          value: "coreframe.agency",
          note: "Message the page",
          href: facebook,
          external: true,
          primary: false,
        },
      ]
    : []),
];

const NEEDS = ["Website", "Web app / portal", "E-commerce", "Internal tool", "Something else"] as const;

type Status = "idle" | "sending" | "sent" | "error";

export function ContactCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState<string>("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState(false);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const valid = name.trim() && emailOk && message.trim();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    if (!valid || status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/api/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType: need || "Not sure yet",
          problem: message.trim(),
          timeline: "Flexible",
          budget: "Not specified",
          referral: "Contact page",
        }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="contact-v2">
      <div className="container">
        <header className="contact-v2__head">
          <p className="work-label">Contact</p>
          <h1 className="contact-v2__title">
            Pick a channel. We&apos;ll take it from there<span className="why__dot">.</span>
          </h1>
        </header>

        <RevealOnScroll stagger className="contact-tiles">
          {TILES.map((tile) => (
            <a
              key={tile.id}
              href={tile.href}
              className={`contact-tile ${tile.primary ? "contact-tile--primary" : ""}`}
              data-cursor="hover"
              {...(tile.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="contact-tile__label">{tile.label}</span>
              <span className="contact-tile__value">{tile.value}</span>
              <span className="contact-tile__note">{tile.note}</span>
              <span className="contact-tile__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </RevealOnScroll>

        <section className="brief" aria-labelledby="brief-title">
          <div className="brief__intro">
            <h2 id="brief-title" className="brief__title">
              Or send a short brief<span className="why__dot">.</span>
            </h2>
            <p className="brief__sub">Three lines is enough. We reply within 24 hours.</p>
          </div>

          {status === "sent" ? (
            <div className="brief__done" role="status">
              <span className="brief__check" aria-hidden="true">
                ✓
              </span>
              <p>Brief received. We&apos;ll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form className="brief__form" onSubmit={handleSubmit} noValidate>
              <div className="brief__row">
                <label className="brief__field">
                  <span>Name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    aria-invalid={touched && !name.trim()}
                  />
                </label>
                <label className="brief__field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    aria-invalid={touched && !emailOk}
                  />
                </label>
              </div>

              <fieldset className="brief__needs">
                <legend>What do you need?</legend>
                <div className="brief__chips">
                  {NEEDS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="brief__chip"
                      aria-pressed={need === item}
                      onClick={() => setNeed(need === item ? "" : item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="brief__field">
                <span>What are you trying to solve?</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={touched && !message.trim()}
                />
              </label>

              <div className="brief__actions">
                <button type="submit" className="brief__submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send brief →"}
                </button>
                {touched && !valid ? (
                  <p className="brief__error" role="alert">
                    Add your name, a valid email and a line about the project.
                  </p>
                ) : null}
                {status === "error" ? (
                  <p className="brief__error" role="alert">
                    That didn&apos;t send. Email us at {EMAIL} instead.
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

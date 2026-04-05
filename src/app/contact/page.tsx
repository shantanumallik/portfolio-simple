"use client";
import { useState, FormEvent } from "react";

const socials = [
  { label: "GitHub", href: "https://github.com/shantanumallik" },
  { label: "LinkedIn", href: "https://linkedin.com/in/shantanumallik" },
  { label: "Email", href: "mailto:me@shantanumallik.com" },
];

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name") as string;
    const email = fd.get("email") as string;
    const subject = (fd.get("subject") as string) || name;
    const message = fd.get("message") as string;

    // Open native mail client — simple portfolio needs no backend
    const mailto = `mailto:me@shantanumallik.com?subject=${encodeURIComponent(
      `Portfolio: ${subject}`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    window.location.href = mailto;
    setTimeout(() => setStatus("sent"), 500);
  }

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <p
          className="font-mono text-xs tracking-widest uppercase mb-4"
          style={{ color: "var(--muted)" }}
        >
          Let&apos;s talk
        </p>
        <h1
          className="font-black tracking-tighter mb-4"
          style={{ fontSize: "clamp(3rem, 9vw, 7rem)", color: "var(--primary)" }}
        >
          Get in touch.
        </h1>
        <p className="text-lg mb-20 max-w-lg" style={{ color: "var(--secondary)" }}>
          Have a project in mind, a job opportunity, or just want to say hello?
          I&apos;d love to hear from you.
        </p>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            {status === "sent" ? (
              <div className="py-16">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-6"
                  style={{ background: "rgba(249,115,22,0.12)", color: "var(--accent)" }}
                >
                  ✓
                </div>
                <h2
                  className="font-bold text-2xl mb-2"
                  style={{ color: "var(--primary)" }}
                >
                  Message opened!
                </h2>
                <p className="text-sm mb-6" style={{ color: "var(--secondary)" }}>
                  Your mail client should have opened. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition-colors"
                  style={{ background: "var(--accent)", color: "#000" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="grid gap-2">
                    <label
                      className="font-mono text-xs uppercase tracking-widest"
                      style={{ color: "var(--muted)" }}
                    >
                      Name *
                    </label>
                    <input
                      name="name"
                      required
                      placeholder="Your name"
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none border transition-colors"
                      style={{
                        background: "var(--surface)",
                        borderColor: "var(--border)",
                        color: "var(--primary)",
                      }}
                    />
                  </div>
                  <div className="grid gap-2">
                    <label
                      className="font-mono text-xs uppercase tracking-widest"
                      style={{ color: "var(--muted)" }}
                    >
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@email.com"
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none border transition-colors"
                      style={{
                        background: "var(--surface)",
                        borderColor: "var(--border)",
                        color: "var(--primary)",
                      }}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <label
                    className="font-mono text-xs uppercase tracking-widest"
                    style={{ color: "var(--muted)" }}
                  >
                    Subject
                  </label>
                  <input
                    name="subject"
                    placeholder="What's this about?"
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none border transition-colors"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                      color: "var(--primary)",
                    }}
                  />
                </div>

                <div className="grid gap-2">
                  <label
                    className="font-mono text-xs uppercase tracking-widest"
                    style={{ color: "var(--muted)" }}
                  >
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell me about your project or idea..."
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none border transition-colors resize-none"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                      color: "var(--primary)",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="px-8 py-4 rounded-full text-sm font-bold transition-colors disabled:opacity-60"
                  style={{ background: "var(--accent)", color: "#000" }}
                >
                  {status === "sending" ? "Opening mail client…" : "Send Message →"}
                </button>
              </form>
            )}
          </div>

          {/* Info column */}
          <div className="grid gap-10 content-start">
            {/* Direct email */}
            <div>
              <p
                className="font-mono text-xs uppercase tracking-widest mb-4"
                style={{ color: "var(--muted)" }}
              >
                Direct Contact
              </p>
              <a
                href="mailto:me@shantanumallik.com"
                className="text-xl font-semibold transition-colors"
                style={{ color: "var(--primary)" }}
              >
                me@shantanumallik.com
              </a>
            </div>

            {/* Social links */}
            <div>
              <p
                className="font-mono text-xs uppercase tracking-widest mb-4"
                style={{ color: "var(--muted)" }}
              >
                Online
              </p>
              <div className="grid gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl border transition-colors"
                    style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                  >
                    <span className="text-sm" style={{ color: "var(--primary)" }}>
                      {s.label}
                    </span>
                    <span style={{ color: "var(--muted)" }}>↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div>
              <p
                className="font-mono text-xs uppercase tracking-widest mb-4"
                style={{ color: "var(--muted)" }}
              >
                Availability
              </p>
              <div className="flex items-center gap-3">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: "#22c55e", boxShadow: "0 0 8px #22c55e" }}
                />
                <p className="text-sm" style={{ color: "var(--secondary)" }}>
                  Open to new opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

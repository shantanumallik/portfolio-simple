import Link from "next/link";
import Marquee from "@/components/Marquee";

const stats = [
  { value: "3+", label: "Years in engineering" },
  { value: "10+", label: "Projects shipped" },
  { value: "2×", label: "Stacks mastered" },
  { value: "☀", label: "Clean energy focus" },
];

const featuredProjects = [
  {
    title: "Portfolio v3 — Next.js",
    description:
      "Full-stack portfolio with Next.js 15 App Router, Prisma ORM, NextAuth v5, a complete admin CMS, Resend transactional email, and Google reCAPTCHA v2.",
    tech: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL"],
    href: "https://github.com/shantanumallik/portfolio-next",
    big: true,
  },
  {
    title: "Portfolio v2 — Flask",
    description:
      "Python/Flask portfolio with admin panel, honeypot + timing bot protection, and full SQLAlchemy content management.",
    tech: ["Python", "Flask", "PostgreSQL"],
    href: "https://github.com/shantanumallik/portfolio",
    big: false,
  },
  {
    title: "Solar PV Analysis",
    description:
      "Internal engineering tooling for PV system performance modelling, yield analysis, and financial projection.",
    tech: ["Python", "NumPy", "Pandas"],
    href: "#",
    big: false,
  },
];

const experience = [
  {
    role: "PV Engineer",
    company: "Ciena",
    period: "2024 – Present",
    type: "Full-time",
  },
  {
    role: "Engineering Intern",
    company: "Ciena",
    period: "2023 – 2024",
    type: "Internship → Full-time",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-screen flex items-center pt-14">
        <div className="max-w-6xl mx-auto px-6 w-full py-32">
          <p
            className="font-mono text-xs tracking-[0.35em] uppercase mb-8"
            style={{ color: "var(--accent)" }}
          >
            PV Engineer · Software Developer
          </p>

          <h1
            className="font-black leading-[0.88] tracking-tighter mb-10"
            style={{ fontSize: "clamp(5rem, 14vw, 13rem)", color: "var(--primary)" }}
          >
            Shantanu
            <br />
            Mallik
          </h1>

          <p className="text-xl leading-relaxed max-w-xl mb-12" style={{ color: "var(--secondary)" }}>
            I design solar energy systems and build the software that powers
            them. Currently at{" "}
            <span style={{ color: "var(--primary)" }}>Ciena</span>.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/work"
              className="px-8 py-3.5 rounded-full text-sm font-bold transition-colors"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              See My Work →
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full text-sm font-semibold border transition-colors"
              style={{ borderColor: "var(--border)", color: "var(--secondary)" }}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <Marquee />

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border"
            style={{ borderColor: "var(--border)", background: "var(--border)" }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="text-center py-12 px-6"
                style={{ background: "var(--surface)" }}
              >
                <p
                  className="font-black mb-2 leading-none"
                  style={{ fontSize: "clamp(2.5rem,5vw,4rem)", color: "var(--primary)" }}
                >
                  {s.value}
                </p>
                <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline justify-between mb-12 gap-4 flex-wrap">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase mb-3" style={{ color: "var(--muted)" }}>
                Selected Work
              </p>
              <h2
                className="font-black text-4xl md:text-5xl tracking-tighter"
                style={{ color: "var(--primary)" }}
              >
                Things I&apos;ve built.
              </h2>
            </div>
            <Link href="/work" className="text-sm transition-colors" style={{ color: "var(--secondary)" }}>
              All projects →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            {featuredProjects.map((p) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block p-6 rounded-2xl border transition-all duration-200 ${p.big ? "md:col-span-2" : ""}`}
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              >
                <div className="flex items-start justify-between mb-4">
                  <p className="font-semibold text-lg" style={{ color: "var(--primary)" }}>
                    {p.title}
                  </p>
                  <span className="text-xl shrink-0" style={{ color: "var(--muted)" }}>↗</span>
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--secondary)" }}>
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded-full border"
                      style={{ borderColor: "var(--border)", color: "var(--muted)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="font-mono text-xs tracking-widest uppercase mb-12" style={{ color: "var(--muted)" }}>
            Experience
          </p>
          <div className="grid gap-3">
            {experience.map((e, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl border"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-5">
                  <span className="font-mono text-xs w-5 text-right shrink-0" style={{ color: "var(--muted)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-semibold" style={{ color: "var(--primary)" }}>{e.role}</p>
                    <p className="text-sm" style={{ color: "var(--secondary)" }}>{e.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 sm:text-right pl-10 sm:pl-0">
                  <span
                    className="font-mono text-xs px-2.5 py-1 rounded-full border"
                    style={{ borderColor: "var(--border)", color: "var(--muted)" }}
                  >
                    {e.type}
                  </span>
                  <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>{e.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-mono text-xs tracking-[0.3em] uppercase mb-8" style={{ color: "var(--muted)" }}>
            Let&apos;s work together
          </p>
          <h2
            className="font-black leading-[0.9] tracking-tighter mb-10"
            style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", color: "var(--primary)" }}
          >
            Got a project
            <br />
            in mind?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-base font-bold transition-colors"
            style={{ background: "var(--accent)", color: "#000" }}
          >
            Start a conversation →
          </Link>
        </div>
      </section>
    </>
  );
}

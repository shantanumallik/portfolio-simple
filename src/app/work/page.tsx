const projects = [
  {
    title: "Portfolio v3 — Next.js",
    year: "2026",
    status: "Live",
    description:
      "Full-stack portfolio with Next.js 15 App Router, Prisma ORM, NextAuth v5, a complete admin CMS panel for editing all content, Resend transactional email, Google reCAPTCHA v2, and Neon Postgres.",
    tech: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "NextAuth v5", "Resend"],
    href: "https://github.com/shantanumallik/portfolio-next",
  },
  {
    title: "Portfolio v2 — Flask",
    year: "2025",
    status: "Live",
    description:
      "Python/Flask portfolio with SQLAlchemy ORM, a full admin panel, honeypot + timing-based bot protection, Google reCAPTCHA v2, Resend email, and Render deployment.",
    tech: ["Python 3", "Flask", "SQLAlchemy", "PostgreSQL", "Render"],
    href: "https://github.com/shantanumallik/portfolio",
  },
  {
    title: "Portfolio v1 — Simple",
    year: "2026",
    status: "This site",
    description:
      "A clean, high-impact static portfolio built in the style of bold SaaS landing pages. No database, no admin — just fast, pure Next.js with a marquee, bento grid, and orange solar accent.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS"],
    href: "https://github.com/shantanumallik/portfolio-simple",
  },
  {
    title: "Solar PV Analysis Tool",
    year: "2024",
    status: "Internal",
    description:
      "Engineering tooling for utility-scale PV system analysis: performance modelling, annual energy yield, PR calculations, and financial projection with adjustable degradation curves.",
    tech: ["Python", "NumPy", "Pandas", "Matplotlib"],
    href: "#",
  },
  {
    title: "Spam-Proof Contact System",
    year: "2026",
    status: "Shipped",
    description:
      "Multi-layer contact protection combining Google reCAPTCHA v2, honeypot fields, and submission timing analysis. Integrated into both Flask and Next.js portfolios with Resend delivery.",
    tech: ["Flask", "Next.js", "Resend API", "reCAPTCHA v2"],
    href: "#",
  },
];

export default function WorkPage() {
  return (
    <section className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <p
          className="font-mono text-xs tracking-widest uppercase mb-4"
          style={{ color: "var(--muted)" }}
        >
          All Work
        </p>
        <h1
          className="font-black tracking-tighter mb-4"
          style={{ fontSize: "clamp(3rem, 9vw, 7rem)", color: "var(--primary)" }}
        >
          Projects.
        </h1>
        <p className="text-lg mb-20" style={{ color: "var(--secondary)" }}>
          {projects.length} projects — engineering, software, and everything in between.
        </p>

        <div className="grid gap-3">
          {projects.map((p, i) => (
            <a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col md:flex-row md:items-start gap-6 p-6 rounded-2xl border transition-all duration-200"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
            >
              {/* Index */}
              <span
                className="font-mono text-xs shrink-0 pt-0.5 w-6"
                style={{ color: "var(--muted)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <p className="font-semibold" style={{ color: "var(--primary)" }}>
                    {p.title}
                  </p>
                  <span
                    className="font-mono text-xs px-2 py-0.5 rounded-full border"
                    style={{ borderColor: "var(--border)", color: "var(--muted)" }}
                  >
                    {p.status}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--secondary)" }}>
                  {p.description}
                </p>
              </div>

              {/* Meta */}
              <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                  {p.year}
                </span>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {p.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2 py-1 rounded-full border"
                      style={{ borderColor: "var(--border)", color: "var(--muted)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span
                  className="text-lg transition-colors"
                  style={{ color: "var(--muted)" }}
                >
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

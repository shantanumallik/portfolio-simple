"use client";
export default function Footer() {
  return (
    <footer
      className="border-t py-8 px-6"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
          © 2026 Shantanu Mallik — Built with Next.js
        </p>
        <div className="flex gap-6">
          {[
            { label: "GitHub", href: "https://github.com/shantanumallik" },
            { label: "LinkedIn", href: "https://linkedin.com/in/shantanumallik" },
            { label: "Email", href: "mailto:me@shantanumallik.com" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="font-mono text-xs transition-colors"
              style={{ color: "var(--muted)" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--muted)")}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        borderColor: "var(--border)",
        background: "rgba(5,5,8,0.85)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-mono text-sm tracking-tight transition-colors"
          style={{ color: "var(--primary)" }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--accent)")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--primary)")}
        >
          SM
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm transition-colors"
              style={{ color: pathname === l.href ? "var(--primary)" : "var(--secondary)" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="px-4 py-1.5 rounded-full text-sm font-semibold transition-colors"
            style={{ background: "var(--accent)", color: "#000" }}
          >
            Hire Me
          </Link>
        </nav>
      </div>
    </header>
  );
}

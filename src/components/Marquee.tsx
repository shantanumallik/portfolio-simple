const skills = [
  "Python",
  "TypeScript",
  "React",
  "Next.js 15",
  "Flask",
  "PostgreSQL",
  "Tailwind CSS",
  "Prisma ORM",
  "SQLAlchemy",
  "AWS",
  "Git",
  "NumPy",
  "Pandas",
  "Solar PV",
  "AutoCAD",
  "REST APIs",
  "Node.js",
  "Docker",
];

export default function Marquee() {
  // Double the list for a seamless loop
  const items = [...skills, ...skills];

  return (
    <div
      className="relative overflow-hidden py-5 border-y"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Fade edges */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, var(--bg), transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, var(--bg), transparent)" }}
      />

      <div className="flex gap-10 animate-marquee whitespace-nowrap w-max">
        {items.map((skill, i) => (
          <span
            key={i}
            className="text-sm font-mono flex items-center gap-2.5"
            style={{ color: "var(--muted)" }}
          >
            <span style={{ color: "var(--accent)", fontSize: "0.5rem" }}>◆</span>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

const groups = [
  {
    label: "Backend",
    color: "bg-mint",
    items: ["Node.js", "Express.js", "REST APIs", "Cloud SDK integration", "Server-Sent Events"],
  },
  {
    label: "Frontend",
    color: "bg-coral",
    items: ["React", "TypeScript", "JavaScript", "Next.js", "Redux Toolkit"],
  },
  {
    label: "Databases",
    color: "bg-amber",
    items: ["MySQL", "MongoDB"],
  },
  {
    label: "AI & retrieval",
    color: "bg-indigo text-white",
    items: ["Python", "LangChain", "RAG", "ChromaDB"],
  },
  {
    label: "Authentication & access",
    color: "bg-coral",
    items: ["JWT", "RBAC"],
  },
  {
    label: "Testing & delivery",
    color: "bg-mint",
    items: ["Jest", "React Testing Library", "Git", "CI/CD"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <span className="tag-chip bg-mint text-ink">&lt;Skills /&gt;</span>
      <h2 className="mt-6 font-display text-3xl font-semibold text-ink md:text-4xl">
        Toolbox
      </h2>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {groups.map(({ label, color, items }) => (
          <div key={label}>
            <h3 className={`tag-chip ${color}`}>{label}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border-2 border-ink bg-surface px-3 py-1.5 font-mono text-sm text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

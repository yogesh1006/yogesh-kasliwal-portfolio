const stats = [
  { value: "6", label: "years in software development" },
  { value: "40%", label: "frontend performance improvement" },
  { value: "90+", label: "Lighthouse performance & a11y score" },
  { value: "30%", label: "faster cross-team delivery" },
];

export default function Stats() {
  return (
    <section className="border-y-2 border-ink bg-ink">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 text-white md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-3xl font-semibold text-amber md:text-4xl">
              {s.value}
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wide text-white/70">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

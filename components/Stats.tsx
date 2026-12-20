const stats = [
  { value: "40%", label: "Frontend performance gain", detail: "Code splitting and memoization" },
  { value: "30%", label: "Development efficiency gain", detail: "Shared hooks and UI patterns" },
  { value: "30 days", label: "Backup rotation cycle", detail: "Automated with scheduled jobs" },
  { value: "85%", label: "Test coverage", detail: "Jest and React Testing Library at Capgemini" },
];

export default function Stats() {
  return (
    <section aria-label="Engineering highlights" className="border-y-2 border-ink bg-ink">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 text-white md:grid-cols-4">
        {stats.map(({ value, label, detail }) => (
          <div key={label} className="flex flex-col">
            <dt className="mt-2 font-display font-semibold">{label}</dt>
            <dd className="order-first font-display text-3xl font-semibold text-amber md:text-4xl">
              {value}
            </dd>
            <dd className="mt-1 text-sm text-white/75">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

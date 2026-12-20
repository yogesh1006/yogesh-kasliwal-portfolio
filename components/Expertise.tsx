const areas = [
  {
    title: "Enterprise applications",
    color: "bg-coral",
    icon: "M3 4h18v16H3z M3 9h18 M10 9v11",
    text: "I bring cloud resources and network devices into one dashboard so operations teams can check inventory and status across environments.",
  },
  {
    title: "Backend API optimization",
    color: "bg-amber",
    icon: "M3 18a10 10 0 1 1 18 0 M12 14l5-6 M10 16h4",
    text: "I cache repeated reads, batch requests and limit traffic to slow services. I use MySQL transactions to keep related updates consistent.",
  },
  {
    title: "Cloud SDKs & external APIs",
    color: "bg-mint",
    icon: "M7 19h11a4 4 0 0 0 0-8 7 7 0 0 0-13.5-1A4.6 4.6 0 0 0 7 19Z",
    text: "I use cloud SDKs to retrieve resource data. My Express endpoints give React components a consistent way to request it.",
  },
  {
    title: "Real-time communication",
    color: "bg-mint",
    icon: "M2 12h5l3-8 4 16 3-8h5",
    text: "I stream backup download progress from Node.js to React with Server-Sent Events so users can follow a long-running operation without refreshing the page.",
  },
  {
    title: "Background automation",
    color: "bg-coral",
    icon: "M12 3a9 9 0 1 1-9 9 9 9 0 0 1 9-9 M12 7v5l4 2",
    text: "I use cron jobs to rotate device backups every 30 days and refresh database tables weekly. Each task runs on its own schedule.",
  },
  {
    title: "Reusable frontend architecture",
    color: "bg-amber",
    icon: "M3 4h18v16H3z M3 9h18 M3 14h18 M9 9v11 M15 9v11",
    text: "I co-developed shared AG Grid components in React and TypeScript so teams can support new resource views without rebuilding table logic.",
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="mx-auto max-w-6xl px-6 pt-20">
      <span className="tag-chip bg-amber">&lt;Expertise /&gt;</span>
      <h2 className="mt-6 font-display text-3xl font-semibold md:text-4xl">
        Engineering expertise
      </h2>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map(({ title, color, icon, text }) => (
          <li key={title} className="rounded-xl2 border-2 border-ink bg-surface p-6 shadow-tag">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
              className={`h-10 w-10 rounded-lg border-2 border-ink p-1.5 ${color}`}>
              <path d={icon} />
            </svg>
            <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const profile = {
  company: "Accenture",
  position: "Senior Analyst",
  location: "Pune, India",
  frontend: "React.js, TypeScript",
  backend: "Node.js, Express.js",
  databases: "MySQL, MongoDB",
};

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <span className="tag-chip bg-mint">Senior Full Stack Engineer</span>
          <h1 className="mt-6 font-display text-5xl font-bold tracking-tight md:text-6xl">
            Yogesh Kasliwal
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            I have <strong className="text-ink">6.5+ years of experience</strong>{" "}
            building enterprise applications. I own features from API design
            through release and production support.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            I build Node.js services that handle slow external APIs, automate
            recurring work and stream live updates to reusable React interfaces.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="tag-chip bg-coral">See projects</a>
            <a href="#experience" className="tag-chip bg-white">View experience</a>
            <a href="https://github.com/yogesh1006" target="_blank" rel="noreferrer" className="tag-chip bg-white">GitHub ↗</a>
          </div>
        </div>
        <div className="min-w-0 rounded-xl2 border-2 border-ink bg-ink p-5 font-mono text-sm text-white shadow-card lg:p-8">
          <div aria-hidden="true" className="mb-5 flex gap-2">
            <span className="h-3 w-3 rounded-full bg-coral" />
            <span className="h-3 w-3 rounded-full bg-amber" />
            <span className="h-3 w-3 rounded-full bg-mint" />
          </div>
          <code className="block leading-7">
            <span className="text-mint">const</span> engineer = {"{"}
            {Object.entries(profile).map(([key, value]) => (
              <span key={key} className="block pl-4">
                {key}: <span className="text-amber">&quot;{value}&quot;</span>,
              </span>
            ))}
            {"};"}
          </code>
        </div>
      </div>
    </section>
  );
}

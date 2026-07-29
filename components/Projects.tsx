const projects = [
	{
		name: "Project name #1",
		color: "bg-coral",
		textColor: "text-ink",
		description:
			"Replace with a one-line summary: what the project does and who it's for.",
		stack: ["React", "TypeScript", "Redux Toolkit"],
		live: "#",
		code: "#",
	},
	{
		name: "Project name #2",
		color: "bg-indigo",
		textColor: "text-ink",
		description:
			"Replace with a one-line summary: what the project does and who it's for.",
		stack: ["Next.js", "Node.js", "MongoDB"],
		live: "#",
		code: "#",
	},
	{
		name: "Project name #3",
		color: "bg-amber",
		textColor: "text-ink",
		description:
			"Replace with a one-line summary: what the project does and who it's for.",
		stack: ["React", "Jest", "RTL"],
		live: "#",
		code: "#",
	},
];

export default function Projects() {
	return (
		<section id="projects" className="mx-auto max-w-6xl px-6 py-20">
			<span className="tag-chip bg-coral text-ink">&lt;Projects /&gt;</span>
			<h2 className="mt-6 font-display text-3xl font-semibold text-ink md:text-4xl">
				Selected work
			</h2>
			<p className="mt-3 max-w-xl font-body text-muted">
				These are placeholder cards — swap in your real projects (name,
				description, tech, and links) in{" "}
				<code className="rounded bg-line px-1.5 py-0.5 font-mono text-sm text-ink">
					components/Projects.tsx
				</code>
				.
			</p>

			<div className="mt-10 grid gap-6 md:grid-cols-3">
				{projects.map((p) => (
					<article
						key={p.name}
						className="flex flex-col rounded-xl2 border-2 border-ink bg-surface p-6 shadow-card"
					>
						<span className={`tag-chip w-fit ${p.color} ${p.textColor}`}>
							{p.name}
						</span>
						<p className="mt-4 flex-1 font-body text-[15px] leading-relaxed text-ink/90">
							{p.description}
						</p>
						<div className="mt-4 flex flex-wrap gap-2">
							{p.stack.map((s) => (
								<span
									key={s}
									className="rounded-md border border-ink/20 bg-bg px-2 py-1 font-mono text-xs text-muted"
								>
									{s}
								</span>
							))}
						</div>
						<div className="mt-6 flex gap-4 font-mono text-sm">
							<a
								href={p.live}
								className="text-indigo underline-offset-4 hover:underline"
							>
								Live ↗
							</a>
							<a
								href={p.code}
								className="text-ink underline-offset-4 hover:underline"
							>
								Code ↗
							</a>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

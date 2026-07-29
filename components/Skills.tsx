const groups = [
	{
		label: "Languages & Frameworks",
		color: "bg-coral text-ink",
		items: [
			"JavaScript (ES6+)",
			"TypeScript",
			"HTML5",
			"CSS3",
			"React.js",
			"Redux Toolkit",
			"Context API",
			"Node.js",
			"Express",
			"REST APIs",
		],
	},
	{
		label: "Databases",
		color: "bg-indigo text-ink",
		items: ["MongoDB", "MySQL"],
	},
	{
		label: "Testing",
		color: "bg-amber text-ink",
		items: ["Jest", "React Testing Library", "Integration Testing"],
	},
	{
		label: "DevOps & Tools",
		color: "bg-mint text-ink",
		items: ["Git", "GitHub", "Chrome DevTools", "CI/CD", "Docker"],
	},
	{
		label: "AI Skills",
		color: "bg-ink text-ink",
		items: ["AI-assisted development", "Claude", "GitHub Copilot", "LLMs"],
	},
];

export default function Skills() {
	return (
		<section id="skills" className="mx-auto max-w-6xl px-6 py-20">
			<span className="tag-chip bg-mint text-ink">&lt;Skills /&gt;</span>
			<h2 className="mt-6 font-display text-3xl font-semibold text-ink md:text-4xl">
				Toolbox
			</h2>

			<div className="mt-10 space-y-8">
				{groups.map((g) => (
					<div key={g.label}>
						<span className={`tag-chip ${g.color}`}>{g.label}</span>
						<div className="mt-4 flex flex-wrap gap-3">
							{g.items.map((item) => (
								<span
									key={item}
									className="rounded-lg border-2 border-ink bg-surface px-3 py-1.5 font-mono text-sm text-ink"
								>
									{item}
								</span>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}

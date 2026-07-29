const roles = [
	{
		company: "Accenture",
		title: "Senior Analyst",
		dates: "Jul 2024 – Present",
		location: "Pune",
		color: "bg-coral",
		bullets: [
			"Led frontend development for a large-scale enterprise platform spanning event planning, tracking, studio, and activity management, used across multiple business teams.",
			"Built secure, high-performance RBAC-based dashboards, integrating backend entitlements and enforcing access control at route, feature, and component levels.",
			"Designed and maintained a shared component library that improved UI consistency and accelerated development efficiency by 30% across teams.",
			"Developed WCAG 2.1-aligned, responsive React.js applications using modern CSS, Redux, and Context API for seamless cross-browser experiences.",
			"Improved frontend performance by 40% through lazy loading, code splitting, memoization, tree shaking, and Redux/bundle optimization.",
			"Streamlined workflows via modular frontend architecture, CI/CD automation, and unit testing, boosting delivery speed by 30%.",
		],
	},
	{
		company: "Capgemini",
		title: "Professional 1",
		dates: "Nov 2021 – Jul 2024",
		location: "Pune",
		color: "bg-indigo",
		bullets: [
			"Migrated legacy frontend workflows to a modern Atomic design system for high-volume financial transactions using React.js, Redux, and TypeScript.",
			"Developed dynamic, multi-step investment forms with Formik and Yup for validation and a smoother user experience.",
			"Improved UI performance by 35% through lazy loading, code splitting, and optimized rendering — achieving 90%+ Lighthouse scores.",
			"Authored unit and integration test suites with Jest and React Testing Library for 20+ reusable components, raising code coverage by 85%.",
			"Collaborated cross-functionally in an Agile/Scrum environment using Git & Bitbucket across design, backend, and technology teams.",
		],
	},
	{
		company: "Tata Consultancy Services",
		title: "Assistant System Engineer",
		dates: "Nov 2019 – Sep 2021",
		location: "Mumbai",
		color: "bg-mint",
		bullets: [
			"Developed scalable, accessible, and secure web interfaces with a focus on cross-platform consistency.",
			"Managed the full UI testing suite and regression cycles, ensuring high-quality deployments and rapid bug resolution.",
		],
	},
];

export default function Experience() {
	return (
		<section id="experience" className="mx-auto max-w-6xl px-6 py-20">
			<span className="tag-chip bg-indigo text-ink">&lt;Experience /&gt;</span>
			<h2 className="mt-6 font-display text-3xl font-semibold text-ink md:text-4xl">
				Where I&apos;ve built things
			</h2>

			<div className="mt-12 space-y-10">
				{roles.map((r) => (
					<article
						key={r.company}
						className="grid gap-6 rounded-xl2 border-2 border-ink bg-surface p-6 shadow-card md:grid-cols-[220px_1fr] md:p-8"
					>
						<div>
							<span
								className={`tag-chip ${r.color} ${
									r.color === "bg-indigo" ? "text-black" : "text-ink"
								}`}
							>
								{r.dates}
							</span>
							<h3 className="mt-4 font-display text-xl font-semibold text-ink">
								{r.company}
							</h3>
							<p className="font-mono text-sm text-muted">{r.title}</p>
							<p className="font-mono text-xs text-muted">{r.location}</p>
						</div>
						<ul className="space-y-3">
							{r.bullets.map((b, i) => (
								<li
									key={i}
									className="flex gap-3 font-body text-[15px] leading-relaxed text-ink/90"
								>
									<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
									{b}
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</section>
	);
}

const roles = [
	{
		company: "Accenture",
		title: "Senior Analyst",
		dates: "Jul 2024 – Present",
		location: "Pune",
		color: "bg-coral",
		bullets: [
			"Build infrastructure monitoring features across Node.js, Express and React. The dashboard brings virtual machines, load balancers and network device status into one view.",
			"Build REST endpoints that use cloud SDKs to retrieve resource inventory and status. Handle external service errors, cancel requests with AbortController and use parameterized SQL and MySQL transactions for database updates.",
			"Automated backup rotation with scheduled jobs and added live download progress to the dashboard. Co-developed reusable AG Grid components for infrastructure data.",
			"On the event and studio management platform, improved frontend performance by 40% with code splitting, lazy loading and memoization. Reusable components, custom hooks and shared TypeScript types improved development efficiency by 30%.",
			"Implemented role-based access, JWT refresh and automatic session expiry. Review code and investigate production issues with React Profiler and Chrome DevTools.",
		],
	},
	{
		company: "Capgemini",
		title: "Professional",
		dates: "Nov 2021 – Jul 2024",
		location: "Pune",
		color: "bg-indigo",
		bullets: [
			"Used React, TypeScript and Redux to modernize systematic investment plans (SIPs), redemptions and fund switches for ICICI Prudential Mutual Fund.",
			"Applied Atomic Design to build reusable components that kept investment forms consistent across workflows.",
			"Built multi-step forms with Formik and Yup and connected them to REST APIs for onboarding, identity verification (KYC) and transactions.",
			"Improved UI performance by 35% and achieved Lighthouse scores of 90% or higher through lazy loading, code splitting and rendering optimizations.",
			"Wrote unit and integration tests for 20+ reusable components with Jest and React Testing Library, achieving 85% test coverage.",
			"Worked with designers, backend engineers and QA to validate each investment workflow before release.",
		],
	},
	{
		company: "Tata Consultancy Services",
		title: "Assistant System Engineer",
		dates: "Nov 2019 – Sep 2021",
		location: "Mumbai",
		color: "bg-mint",
		bullets: [
			"Built responsive web interfaces with HTML5, CSS3 and JavaScript, focusing on consistent layouts and behavior across browsers.",
			"Tested user flows across browsers, documented UI defects and worked with developers to verify fixes through regression testing.",
			"Validated telecom recharge and discount scenarios in the CRM, using SQL and call detail records (CDRs) to check billing accuracy.",
		],
	},
];

export default function Experience() {
	return (
		<section id="experience" className="mx-auto max-w-6xl px-6 py-20">
			<span className="tag-chip bg-indigo text-white">&lt;Experience /&gt;</span>
			<h2 className="mt-6 font-display text-3xl font-semibold text-ink md:text-4xl">
				Professional experience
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
									r.color === "bg-indigo" ? "text-white" : "text-ink"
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

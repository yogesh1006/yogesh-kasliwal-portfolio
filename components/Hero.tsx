export default function Hero() {
	return (
		<section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
			<div className="grid items-center gap-14 md:grid-cols-2">
				<div>
					<span className="tag-chip bg-mint text-ink">&lt;Hero /&gt;</span>
					<h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-ink md:text-6xl">
						Building enterprise React,
						<br />
						<span className="text-coral">at scale.</span>
					</h1>
					<p className="mt-6 max-w-lg font-body text-lg leading-relaxed text-muted">
						I&apos;m Yogesh Kasliwal, a React.js developer with{" "}
						<strong className="text-ink">5+ years</strong> building large-scale
						enterprise applications and{" "}
						<strong className="text-ink">6 years</strong> in software
						development overall. I turn dense product requirements into fast,
						accessible, and maintainable interfaces &mdash; and I&apos;m
						currently expanding into the MERN stack and AI-assisted development.
					</p>
					<div className="mt-8 flex flex-wrap gap-4">
						<a href="#experience" className="tag-chip bg-coral text-ink">
							View experience
						</a>
						<a href="#projects" className="tag-chip bg-white text-ink">
							See projects
						</a>
						<a
							href="https://github.com/yogesh1006"
							target="_blank"
							rel="noreferrer"
							className="tag-chip bg-white text-ink"
						>
							GitHub ↗
						</a>
					</div>
				</div>

				<div className="rounded-xl2 border-2 border-ink bg-ink p-6 font-mono text-sm text-white shadow-card md:p-7">
					<div className="mb-4 flex gap-2">
						<span className="h-3 w-3 rounded-full bg-coral" />
						<span className="h-3 w-3 rounded-full bg-amber" />
						<span className="h-3 w-3 rounded-full bg-mint" />
					</div>
					<pre className="whitespace-pre-wrap leading-relaxed">
						<span className="text-indigo">const</span> developer
						{" = {"}
						{"\n"}
						{"  "}name:{" "}
						<span className="text-amber">&quot;Yogesh Kasliwal&quot;</span>,
						{"\n"}
						{"  "}role:{" "}
						<span className="text-amber">&quot;React.js Developer&quot;</span>,
						{"\n"}
						{"  "}title:{" "}
						<span className="text-amber">
							&quot;Senior Analyst, Accenture&quot;
						</span>
						,{"\n"}
						{"  "}experience:{" "}
						<span className="text-mint">&quot;6 years&quot;</span>,{"\n"}
						{"  "}stack: [
						<span className="text-coral">
							&quot;React&quot;, &quot;TypeScript&quot;, &quot;Redux
							Toolkit&quot;
						</span>
						],{"\n"}
						{"  "}location:{" "}
						<span className="text-amber">&quot;Pune, India&quot;</span>,{"\n"}
						{"  "}available: <span className="text-mint">true</span>,{"\n"}
						{"};"}
					</pre>
				</div>
			</div>
		</section>
	);
}

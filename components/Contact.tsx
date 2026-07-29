const links = [
	{
		label: "Email",
		value: "yogeshkasliwal707@gmail.com",
		href: "mailto:yogeshkasliwal707@gmail.com",
	},
	{
		label: "LinkedIn",
		value: "linkedin.com/in/yogesh-kasliwal",
		href: "https://linkedin.com/in/yogesh-kasliwal",
	},
	{
		label: "GitHub",
		value: "github.com/yogesh1006",
		href: "https://github.com/yogesh1006",
	},
];

export default function Contact() {
	return (
		<section id="contact" className="border-t-2 border-ink bg-ink">
			<div className="mx-auto max-w-6xl px-6 py-20 text-white">
				<span className="tag-chip bg-white text-ink">&lt;Contact /&gt;</span>
				<h2 className="mt-6 max-w-xl font-display text-3xl font-semibold md:text-4xl">
					Let&apos;s build something fast, accessible, and worth shipping.
				</h2>
				<div className="mt-10 grid gap-4 sm:grid-cols-2">
					{links.map((l) => (
						<a
							key={l.label}
							href={l.href}
							target={l.href.startsWith("http") ? "_blank" : undefined}
							rel="noreferrer"
							className="flex items-center justify-between rounded-xl2 border-2 border-white/20 bg-white/5 px-5 py-4 transition-colors hover:border-amber hover:bg-white/10"
						>
							<span className="font-mono text-xs uppercase tracking-wide text-white/60">
								{l.label}
							</span>
							<span className="font-body text-sm">{l.value}</span>
						</a>
					))}
				</div>
				<p className="mt-14 font-mono text-xs text-white/40">
					© {new Date().getFullYear()} Yogesh Kasliwal. Built with Next.js &
					Tailwind CSS.
				</p>
			</div>
		</section>
	);
}

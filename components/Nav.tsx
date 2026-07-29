const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-mono text-lg font-semibold tracking-tight text-ink"
        >
          <span className="text-indigo">&lt;</span>
          YK
          <span className="text-indigo"> /&gt;</span>
        </a>
        <ul className="hidden items-center gap-8 font-mono text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-ink transition-colors hover:text-coral"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="mailto:yogeshkasliwal707@gmail.com"
          className="tag-chip bg-amber text-ink"
        >
          Say hi
        </a>
      </nav>
    </header>
  );
}

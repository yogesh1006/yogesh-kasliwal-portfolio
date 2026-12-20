const links = [
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#decisions", label: "Decisions" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-3 px-4 py-3 md:px-6 md:py-4">
        <a
          href="#top"
          className="font-mono text-lg font-semibold tracking-tight text-ink"
        >
          <span className="text-indigo">&lt;</span>
          YK
          <span className="text-indigo"> /&gt;</span>
        </a>
        <ul className="order-last grid w-full grid-cols-3 text-center font-mono text-xs md:order-none md:flex md:w-auto md:gap-3 md:text-sm lg:gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block py-1.5 text-ink transition-colors hover:text-coral"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="tag-chip bg-amber text-ink"
        >
          Get in Touch
        </a>
      </nav>
    </header>
  );
}

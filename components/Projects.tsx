const projects = [
  {
    name: "Make My Marriage",
    category: "Wedding planning · In development",
    color: "bg-amber",
    summary: "I’m building a workspace where families can plan a multi-event Indian wedding together, from guest invitations to vendor expenses.",
    details: [
      "Built a modular landing page in Next.js and set up a health endpoint using a Route Handler with separate server-side logic.",
      "Designed a MongoDB data model that keeps each wedding’s records separate and lets guests respond to individual events, such as the ceremony and reception.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB (design)"],
  },
  {
    name: "LLM File Assistant",
    category: "Résumé search & job matching",
    color: "bg-mint",
    summary: "I built a Python assistant that uses retrieval-augmented generation (RAG) to answer questions about résumés and explain matches to job descriptions.",
    details: [
      "Split PDF, DOCX and TXT résumés by section, then used recursive chunking with overlap to preserve context. Stored the text, source metadata and embeddings in ChromaDB.",
      "Used semantic search to retrieve relevant passages and asked the model to cite them. Python calculates match scores so generated explanations don’t change the ranking.",
    ],
    stack: ["Python", "LangChain", "ChromaDB", "MiniLM", "OpenRouter"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <span className="tag-chip bg-coral text-ink">&lt;Projects /&gt;</span>
      <h2 className="mt-6 font-display text-3xl font-semibold md:text-4xl">
        Selected projects
      </h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.name} className="flex flex-col overflow-hidden rounded-xl2 border-2 border-ink bg-surface shadow-card">
            <header className={`${project.color} border-b-2 border-ink p-6`}>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider">{project.category}</p>
              <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">{project.name}</h3>
            </header>
            <div className="flex flex-1 flex-col gap-5 p-6">
              <p className="font-medium leading-relaxed">{project.summary}</p>
              <ul className="list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-muted">
                {project.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2 border-t border-line pt-5">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-md bg-bg px-2.5 py-1 font-mono text-xs">{tech}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const decisions = [
  {
    topic: "Device backups",
    question: "How can users tell whether a download is progressing?",
    choice: "A large backup can take time to download. Once the user starts it, progress updates only need to travel from the server to the browser. I used Server-Sent Events to stream those updates to React.",
    tradeoff: "The server keeps a connection open for the progress stream. In return, the browser can show each update as it arrives without repeatedly asking for status.",
    result: "Users can follow the download from the dashboard without refreshing the page.",
  },
  {
    topic: "Backend performance",
    question: "How often should a dashboard query a slow device?",
    choice: "I cache responses so repeated reads can reuse recent data. I also group requests into batches and use rate limits to control traffic to external services.",
    tradeoff: "A cached response can miss a recent change. I’d allow a longer refresh interval for inventory than for device health, where stale data could hide an outage.",
  },
  {
    topic: "Performance",
    question: "Which work can the browser skip?",
    choice: "At Accenture, I split the frontend into smaller bundles and loaded code on demand. I also used memoization to avoid repeating work when inputs stayed the same.",
    tradeoff: "Deferring code can make the first visit to a feature slower. I’d check that interaction alongside initial load time before moving more code out of the main bundle.",
    result: "40% improvement in frontend performance at Accenture.",
  },
  {
    topic: "Reusable React components",
    question: "What should teams share across features?",
    choice: "I used custom React hooks to share logic across features and TypeScript generics to let components work with different data types.",
    tradeoff: "A shared hook saves repeated work, but a change can affect every feature that uses it. I’d keep rules specific to one workflow local and share only the behavior other workflows need.",
    result: "30% improvement in development efficiency at Accenture.",
  },
  {
    topic: "LLM File Assistant",
    question: "Does five years of experience mean five years using Python?",
    choice: "A résumé might list Python under Skills and five years under Experience. I split the résumé by section before breaking long sections into chunks of up to 600 characters, with a target overlap of 100. Each passage keeps its source and section so the model can cite the evidence for a claim.",
    tradeoff: "Overlap can preserve a sentence across a split, but it can also return similar excerpts. The prompt asks the model to flag missing evidence when the retrieved text doesn’t establish how long someone used a skill.",
  },
  {
    topic: "Make My Marriage",
    question: "What if a guest attends only the reception?",
    choice: "I designed a separate MongoDB collection for RSVPs. A unique index on wedding, guest and event allows one current response per invitation to an event. A missing response means the guest hasn’t replied yet.",
    tradeoff: "The guest list needs an extra lookup to show attendance. In exchange, organizers can count responses for each event without scanning every guest’s full schedule.",
    proposed: true,
  },
];

export default function Decisions() {
  return (
    <section id="decisions" className="border-y-2 border-ink bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1fr_2fr]">
        <div>
          <span className="tag-chip bg-mint text-ink">&lt;Decisions /&gt;</span>
          <h2 className="mt-6 font-display text-3xl font-semibold md:text-4xl">
            Engineering decisions
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-white/75">
            How I balance data freshness, response time and the cost of sharing code.
          </p>
        </div>
        <div className="space-y-4">
          {decisions.map(({ topic, question, choice, tradeoff, result, proposed }, index) => (
            <details key={question} open={index === 0}
              className="group rounded-xl2 border-2 border-white/25 open:border-mint">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl2 p-5 hover:bg-white/5 focus-visible:outline-amber [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-mono text-xs uppercase tracking-wide text-mint">
                    {topic}{proposed && " · Design proposal"}
                  </span>
                  <span className="mt-2 block font-display text-xl font-semibold">{question}</span>
                </span>
                <span aria-hidden="true" className="font-mono text-2xl text-amber group-open:rotate-45">+</span>
              </summary>
              <div className="space-y-4 px-5 pb-6 text-[15px] leading-relaxed text-white/90">
                <p>{choice}</p>
                <div>
                  <h3 className="mb-1 font-semibold text-white">Trade-off</h3>
                  <p>{tradeoff}</p>
                </div>
                {result && <p className="border-t border-white/20 pt-4 font-semibold text-amber">{result}</p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

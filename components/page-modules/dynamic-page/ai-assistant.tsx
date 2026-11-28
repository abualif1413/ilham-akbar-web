const answers: Record<string, string> = {
  "How did you approach Micro-Frontend architecture at Streamotion?":
    "At Streamotion / Foxtel (2023–2026), we used Webpack Module Federation to split the monolithic React storefront into domain-owned remotes (Playback, Discovery, Account). Shared design tokens and strict contract tests kept deployments independent while lifting mobile Core Web Vitals above 90.",
  "What drove the 97% WCAG accessibility remediation?":
    "We audited core streaming and checkout journeys against WCAG 2.1 AA, replacing custom non-semantic controls with accessible primitives, enforcing keyboard focus-traps in modals, and integrating automated axe-core checks into CI.",
  "Which production AI workflows have you shipped?":
    "I architected a multi-tenant AI workflow studio in Next.js and Node.js featuring streaming LLM responses, citation-grounded retrieval, and role-based guardrails for enterprise product teams.",
};

const starterQuestions = Object.keys(answers);

export default function AIAssistant() {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-margin pt-[112px]">
      <div className="flex flex-col gap-space-lg rounded-xl border border-outline-variant bg-surface-container-low p-space-lg md:p-space-xl">
        <div className="flex flex-col gap-space-xs">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            Ask About My Experience
          </h2>
          <p className="max-w-[65ch] font-body-md text-body-md text-on-surface-variant">
            Query my background, architectural decisions, and tech stack
            directly—grounded strictly in my verified work history.
          </p>
        </div>
        <form
          className="flex flex-col gap-space-sm sm:flex-row"
          id="ai-career-form"
        >
          <input
            className="flex-1 rounded-lg border border-outline-variant bg-surface px-space-md py-3 font-body-md text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant/70 focus:border-primary-container focus:outline-none"
            id="ai-career-input"
            placeholder="e.g., How did you approach Micro-Frontend architecture at Streamotion?"
            type="text"
          />
          <button
            className="whitespace-nowrap rounded-lg bg-on-surface px-space-lg py-3 font-label-md text-label-md text-surface transition-colors hover:bg-primary-container"
            type="submit"
          >
            Ask AI
          </button>
        </form>
        <div className="flex flex-wrap items-center gap-space-sm">
          {starterQuestions.map((starter) => (
            <button
              className="rounded-lg border border-outline-variant bg-surface px-3 py-1.5 text-left font-label-md text-label-md text-on-surface-variant transition-colors hover:border-on-surface hover:text-primary-container"
              key={starter}
              type="button"
            >
              {starter}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

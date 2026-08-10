import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function InsightsPage() {
  const insights = [
    {
      category: "AI Strategy",
      title: "Why AI Projects Fail Before the First Model Is Built",
      description:
        "Why successful AI initiatives begin with business problem definition, stakeholder alignment, data, governance, and measurable outcomes.",
    },
    {
      category: "AI Strategy",
      title: "The Five Foundations of AI Project Inception",
      description:
        "A practical business-first framework covering the foundations organizations should consider before AI development begins.",
    },
    {
      category: "AI Governance",
      title: "AI Governance Begins Before Development",
      description:
        "Responsible AI requires governance, accountability, controls, and risk management throughout the lifecycle—not only after deployment.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#102A43] text-white">
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          Insights
        </p>

        <h1 className="mt-5 max-w-5xl text-5xl font-semibold sm:text-6xl">
          Perspectives on AI,
          <span className="block text-slate-200">
            governance, data, and transformation.
          </span>
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-200">
          Practical thinking on how organizations can identify the right
          business problems, adopt AI responsibly, and turn emerging technology
          into measurable business value.
        </p>
      </section>

      {/* Insight Articles */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {insights.map((insight) => (
              <article
                key={insight.title}
                className="flex min-h-[360px] flex-col rounded-2xl border border-white/15 bg-[#1C456E] p-8 transition hover:bg-[#24547F]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
                  {insight.category}
                </p>

                <h2 className="mt-6 text-2xl font-semibold leading-8">
                  {insight.title}
                </h2>

                <p className="mt-5 leading-7 text-slate-200">
                  {insight.description}
                </p>

                <p className="mt-auto pt-10 text-sm font-semibold text-sky-300">
                  Coming soon →
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
              What We Explore
            </p>

            <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
              Business-first thinking
              <span className="block text-slate-200">
                for an AI-enabled world.
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "AI Strategy",
              "Responsible AI",
              "AI Governance",
              "Business Transformation",
              "Enterprise Data",
              "AI Use Cases",
              "AI Agents",
              "Agentic Workflows",
              "Operating Models",
              "Emerging Technology",
            ].map((topic) => (
              <div
                key={topic}
                className="rounded-lg border border-white/15 bg-[#173A5E] px-5 py-4 text-slate-200"
              >
                {topic}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />

      <Footer />
    </main>
  );
}

function Contact() {
  return (
    <section className="border-t border-white/15 bg-[#173A5E] px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          Start a Conversation
        </p>

        <h2 className="mt-5 max-w-3xl text-4xl font-semibold sm:text-5xl">
          Interested in discussing
          <span className="block text-slate-200">
            one of these topics?
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
          Whether you are exploring AI strategy, governance, enterprise data,
          AI agents, or business transformation, we would be pleased to discuss
          the opportunity.
        </p>

        <a
          href="mailto:contact@prajnaadvisory.com"
          className="mt-8 inline-flex rounded-md bg-sky-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
        >
          Start a Conversation
        </a>
      </div>
    </section>
  );
}
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AISolutionsPage() {
  const approach = [
    {
      number: "01",
      title: "Business Problem",
      text: "Define the problem, strategic objective, pain points, expected value, and measures of success.",
    },
    {
      number: "02",
      title: "Stakeholders & Process",
      text: "Understand the people, workflows, decisions, and processes involved and gather input from those who will govern, build, use, or be affected by the solution.",
    },
    {
      number: "03",
      title: "Data & Technology",
      text: "Assess data availability, quality, architecture, systems, integrations, and technology options.",
    },
    {
      number: "04",
      title: "Governance & Controls",
      text: "Identify risks and establish appropriate accountability, policies, controls, monitoring, and responsible AI guardrails.",
    },
    {
      number: "05",
      title: "Value & Execution",
      text: "Define the target solution, roadmap, delivery model, adoption approach, and measures required to create sustainable business value.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#102A43] text-white">
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          AI Solutions & Approach
        </p>

        <h1 className="mt-5 max-w-5xl text-5xl font-semibold sm:text-6xl">
          AI should begin with
          <span className="block text-slate-200">
            a business problem—not a model.
          </span>
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-200">
          We help organizations identify where AI can create meaningful value
          and translate those opportunities into practical, governed,
          enterprise-ready solutions.
        </p>
      </section>

      {/* Approach */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
            Our Approach
          </p>

          <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
            {approach.map((item) => (
              <div
                key={item.number}
                className="grid gap-6 py-8 lg:grid-cols-[100px_240px_1fr]"
              >
                <div className="text-sm font-semibold text-sky-300">
                  {item.number}
                </div>

                <h2 className="text-xl font-semibold">{item.title}</h2>

                <p className="leading-8 text-slate-200">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Capabilities */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          AI Capabilities
        </p>

        <h2 className="mt-5 max-w-4xl text-4xl font-semibold sm:text-5xl">
          Practical AI solutions
          <span className="block text-slate-200">
            designed around real business needs.
          </span>
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Generative AI",
              text: "Apply large language models and generative AI capabilities to knowledge, content, analysis, and business workflows.",
            },
            {
              title: "Retrieval-Augmented Generation",
              text: "Connect AI applications to trusted enterprise information so responses can be grounded in relevant organizational knowledge.",
            },
            {
              title: "AI Copilots",
              text: "Design AI assistants that support employees with research, analysis, document interpretation, and decision support.",
            },
            {
              title: "AI Agents",
              text: "Design AI agents capable of reasoning across tasks, using tools, accessing systems, and taking defined actions within appropriate controls.",
            },
            {
              title: "Agentic Workflows",
              text: "Orchestrate AI agents, business rules, systems, and human approvals to automate multi-step enterprise workflows.",
            },
            {
              title: "AI Prototyping",
              text: "Develop focused proofs of concept and prototypes to validate business value, usability, feasibility, and governance requirements.",
            },
          ].map((capability) => (
            <div
              key={capability.title}
              className="rounded-2xl border border-white/15 bg-[#173A5E] p-7 transition hover:bg-[#1C456E]"
            >
              <h3 className="text-xl font-semibold">{capability.title}</h3>

              <p className="mt-4 leading-7 text-slate-200">
                {capability.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Example Solution */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
            Example Solution
          </p>

          <div className="mt-10 grid gap-12 rounded-3xl border border-white/15 bg-[#1C456E] p-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold">Enterprise AI Copilot</h2>

              <p className="mt-6 text-lg leading-8 text-slate-200">
                A retrieval-augmented AI assistant designed to help users
                search, interpret, compare, and summarize complex enterprise
                policies, procedures, knowledge, and regulatory documents with
                source citations and governance controls.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                "Retrieval-Augmented Generation",
                "Semantic Search",
                "Source Citations",
                "Governance Controls",
                "Document Intelligence",
                "Workflow Assistance",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/15 bg-white/5 p-4 text-sm text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Adoption */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <h2 className="max-w-4xl text-4xl font-semibold sm:text-5xl">
          From experimentation
          <span className="block text-slate-200">
            to enterprise adoption.
          </span>
        </h2>

        <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-200">
          AI value does not come from the model alone. Sustainable adoption
          requires business alignment, reliable data, appropriate controls,
          usable workflows, stakeholder adoption, system integration, and
          measurable outcomes.
        </p>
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
          Have an AI opportunity
          <span className="block text-slate-200">
            worth exploring?
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
          We can help assess the business problem, AI opportunity, governance,
          data, technology, agents, workflows, and path to implementation.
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
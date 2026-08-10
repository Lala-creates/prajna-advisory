import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const services = [
    {
      title: "AI Strategy & Opportunity Discovery",
      description:
        "Identify business problems where AI can create meaningful value and build a prioritized roadmap.",
    },
    {
      title: "AI Governance & Responsible AI",
      description:
        "Establish practical governance, accountability, controls, and lifecycle oversight for enterprise AI.",
    },
    {
      title: "AI Solutions, Agents & Prototyping",
      description:
        "Translate business use cases into practical GenAI, RAG, AI copilot, AI agent, and agentic workflow solutions.",
    },
    {
      title: "Business & Process Transformation",
      description:
        "Redesign processes, workflows, operating models, and capabilities around business and technology change.",
    },
    {
      title: "Enterprise Data Strategy",
      description:
        "Strengthen data governance, quality, lineage, and information flows to support transformation and AI.",
    },
    {
      title: "Industry & Business Advisory",
      description:
        "Apply deep transformation expertise to complex business, operating, technology, data, and regulatory challenges.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#102A43] text-white">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(56,189,248,0.16),transparent_38%)]" />

        <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center px-6 py-24 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">
          <div className="max-w-4xl">
            <p className="mb-7 text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">
              Business Strategy • AI • Enterprise Transformation
            </p>

            <h1 className="text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-8xl">
              Turning AI into
              <span className="mt-2 block text-slate-200">
                Business Value.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
              Prajna Advisory helps organizations identify the right business
              problems for AI, prioritize high-value opportunities, and turn
              them into practical, governed solutions that deliver measurable
              business outcomes.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/services"
                className="rounded-md bg-sky-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
              >
                Explore Our Services
              </a>

              <a
                href="#contact"
                className="rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
              >
                Start a Conversation
              </a>
            </div>
          </div>

          <div className="mt-16 lg:mt-0 lg:pl-12">
            <div className="border-l border-white/20 pl-8">
              <div className="space-y-10">
                <div>
                  <p className="text-4xl font-semibold">17+</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Years of business, technology, data, and enterprise
                    transformation experience
                  </p>
                </div>

                <div>
                  <p className="text-4xl font-semibold">AI</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Strategy, governance, GenAI, RAG, copilots, AI agents, and
                    agentic workflows
                  </p>
                </div>

                <div>
                  <p className="text-4xl font-semibold">End-to-End</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    From business problem identification to implementation and
                    measurable outcomes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
              Business First
            </p>

            <p className="mt-4 leading-7 text-slate-200">
              Start with the business problem, desired outcome, stakeholders,
              risks, and operating context before selecting technology.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
              Responsible AI
            </p>

            <p className="mt-4 leading-7 text-slate-200">
              Embed governance, accountability, controls, and risk management
              throughout the AI lifecycle.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
              Practical Execution
            </p>

            <p className="mt-4 leading-7 text-slate-200">
              Bridge business and technology to move from strategy and
              experimentation to scalable solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          Our Services
        </p>

        <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl">
          From business problem
          <span className="block text-slate-200">
            to AI-enabled business value.
          </span>
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="bg-[#173A5E] p-8 transition hover:bg-[#24547F]"
            >
              <span className="text-xs tracking-[0.2em] text-slate-300">
                0{index + 1}
              </span>

              <h3 className="mt-10 text-xl font-semibold">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-200">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <a
          href="/services"
          className="mt-10 inline-flex text-sm font-semibold text-sky-300 hover:text-sky-200"
        >
          View all services →
        </a>
      </section>

      {/* About Preview */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
              About Prajna Advisory
            </p>

            <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
              Connecting business strategy,
              <span className="block text-slate-200">
                technology, data, and AI.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-200">
              Prajna Advisory helps organizations navigate complex business,
              technology, data, and AI transformation. We believe successful AI
              adoption begins with understanding the business—not choosing a
              model or technology.
            </p>

            <a
              href="/about"
              className="mt-8 inline-flex text-sm font-semibold text-sky-300 hover:text-sky-200"
            >
              Learn more about Prajna Advisory →
            </a>
          </div>
        </div>
      </section>

      {/* AI Solutions Preview */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
              AI Solutions & Approach
            </p>

            <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
              AI should begin with
              <span className="block text-slate-200">
                a business problem—not a model.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-200">
              We help organizations move from business problem identification
              through opportunity assessment, governance, solution design,
              prototyping, implementation, and measurable value.
            </p>

            <a
              href="/ai-solutions"
              className="mt-8 inline-flex text-sm font-semibold text-sky-300 hover:text-sky-200"
            >
              Explore our AI approach →
            </a>
          </div>
        </div>
      </section>

      {/* Insights Preview */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
            Insights
          </p>

          <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
            Perspectives on AI,
            <span className="block text-slate-200">
              governance, and transformation.
            </span>
          </h2>

          <a
            href="/insights"
            className="mt-8 inline-flex text-sm font-semibold text-sky-300 hover:text-sky-200"
          >
            Explore our insights →
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/15 bg-[linear-gradient(135deg,#1C456E,#173A5E)] px-8 py-16 lg:px-16">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
            Start a Conversation
          </p>

          <h2 className="mt-5 max-w-3xl text-4xl font-semibold sm:text-5xl">
            Where can AI create value
            <span className="block text-slate-200">
              in your organization?
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Whether you are identifying AI opportunities, modernizing business
            processes, improving your data foundation, strengthening
            governance, or tackling enterprise transformation, we would be
            pleased to discuss the opportunity.
          </p>

          <a
            href="mailto:contact@prajnaadvisory.com"
            className="mt-10 inline-flex rounded-md bg-sky-300 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-sky-200"
          >
            contact@prajnaadvisory.com
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
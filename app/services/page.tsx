import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  const services = [
    {
      number: "01",
      title: "AI Strategy & Opportunity Discovery",
      description:
        "Identify business problems where AI can create meaningful value. We help assess opportunities, feasibility, expected outcomes, risks, and organizational readiness to build a prioritized AI roadmap.",
      areas: [
        "AI opportunity identification",
        "Business problem assessment",
        "Use-case prioritization",
        "AI readiness assessment",
        "Business value definition",
        "AI roadmap development",
      ],
    },
    {
      number: "02",
      title: "AI Governance & Responsible AI",
      description:
        "Establish practical governance structures that help organizations adopt AI responsibly while maintaining appropriate accountability, oversight, controls, and risk management.",
      areas: [
        "AI governance frameworks",
        "Roles and accountability",
        "Policies and controls",
        "Risk identification",
        "Lifecycle governance",
        "Responsible AI practices",
      ],
    },
    {
      number: "03",
      title: "AI Solutions, Agents & Prototyping",
      description:
        "Translate business use cases into practical AI solutions and prototypes that demonstrate value before organizations commit to larger-scale implementation.",
      areas: [
        "Generative AI",
        "Retrieval-Augmented Generation",
        "AI copilots",
        "AI agents",
        "Agentic workflows",
        "Proofs of concept",
        "Solution prototyping",
      ],
    },
    {
      number: "04",
      title: "Business & Process Transformation",
      description:
        "Analyze end-to-end processes and operating models to identify inefficiencies, simplify workflows, strengthen controls, and improve business outcomes.",
      areas: [
        "Process analysis",
        "Operating model design",
        "Workflow redesign",
        "Business requirements",
        "Transformation roadmaps",
        "Change enablement",
      ],
    },
    {
      number: "05",
      title: "Enterprise Data Strategy",
      description:
        "Help organizations strengthen the data foundations required for analytics, transformation, automation, and Artificial Intelligence.",
      areas: [
        "Data strategy",
        "Data governance",
        "Data quality",
        "Data lineage",
        "Information flows",
        "AI-ready data foundations",
      ],
    },
    {
      number: "06",
      title: "Industry & Business Advisory",
      description:
        "Apply deep business and transformation expertise to complex operating, technology, data, regulatory, and organizational challenges across industries.",
      areas: [
        "Business transformation",
        "Technology transformation",
        "Risk and controls",
        "Regulatory change",
        "Enterprise delivery",
        "Strategic advisory",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#102A43] text-white">
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          Our Services
        </p>

        <h1 className="mt-5 max-w-5xl text-5xl font-semibold tracking-tight sm:text-6xl">
          Connecting business strategy,
          <span className="block text-slate-200">
            AI, data, and execution.
          </span>
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-200">
          Prajna Advisory helps organizations move from complex business
          challenges to practical solutions by bringing together business
          expertise, Artificial Intelligence, data, governance, technology, and
          execution.
        </p>
      </section>

      {/* Services */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="space-y-6">
            {services.map((service) => (
              <div
                key={service.number}
                className="grid gap-8 rounded-2xl border border-white/15 bg-[#1C456E] p-8 lg:grid-cols-[80px_1fr_1fr]"
              >
                <div className="text-sm font-semibold text-sky-300">
                  {service.number}
                </div>

                <div>
                  <h2 className="text-2xl font-semibold">{service.title}</h2>

                  <p className="mt-5 leading-8 text-slate-200">
                    {service.description}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {service.areas.map((area) => (
                    <div
                      key={area}
                      className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-slate-200"
                    >
                      {area}
                    </div>
                  ))}
                </div>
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
    <section className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/15 bg-[linear-gradient(135deg,#1C456E,#173A5E)] px-8 py-16 lg:px-16">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          Start a Conversation
        </p>

        <h2 className="mt-5 max-w-3xl text-4xl font-semibold sm:text-5xl">
          Have a business challenge
          <span className="block text-slate-200">
            worth exploring?
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
          Let&apos;s discuss how business transformation, data, Artificial
          Intelligence, AI agents, or emerging technology could create value
          for your organization.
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
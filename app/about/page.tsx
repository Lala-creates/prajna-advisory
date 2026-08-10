import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#102A43] text-white">
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          About Prajna Advisory
        </p>

        <h1 className="mt-5 max-w-5xl text-5xl font-semibold sm:text-6xl">
          Connecting business strategy,
          <span className="block text-slate-200">
            technology, data, and AI.
          </span>
        </h1>

        <div className="mt-12 border-l-2 border-sky-300 pl-6">
          <p className="text-xl font-medium">
            Problem → Opportunity → Solution → Business Value
          </p>
        </div>
      </section>

      {/* About */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
              Who We Are
            </p>

            <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">
              Business understanding
              <span className="block text-slate-200">comes first.</span>
            </h2>
          </div>

          <div className="space-y-7 text-lg leading-8 text-slate-200">
            <p>
              Prajna Advisory is a Toronto-based consulting practice helping
              organizations navigate the intersection of business strategy,
              enterprise transformation, data, technology, and Artificial
              Intelligence.
            </p>

            <p>
              We believe successful AI adoption begins with understanding the
              business—not choosing a model or technology.
            </p>

            <p>
              Drawing on more than 17 years of business and technology
              transformation experience, we help organizations identify complex
              business problems, uncover opportunities for AI and technology,
              and translate those opportunities into practical solutions.
            </p>

            <p>
              Our experience spans business transformation, enterprise data,
              operating models, risk and regulatory change, process
              modernization, technology delivery, and large-scale
              organizational transformation, with particularly deep experience
              in financial services.
            </p>

            <p>
              We bring together business expertise, data, technology,
              governance, and execution to help organizations move from problem
              identification to sustainable, measurable business value.
            </p>
          </div>
        </div>
      </section>

      {/* How We Think */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          How We Think
        </p>

        <h2 className="mt-5 max-w-4xl text-4xl font-semibold sm:text-5xl">
          Technology should serve
          <span className="block text-slate-200">
            the business—not the other way around.
          </span>
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            [
              "Business First",
              "Understand the problem, stakeholders, processes, expected outcomes, and business value before selecting technology.",
            ],
            [
              "Responsible Transformation",
              "Consider governance, controls, risk, data, people, and organizational impact throughout the transformation lifecycle.",
            ],
            [
              "Practical Execution",
              "Turn strategy into actionable roadmaps, solutions, operating changes, adoption, and measurable outcomes.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/15 bg-[#173A5E] p-8 transition hover:bg-[#1C456E]"
            >
              <h3 className="text-xl font-semibold">{title}</h3>

              <p className="mt-5 leading-7 text-slate-200">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What We Bring */}
      <section className="border-y border-white/15 bg-[#173A5E]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
                What We Bring
              </p>

              <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
                Experience across
                <span className="block text-slate-200">
                  business and technology.
                </span>
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Business Strategy",
                "Enterprise Transformation",
                "Artificial Intelligence",
                "AI Governance",
                "Enterprise Data",
                "Process Transformation",
                "Technology Delivery",
                "Operating Models",
                "Risk & Controls",
                "Regulatory Change",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/15 bg-white/5 px-5 py-4 text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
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
          Let&apos;s explore
          <span className="block text-slate-200">
            what&apos;s possible.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
          If your organization is exploring AI, transforming business
          processes, strengthening data and governance, or tackling a complex
          technology challenge, we would be pleased to discuss the opportunity.
        </p>

        <a
          href="mailto:contact@prajnaadvisory.com"
          className="mt-8 inline-flex rounded-md bg-sky-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
        >
          contact@prajnaadvisory.com
        </a>
      </div>
    </section>
  );
}
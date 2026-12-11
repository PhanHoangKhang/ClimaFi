
import {
  ArrowRight,
  CloudRain,
  ShieldCheck,
  Calculator,
  FileText,
} from "lucide-react";
import HomeNavbar from "../components/layout/Navbar";
import HomeFooter from "../components/layout/Footer";

const features = [
  {
    number: "01",
    icon: CloudRain,
    title: "Climate Risk Assessment",
    description:
      "Understand flood exposure and identify vulnerabilities across business assets and operations.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Adaptation Solutions",
    description:
      "Explore and compare practical adaptation options based on business needs and estimated costs.",
  },
  {
    number: "03",
    icon: Calculator,
    title: "Financial Simulation",
    description:
      "Evaluate investment costs, expected benefits, ROI, payback period and repayment capacity.",
  },
  {
    number: "04",
    icon: FileText,
    title: "Financing Assessment",
    description:
      "Generate structured financial insights to support climate adaptation financing reviews.",
  },
];

const steps = [
  {
    number: "01",
    title: "Business Profiling",
    description: "Provide business, asset and financial information.",
  },
  {
    number: "02",
    title: "Risk Assessment",
    description: "Identify climate exposure and potential business impacts.",
  },
  {
    number: "03",
    title: "Solution Comparison",
    description: "Explore and compare suitable adaptation options.",
  },
  {
    number: "04",
    title: "Financial Simulation",
    description: "Evaluate investment costs and financial outcomes.",
  },
  {
    number: "05",
    title: "Financing Review",
    description: "Generate an assessment report for review.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-text-primary">
      <HomeNavbar />

      {/* Hero */}
      <section id="home" className="scroll-mt-24 border-b border-border">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-20 lg:px-8 lg:py-24">
          <div className="max-w-xl py-4">
            <p className="text-sm font-semibold tracking-[0.16em] text-brand">CLIMATE RESILIENCE FOR BUSINESS</p>
            <h1 className="mt-6 text-4xl leading-[1.12] font-semibold tracking-tight sm:text-5xl lg:text-[60px]">
              Make climate risk part of your <span className="text-brand">next business decision.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-text-secondary">
              Assess flood risks, compare adaptation options and understand the financial impact before seeking financing.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="/dashboard" className="inline-flex items-center gap-3 rounded-lg bg-text-primary px-6 py-3.5 text-sm font-medium text-white transition hover:bg-text-secondary">
                Get Started <ArrowRight size={17} />
              </a>
              <a href="#features" className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3.5 text-sm font-medium text-text-primary transition hover:border-brand hover:text-brand">
                Explore ClimaFi
              </a>
            </div>
            <p className="mt-7 text-xs leading-6 text-text-muted">For businesses and financial institutions planning for a changing climate.</p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1754060760429-df81eaf6d9e2?auto=format&fit=crop&w=1600&q=85"
              alt="Green terraced fields following the contours of a Vietnamese mountainside"
              className="h-[360px] w-full rounded-card object-cover sm:h-[460px] lg:h-[540px]"
            />
            <div className="absolute bottom-5 left-5 max-w-[300px] rounded-card border border-border bg-white p-5 sm:bottom-8 sm:left-8">
              <p className="text-xs font-semibold tracking-wider text-brand">BUILDING RESILIENCE</p>
              <p className="mt-2 text-lg leading-snug font-semibold">Plan for risk. Invest in adaptation.</p>
              <p className="mt-2 text-sm leading-6 text-text-secondary">Clear insights to help protect the businesses and communities that depend on the land.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-24 border-t border-[#EEEEEE] bg-[#FAFAFA]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-[600px]">
            <p className="text-sm font-semibold tracking-wide text-[#FD8602]">
              CORE CAPABILITIES
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              What ClimaFi Does
            </h2>
            <p className="mt-4 leading-7 text-[#666666]">
              A connected workflow that links climate risk assessment with
              financial analysis.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.number}
                  className="rounded-xl border border-[#EAEAEA] bg-white p-6 transition hover:-translate-y-1 hover:border-[#F4C18F]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-secondary text-brand">
                      <Icon size={21} />
                    </div>
                    <span className="text-sm font-medium text-[#BBBBBB]">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-base font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#777777]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-t border-[#EEEEEE]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-[600px]">
            <p className="text-sm font-semibold tracking-wide text-[#FD8602]">
              WORKFLOW
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 leading-7 text-[#666666]">
              From business information to a structured financing assessment.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF1E2] text-sm font-semibold text-[#C76800]">
                  {step.number}
                </div>

                {index !== steps.length - 1 && (
                  <div className="absolute top-5 left-12 hidden h-px w-[calc(100%-24px)] bg-[#E5E5E5] lg:block" />
                )}

                <h3 className="mt-5 text-base font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#777777]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / audience */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-[#EEEEEE] bg-[#FAFAFA]"
      >
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-20 md:grid-cols-2 md:items-center lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#FD8602]">
              ABOUT CLIMAFI
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              Connecting Climate Risk with Financial Decisions.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-[#666666]">
              ClimaFi connects business-level climate risk assessments with
              adaptation planning and financial analysis. It helps SMEs
              understand their investment needs while giving financial
              institutions structured information to support financing
              reviews.
            </p>
            <p className="mt-5 leading-8 text-[#666666]">
              ClimaFi supports the assessment process. Final financing
              decisions remain with the financial institution.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#EEEEEE]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl bg-[#111111] p-8 sm:p-12 md:flex-row md:items-center">
            <div className="max-w-[620px]">
              <h2 className="text-3xl font-semibold tracking-tight text-white">
                Make informed decisions for climate adaptation.
              </h2>
              <p className="mt-4 leading-7 text-[#BBBBBB]">
                Assess risks, compare solutions and understand the financial
                impact before making financing decisions.
              </p>
            </div>

            <a
              href="/dashboard"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-lg bg-[#FD8602] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#E87500]"
            >
              Explore ClimaFi
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <HomeFooter />
    </main>
  );
}

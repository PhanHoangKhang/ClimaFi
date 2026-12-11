
import {
  ArrowRight,
  ArrowUpRight,
  CloudRain,
  ShieldCheck,
  Calculator,
  FileText,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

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
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen bg-white text-[#111111]">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#EEEEEE] bg-white/95 backdrop-blur-sm">
        <nav className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 lg:px-8">
          <a
            href="#home"
            className="flex items-center gap-2.5"
            onClick={closeMenu}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FD8602]">
              <CloudRain size={21} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              ClimaFi
            </span>
          </a>

          <div className="hidden items-center gap-9 md:flex">
            <a
              href="#features"
              className="text-sm text-[#666666] transition hover:text-[#FD8602]"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-[#666666] transition hover:text-[#FD8602]"
            >
              How It Works
            </a>
            <a
              href="#about"
              className="text-sm text-[#666666] transition hover:text-[#FD8602]"
            >
              About
            </a>
          </div>

          <div className="hidden md:block">
            <a
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#333333]"
            >
              Sign In
              <ArrowUpRight size={16} />
            </a>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-[#111111] hover:bg-[#F5F5F5] md:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#EEEEEE] bg-white px-5 py-5 md:hidden">
            <div className="mx-auto flex max-w-[1200px] flex-col gap-5">
              <a href="#features" onClick={closeMenu} className="text-sm">
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={closeMenu}
                className="text-sm"
              >
                How It Works
              </a>
              <a href="#about" onClick={closeMenu} className="text-sm">
                About
              </a>
              <a
                href="/login"
                onClick={closeMenu}
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#111111] px-5 py-3 text-sm font-medium text-white"
              >
                Sign In <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="scroll-mt-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
          <div>

            <h1 className="max-w-[620px] text-4xl leading-[1.15] font-semibold tracking-tight sm:text-5xl lg:text-[58px]">
              Turn Climate Risks into{" "}
              <span className="text-[#FD8602]">
                Better Financial Decisions.
              </span>
            </h1>

            <p className="mt-7 max-w-[540px] text-base leading-8 text-[#666666]">
              ClimaFi helps businesses assess flood risks, explore adaptation
              solutions and understand their financial impact before seeking
              financing.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="/dashboard"
                className="inline-flex items-center gap-3 rounded-lg bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#333333]"
              >
                Get Started
                <ArrowRight size={17} />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-lg border border-[#DDDDDD] px-6 py-3.5 text-sm font-medium text-[#222222] transition hover:border-[#FD8602] hover:text-[#C76800]"
              >
                Learn More
              </a>
            </div>

            <p className="mt-8 text-xs text-[#999999]">
              Supporting climate adaptation decisions for businesses and
              financial institutions.
            </p>
          </div>

          {/* Hero visual */}
          <div className="relative">
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#F8F8F8] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-5">
                <div>
                  <p className="text-xs text-[#888888]">
                    CLIMATE RISK OVERVIEW
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">
                    Business Assessment
                  </h3>
                </div>
                <span className="rounded-md bg-[#FDECE8] px-3 py-1.5 text-xs font-medium text-[#C94B35]">
                  High Risk
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 py-5">
                <div className="rounded-xl border border-[#EAEAEA] bg-white p-4">
                  <p className="text-xs text-[#888888]">Flood Exposure</p>
                  <p className="mt-2 text-2xl font-semibold">High</p>
                  <p className="mt-1 text-xs text-[#C94B35]">
                    Requires attention
                  </p>
                </div>
                <div className="rounded-xl border border-[#EAEAEA] bg-white p-4">
                  <p className="text-xs text-[#888888]">Risk Score</p>
                  <p className="mt-2 text-2xl font-semibold">78/100</p>
                  <p className="mt-1 text-xs text-[#888888]">
                    Illustrative score
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#EAEAEA] bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Financial Impact</p>
                  <span className="text-xs text-[#888888]">
                    Example scenario
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#777777]">
                      Investment Cost
                    </span>
                    <span className="text-sm font-semibold">₫500M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#777777]">
                      Financing Required
                    </span>
                    <span className="text-sm font-semibold">₫350M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#777777]">
                      Expected Annual ROI
                    </span>
                    <span className="text-sm font-semibold text-[#D66E00]">
                      32%
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-5 text-[#999999]">
                Illustrative mock data for demonstration purposes only.
              </p>
            </div>

            <div className="absolute -bottom-4 -left-4 -z-10 h-28 w-28 rounded-2xl bg-[#FFF0DF]" />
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
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3E7] text-[#D66E00]">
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

      {/* Footer */}
      <footer className="border-t border-[#EEEEEE] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#FD8602]">
              <CloudRain size={18} className="text-white" />
            </div>
            <span className="font-bold">ClimaFi</span>
          </a>

          <p className="text-xs text-[#999999]">
            © 2026 ClimaFi. All rights reserved.
          </p>

          <a
            href="mailto:contact@climafi.example"
            className="text-xs text-[#666666] transition hover:text-[#FD8602]"
          >
            Contact Us
          </a>
        </div>
      </footer>
    </main>
  );
}

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  CloudRain,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import { useAssessments } from "../features/assessment/AssessmentContext";
import {
  calculateRisk,
  type Assessment,
} from "../features/assessment/assessmentData";
import AssessmentHistory from "../features/assessment/components/AssessmentHistory";
import AssessmentResult from "../features/assessment/components/AssessmentResult";
import {
  FormSection,
  RangeField,
  RequiredMark,
  RiskBadge,
  assessmentFieldClass,
} from "../features/assessment/components/AssessmentFormControls";
import ClimateDataPanel from "../features/assessment/components/ClimateDataPanel";

export default function AssessmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { assessments, addAssessment } = useAssessments();
  const existing = assessments.find((item) => item.id === id);
  const [business, setBusiness] = useState("");
  const [industry, setIndustry] = useState("Food processing");
  const [location, setLocation] = useState("");
  const [asset, setAsset] = useState("");
  const [assetValue, setAssetValue] = useState("");
  const [hazard, setHazard] = useState("Flood");
  const [exposure, setExposure] = useState<number | null>(null);
  const [vulnerability, setVulnerability] = useState<number | null>(null);
  const [result, setResult] = useState<Assessment | null>(null);
  const [scoreError, setScoreError] = useState(false);
  const computed = useMemo(
    () =>
      exposure !== null && vulnerability !== null
        ? calculateRisk(exposure, vulnerability)
        : null,
    [exposure, vulnerability],
  );

  if (id && existing) return <Details item={existing} history={assessments} />;
  if (id && !existing)
    return (
      <Shell>
        <BackLink />
        <section className="rounded-md border border-border bg-surface p-6">
          <h1 className="text-lg font-medium">Assessment not found</h1>
          <Link
            to="/dashboard"
            className="mt-4 inline-block text-sm text-brand-hover"
          >
            Return to overview
          </Link>
        </section>
      </Shell>
    );

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!business.trim() || !location.trim() || !asset.trim() || !assetValue)
      return;
    if (exposure === null || vulnerability === null) {
      setScoreError(true);
      return;
    }
    const score = calculateRisk(exposure, vulnerability);
    const assessment: Assessment = {
      id: `CF-${Date.now().toString().slice(-5)}`,
      business: business.trim(),
      industry,
      location: location.trim(),
      asset: asset.trim(),
      assetValue: Number(assetValue),
      hazard,
      exposure,
      vulnerability,
      ...score,
      date: new Date().toISOString().slice(0, 10),
    };
    addAssessment(assessment);
    setResult(assessment);
  }

  return (
    <Shell>
      <BackLink />
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1.5 text-[11px] font-medium tracking-[.12em] text-brand-hover">
            CLIMATE RISK ASSESSMENT
          </p>
          <h1 className="text-2xl font-medium tracking-tight">
            {result ? "Assessment complete" : "Assess a business"}
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            {result
              ? "Your deterministic hazard assessment is ready for review."
              : "Enter business and asset details to understand climate exposure."}
          </p>
        </div>
        <span className="w-fit rounded-md border border-border bg-surface px-3 py-2 text-xs text-text-secondary">
          Step 1 <span className="text-text-muted">/ Business profile</span>
        </span>
      </div>
      {result ? (
        <AssessmentResult
          item={result}
          onDashboard={() => navigate("/dashboard")}
          onNew={() => {
            setResult(null);
            setBusiness("");
            setLocation("");
            setAsset("");
            setAssetValue("");
          }}
        />
      ) : (
        <>
          <div className="mb-4">
            <ClimateDataPanel enteredLocation={location} />
          </div>
          <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
            <form
              onSubmit={submit}
              className="rounded-md border border-border bg-surface p-4 sm:p-6"
            >
              <FormSection
                number="01"
                title="Business information"
                description="Tell us about the business and location."
              />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-medium text-text-secondary sm:col-span-2">
                  Business name <RequiredMark />
                  <input
                    className={`${assessmentFieldClass} mt-1.5`}
                    value={business}
                    onChange={(event) => setBusiness(event.target.value)}
                    placeholder="e.g. Mekong Fresh Food Co., Ltd."
                    required
                  />
                </label>
                <label className="text-xs font-medium text-text-secondary">
                  Industry sector <RequiredMark />
                  <span className="relative mt-1.5 block">
                    <select
                      className={`${assessmentFieldClass} appearance-none pr-9`}
                      value={industry}
                      onChange={(event) => setIndustry(event.target.value)}
                    >
                      {[
                        "Food processing",
                        "Agriculture",
                        "Manufacturing",
                        "Retail & trade",
                        "Logistics",
                        "Tourism",
                      ].map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-3 top-3 text-text-muted"
                    />
                  </span>
                </label>
                <label className="text-xs font-medium text-text-secondary">
                  Business location <RequiredMark />
                  <span className="relative mt-1.5 block">
                    <MapPin
                      size={15}
                      className="absolute left-3 top-3 text-text-muted"
                    />
                    <input
                      className={`${assessmentFieldClass} pl-9`}
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      placeholder="District, city"
                      required
                    />
                  </span>
                </label>
              </div>
              <Divider />
              <FormSection
                number="02"
                title="Asset & hazard details"
                description="Assess the asset most critical to business continuity."
              />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-medium text-text-secondary">
                  Asset name <RequiredMark />
                  <input
                    className={`${assessmentFieldClass} mt-1.5`}
                    value={asset}
                    onChange={(event) => setAsset(event.target.value)}
                    placeholder="e.g. Processing facility"
                    required
                  />
                </label>
                <label className="text-xs font-medium text-text-secondary">
                  Estimated asset value (VND) <RequiredMark />
                  <input
                    className={`${assessmentFieldClass} mt-1.5`}
                    type="number"
                    min="0"
                    value={assetValue}
                    onChange={(event) => setAssetValue(event.target.value)}
                    placeholder="1500000000"
                    required
                  />
                </label>
                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 text-xs font-medium text-text-secondary">
                    Climate hazard
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {["Flood", "Heat stress", "Drought", "Storm"].map(
                      (item) => (
                        <button
                          type="button"
                          key={item}
                          onClick={() => setHazard(item)}
                          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs transition ${hazard === item ? "border-brand bg-brand-soft text-brand-hover" : "border-border bg-surface text-text-secondary hover:bg-surface-secondary"}`}
                        >
                          <CloudRain size={14} />
                          {item}
                        </button>
                      ),
                    )}
                  </div>
                </fieldset>
              </div>
              <Divider />
              <FormSection
                number="03"
                title="Exposure & vulnerability"
                description="The mock data provides qualitative risk levels, not numeric indices. Enter values from a verified local assessment."
              />
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <RangeField
                  label="Hazard exposure index"
                  value={exposure}
                  onChange={(value) => {
                    setExposure(value);
                    setScoreError(false);
                  }}
                  hint="Required · enter a numeric assessment value from 0 to 100."
                />
                <RangeField
                  label="Asset vulnerability index"
                  value={vulnerability}
                  onChange={(value) => {
                    setVulnerability(value);
                    setScoreError(false);
                  }}
                  hint="Required · enter a numeric assessment value from 0 to 100."
                />
              </div>
              {scoreError && (
                <p role="alert" className="mt-3 text-xs text-risk-high">
                  Set both numeric indices before generating this assessment.
                </p>
              )}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface-secondary p-4">
                <div>
                  <span className="text-[11px] font-medium tracking-wide text-text-muted">
                    LIVE RISK INDICATOR
                  </span>
                  <p className="mt-1 text-xs text-text-secondary">
                    {computed
                      ? "Weighted exposure and vulnerability index"
                      : "Set both indices to calculate a score."}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <b className="text-2xl font-medium">
                    {computed?.score ?? "—"}
                  </b>
                  {computed && <RiskBadge level={computed.level} />}
                </div>
              </div>
              <div className="mt-5 flex flex-col-reverse justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center">
                <span className="text-xs text-text-muted">
                  <RequiredMark /> Required fields
                </span>
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-text-primary px-4 py-2.5 text-sm font-medium text-text-inverse hover:bg-text-secondary"
                  type="submit"
                >
                  <ShieldCheck size={16} /> Generate assessment{" "}
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>
            <aside className="space-y-3">
              <section className="rounded-md border border-border bg-surface p-4">
                <div className="mb-3 grid size-9 place-items-center rounded-md bg-brand-light text-brand-hover">
                  <ShieldCheck size={18} />
                </div>
                <h2 className="text-sm font-medium">Transparent by design</h2>
                <p className="mt-2 text-xs leading-5 text-text-secondary">
                  Risk scores use a consistent weighted index. AI does not
                  generate or change your score.
                </p>
                <div className="mt-4 space-y-2 rounded-md bg-surface-secondary p-3 text-xs">
                  <div className="flex justify-between text-text-secondary">
                    <span>Exposure</span>
                    <b className="font-medium text-text-primary">60%</b>
                  </div>
                  <div className="flex justify-between text-text-secondary">
                    <span>Vulnerability</span>
                    <b className="font-medium text-text-primary">40%</b>
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-text-muted">
                  Score = (exposure × 0.6) + (vulnerability × 0.4)
                </p>
              </section>
              <section className="rounded-md border border-border bg-surface p-4">
                <h2 className="text-sm font-medium">Assessment data</h2>
                <p className="mt-2 text-xs leading-5 text-text-secondary">
                  Location hazard data is illustrative until a verified dataset
                  is connected.
                </p>
                <p className="mt-3 text-xs text-text-muted">
                  ● User-provided business data
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  ● Illustrative local hazard inputs
                </p>
              </section>
            </aside>
          </div>
        </>
      )}
      {assessments.length > 0 && (
        <AssessmentHistory assessments={assessments} />
      )}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-secondary text-text-primary">
      <DashboardSidebar active="assessments" />
      <main className="min-w-0 px-4 pb-8 pt-20 md:ml-60 md:px-8 md:pt-8">
        <div className="mx-auto max-w-[1200px]">{children}</div>
      </main>
    </div>
  );
}
function BackLink() {
  return (
    <Link
      to="/dashboard"
      className="mb-5 inline-flex items-center gap-1.5 text-xs text-text-secondary no-underline hover:text-brand-hover"
    >
      <ArrowLeft size={14} /> Back to overview
    </Link>
  );
}
function Divider() {
  return <div className="my-6 border-t border-border" />;
}
function Details({
  item,
  history,
}: {
  item: Assessment;
  history: Assessment[];
}) {
  const navigate = useNavigate();
  return (
    <Shell>
      <BackLink />
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1.5 text-[11px] font-medium tracking-[.12em] text-brand-hover">
            ASSESSMENT DETAILS · {item.id}
          </p>
          <h1 className="text-2xl font-medium tracking-tight">
            {item.business}
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            {item.location} · {item.industry}
          </p>
        </div>
        <Link
          to="/assessments/new"
          className="inline-flex w-fit items-center gap-2 rounded-md bg-text-primary px-4 py-2.5 text-xs font-medium text-text-inverse no-underline hover:bg-text-secondary"
        >
          New assessment
        </Link>
      </div>
      <AssessmentResult
        item={item}
        onDashboard={() => navigate("/dashboard")}
        onNew={() => navigate("/assessments/new")}
      />
      <AssessmentHistory assessments={history} />
    </Shell>
  );
}

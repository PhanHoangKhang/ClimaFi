import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, CloudRain, MapPin, ShieldCheck } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import { useAssessments } from "../features/assessment/AssessmentContext";
import { calculateRisk, money, type Assessment, type RiskLevel } from "../features/assessment/assessmentData";

const riskClasses: Record<RiskLevel, string> = {
  Low: "bg-[var(--color-risk-low-bg)] text-risk-low", Moderate: "bg-[var(--color-risk-medium-bg)] text-risk-medium",
  High: "bg-[var(--color-risk-high-bg)] text-risk-high", Critical: "bg-[var(--color-risk-critical-bg)] text-risk-critical",
};
const fieldClass = "h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-brand";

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
  const [exposure, setExposure] = useState(65);
  const [vulnerability, setVulnerability] = useState(55);
  const [result, setResult] = useState<Assessment | null>(null);
  const computed = useMemo(() => calculateRisk(exposure, vulnerability), [exposure, vulnerability]);

  if (id && existing) return <Details item={existing} history={assessments}/>;
  if (id && !existing) return <Shell><BackLink/><section className="rounded-md border border-border bg-surface p-6"><h1 className="text-lg font-medium">Assessment not found</h1><Link to="/dashboard" className="mt-4 inline-block text-sm text-brand-hover">Return to overview</Link></section></Shell>;

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!business.trim() || !location.trim() || !asset.trim() || !assetValue) return;
    const score = calculateRisk(exposure, vulnerability);
    const assessment: Assessment = {
      id: `CF-${Date.now().toString().slice(-5)}`, business: business.trim(), industry, location: location.trim(), asset: asset.trim(),
      assetValue: Number(assetValue), hazard, exposure, vulnerability, ...score, date: new Date().toISOString().slice(0, 10),
    };
    addAssessment(assessment);
    setResult(assessment);
  }

  return <Shell>
    <BackLink/>
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="mb-1.5 text-[11px] font-medium tracking-[.12em] text-brand-hover">CLIMATE RISK ASSESSMENT</p><h1 className="text-2xl font-medium tracking-tight">{result ? "Assessment complete" : "Assess a business"}</h1><p className="mt-1.5 text-sm text-text-secondary">{result ? "Your deterministic hazard assessment is ready for review." : "Enter business and asset details to understand climate exposure."}</p></div><span className="w-fit rounded-md border border-border bg-surface px-3 py-2 text-xs text-text-secondary">Step 1 <span className="text-text-muted">/ Business profile</span></span></div>
    {result ? <Result item={result} onDashboard={()=>navigate("/dashboard")} onNew={()=>{setResult(null);setBusiness("");setLocation("");setAsset("");setAssetValue("");}}/> : <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
      <form onSubmit={submit} className="rounded-md border border-border bg-surface p-4 sm:p-6">
        <FormHeading number="01" title="Business information" description="Tell us about the business and location."/>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-medium text-text-secondary sm:col-span-2">Business name <Required/><input className={`${fieldClass} mt-1.5`} value={business} onChange={event=>setBusiness(event.target.value)} placeholder="e.g. Mekong Fresh Food Co., Ltd." required/></label>
          <label className="text-xs font-medium text-text-secondary">Industry sector <Required/><span className="relative mt-1.5 block"><select className={`${fieldClass} appearance-none pr-9`} value={industry} onChange={event=>setIndustry(event.target.value)}>{["Food processing","Agriculture","Manufacturing","Retail & trade","Logistics","Tourism"].map(item=><option key={item}>{item}</option>)}</select><ChevronDown size={15} className="pointer-events-none absolute right-3 top-3 text-text-muted"/></span></label>
          <label className="text-xs font-medium text-text-secondary">Business location <Required/><span className="relative mt-1.5 block"><MapPin size={15} className="absolute left-3 top-3 text-text-muted"/><input className={`${fieldClass} pl-9`} value={location} onChange={event=>setLocation(event.target.value)} placeholder="District, city" required/></span></label>
        </div>
        <Divider/>
        <FormHeading number="02" title="Asset & hazard details" description="Assess the asset most critical to business continuity."/>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-medium text-text-secondary">Asset name <Required/><input className={`${fieldClass} mt-1.5`} value={asset} onChange={event=>setAsset(event.target.value)} placeholder="e.g. Processing facility" required/></label>
          <label className="text-xs font-medium text-text-secondary">Estimated asset value (VND) <Required/><input className={`${fieldClass} mt-1.5`} type="number" min="0" value={assetValue} onChange={event=>setAssetValue(event.target.value)} placeholder="1500000000" required/></label>
          <fieldset className="sm:col-span-2"><legend className="mb-2 text-xs font-medium text-text-secondary">Climate hazard</legend><div className="flex flex-wrap gap-2">{["Flood","Heat stress","Drought","Storm"].map(item=><button type="button" key={item} onClick={()=>setHazard(item)} className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs transition ${hazard===item?"border-brand bg-brand-soft text-brand-hover":"border-border bg-surface text-text-secondary hover:bg-surface-secondary"}`}><CloudRain size={14}/>{item}</button>)}</div></fieldset>
        </div>
        <Divider/>
        <FormHeading number="03" title="Exposure & vulnerability" description="Adjust indicators using available local information."/>
        <div className="mt-5 grid gap-5 sm:grid-cols-2"><Range label="Hazard exposure" value={exposure} onChange={setExposure} hint="Likelihood and intensity of hazard at this location"/><Range label="Asset vulnerability" value={vulnerability} onChange={setVulnerability} hint="Sensitivity of the asset and its ability to recover"/></div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface-secondary p-4"><div><span className="text-[11px] font-medium tracking-wide text-text-muted">LIVE RISK INDICATOR</span><p className="mt-1 text-xs text-text-secondary">Weighted exposure and vulnerability index</p></div><div className="flex items-center gap-3"><b className="text-2xl font-medium">{computed.score}</b><RiskBadge level={computed.level}/></div></div>
        <div className="mt-5 flex flex-col-reverse justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center"><span className="text-xs text-text-muted"><Required/> Required fields</span><button className="inline-flex items-center justify-center gap-2 rounded-md bg-text-primary px-4 py-2.5 text-sm font-medium text-text-inverse hover:bg-text-secondary" type="submit"><ShieldCheck size={16}/> Generate assessment <ArrowRight size={15}/></button></div>
      </form>
      <aside className="space-y-3"><section className="rounded-md border border-border bg-surface p-4"><div className="mb-3 grid size-9 place-items-center rounded-md bg-brand-light text-brand-hover"><ShieldCheck size={18}/></div><h2 className="text-sm font-medium">Transparent by design</h2><p className="mt-2 text-xs leading-5 text-text-secondary">Risk scores use a consistent weighted index. AI does not generate or change your score.</p><div className="mt-4 space-y-2 rounded-md bg-surface-secondary p-3 text-xs"><div className="flex justify-between text-text-secondary"><span>Exposure</span><b className="font-medium text-text-primary">60%</b></div><div className="flex justify-between text-text-secondary"><span>Vulnerability</span><b className="font-medium text-text-primary">40%</b></div></div><p className="mt-2 text-[11px] text-text-muted">Score = (exposure × 0.6) + (vulnerability × 0.4)</p></section>
        <section className="rounded-md border border-border bg-surface p-4"><h2 className="text-sm font-medium">Assessment data</h2><p className="mt-2 text-xs leading-5 text-text-secondary">Location hazard data is illustrative until a verified dataset is connected.</p><p className="mt-3 text-xs text-text-muted">● User-provided business data</p><p className="mt-2 text-xs text-text-muted">● Illustrative local hazard inputs</p></section>
      </aside>
    </div>}
    {assessments.length>0&&<History assessments={assessments}/>}
  </Shell>;
}

function Shell({children}:{children:React.ReactNode}) { return <div className="min-h-screen bg-surface-secondary text-text-primary"><DashboardSidebar active="assessments"/><main className="min-w-0 px-4 pb-8 pt-20 md:ml-60 md:px-8 md:pt-8"><div className="mx-auto max-w-[1200px]">{children}</div></main></div>; }
function BackLink() { return <Link to="/dashboard" className="mb-5 inline-flex items-center gap-1.5 text-xs text-text-secondary no-underline hover:text-brand-hover"><ArrowLeft size={14}/> Back to overview</Link>; }
function Required() { return <span className="ml-0.5 text-risk-high">*</span>; }
function Divider() { return <div className="my-6 border-t border-border"/>; }
function FormHeading({number,title,description}:{number:string;title:string;description:string}) { return <div className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-brand-light text-xs font-medium text-brand-hover">{number}</span><div><h2 className="text-sm font-medium">{title}</h2><p className="mt-0.5 text-xs text-text-secondary">{description}</p></div></div>; }
function Range({label,value,onChange,hint}:{label:string;value:number;onChange:(value:number)=>void;hint:string}) { return <label className="block"><span className="flex justify-between text-xs text-text-secondary">{label}<b className="font-medium text-text-primary">{value}<span className="font-normal text-text-muted"> / 100</span></b></span><input className="mt-3 block w-full accent-brand" type="range" min="0" max="100" value={value} onChange={event=>onChange(Number(event.target.value))}/><small className="mt-2 block text-[11px] leading-4 text-text-muted">{hint}</small></label>; }
function RiskBadge({level}:{level:RiskLevel}) { return <span className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs ${riskClasses[level]}`}><i className="size-1.5 rounded-full bg-current"/>{level}</span>; }
function History({assessments}:{assessments:Assessment[]}) { return <section className="mt-5 overflow-hidden rounded-md border border-border bg-surface"><div className="flex items-center justify-between p-4 sm:p-5"><div><h2 className="text-sm font-medium">Assessment history</h2><p className="mt-1 text-xs text-text-secondary">Recent assessments in this workspace</p></div><span className="rounded bg-surface-secondary px-2 py-1 text-xs">{assessments.length}</span></div><div className="divide-y divide-border px-4 sm:px-5">{assessments.slice(0,5).map(item=><Link key={item.id} to={`/assessments/${item.id}`} className="flex min-h-14 items-center gap-3 py-2 text-inherit no-underline"><span className="min-w-0 flex-1"><b className="block truncate text-xs font-medium">{item.business}</b><small className="mt-1 block truncate text-[11px] text-text-muted">{item.id} · {item.location}</small></span><span className="hidden text-xs text-text-secondary sm:inline-flex"><CloudRain size={14} className="mr-1.5"/>{item.hazard}</span><RiskBadge level={item.level}/><b className="w-7 text-right text-xs font-medium">{item.score}</b><ArrowRight size={14} className="text-text-muted"/></Link>)}</div></section>; }

function Result({item,onDashboard,onNew}:{item:Assessment;onDashboard:()=>void;onNew:()=>void}) {
  const factors = item.factors ? item.factors.map(factor=>({name:factor.name,level:factor.level,width:({Low:25,Medium:55,High:85,Critical:100} as Record<string,number>)[factor.level]??50,description:factor.description})) : [
    {name:"Hazard exposure",level:`${item.exposure}/100`,width:item.exposure??0,description:`The ${item.hazard.toLowerCase()} exposure indicator contributes 60% of the score.`},
    {name:"Asset vulnerability",level:`${item.vulnerability}/100`,width:item.vulnerability??0,description:"Asset sensitivity and recovery capacity contribute 40% of the score."},
  ];
  return <div><div className="mb-4 flex flex-wrap items-center gap-3 rounded-md border border-risk-low/20 bg-[var(--color-risk-low-bg)] p-4"><span className="grid size-8 place-items-center rounded-full bg-surface text-risk-low"><Check size={17}/></span><div className="min-w-0 flex-1"><b className="text-sm font-medium">Assessment saved</b><p className="mt-0.5 text-xs text-text-secondary">Reference {item.id} · {new Date(`${item.date}T00:00:00`).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})}</p></div><button onClick={onDashboard} className="text-xs text-text-secondary hover:text-text-primary">Back to dashboard</button></div>
    <div className="grid items-start gap-4 lg:grid-cols-[.75fr_1.25fr]"><article className="rounded-md border border-border bg-surface p-5"><p className="text-[11px] font-medium tracking-wide text-text-muted">OVERALL CLIMATE RISK</p><div className="mt-3 flex items-baseline gap-1"><b className="text-5xl font-medium tracking-tight">{item.score}</b><span className="text-sm text-text-muted">/ 100</span></div><div className="mt-3"><RiskBadge level={item.level}/></div><p className="mt-4 text-xs leading-5 text-text-secondary">This score summarizes the assessment indicators available for this business.</p><div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-secondary"><div className="h-full rounded-full bg-brand" style={{width:`${item.score}%`}}/></div><div className="mt-1.5 flex justify-between text-[11px] text-text-muted"><span>Lower risk</span><span>Higher risk</span></div></article>
      <article className="rounded-md border border-border bg-surface p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-sm font-medium">Hazard assessment</h2><p className="mt-1 text-xs text-text-secondary">{item.business} · {item.location}</p></div><span className="inline-flex items-center gap-1.5 rounded-md bg-surface-secondary px-2.5 py-1.5 text-xs text-text-secondary"><CloudRain size={14}/>{item.hazard}</span></div><div className="mt-4 grid gap-3 rounded-md bg-surface-secondary p-3 sm:grid-cols-3">{[["Industry",item.industry],["Assessed asset",item.asset],["Asset value",money(item.assetValue)]].map(([label,value])=><div className="min-w-0" key={label}><span className="block text-[11px] text-text-muted">{label}</span><b className="mt-1 block truncate text-xs font-medium">{value}</b></div>)}</div>
        <div className="mt-3 divide-y divide-border">{factors.map(factor=><div className="py-3" key={factor.name}><div className="flex justify-between gap-3 text-xs"><b className="font-medium">{factor.name}</b><span className="text-text-secondary">{factor.level}</span></div><div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-secondary"><div className="h-full bg-brand" style={{width:`${factor.width}%`}}/></div><p className="mt-1.5 text-xs leading-5 text-text-secondary">{factor.description}</p></div>)}</div>
        <div className="mt-2 rounded-md border border-border p-3 text-xs"><b className="font-medium">Scoring methodology</b><p className="mt-1 text-text-secondary">{item.factors ? "Risk factors and score are sourced from the project mock data." : "Exposure (60%) and vulnerability (40%) are combined with deterministic rules. No AI-generated scoring."}</p></div>
      </article></div><div className="mt-4 flex justify-end gap-2"><button onClick={onNew} className="rounded-md border border-border bg-surface px-4 py-2.5 text-xs font-medium hover:bg-surface-secondary">Create another</button><button onClick={onDashboard} className="inline-flex items-center gap-2 rounded-md bg-text-primary px-4 py-2.5 text-xs font-medium text-text-inverse hover:bg-text-secondary">Done <ArrowRight size={14}/></button></div>
    </div>;
}

function Details({item,history}:{item:Assessment;history:Assessment[]}) { const navigate=useNavigate(); return <Shell><BackLink/><div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="mb-1.5 text-[11px] font-medium tracking-[.12em] text-brand-hover">ASSESSMENT DETAILS · {item.id}</p><h1 className="text-2xl font-medium tracking-tight">{item.business}</h1><p className="mt-1.5 text-sm text-text-secondary">{item.location} · {item.industry}</p></div><Link to="/assessments/new" className="inline-flex w-fit items-center gap-2 rounded-md bg-text-primary px-4 py-2.5 text-xs font-medium text-text-inverse no-underline hover:bg-text-secondary">New assessment</Link></div><Result item={item} onDashboard={()=>navigate("/dashboard")} onNew={()=>navigate("/assessments/new")}/><History assessments={history}/></Shell>; }

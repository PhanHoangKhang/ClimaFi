import { ArrowRight, Check, CloudRain } from "lucide-react";
import { money, type Assessment } from "../assessmentData";
import { RiskBadge } from "./AssessmentFormControls";

type Props = { item: Assessment; onDashboard: () => void; onNew: () => void };
export default function AssessmentResult({ item, onDashboard, onNew }: Props) {
  const factors = item.factors
    ? item.factors.map(factor=>({name:factor.name,level:factor.level,width:({Low:25,Medium:55,High:85,Critical:100} as Record<string,number>)[factor.level]??50,description:factor.description}))
    : [
      {name:"Hazard exposure",level:`${item.exposure}/100`,width:item.exposure??0,description:`The ${item.hazard.toLowerCase()} exposure indicator contributes 60% of the score.`},
      {name:"Asset vulnerability",level:`${item.vulnerability}/100`,width:item.vulnerability??0,description:"Asset sensitivity and recovery capacity contribute 40% of the score."},
    ];

  return <div>
    <div className="mb-4 flex flex-wrap items-center gap-3 rounded-md border border-border bg-[var(--color-risk-low-bg)] p-4"><span className="grid size-8 place-items-center rounded-full bg-surface text-risk-low"><Check size={17}/></span><div className="min-w-0 flex-1"><b className="text-sm font-medium">Assessment saved</b><p className="mt-0.5 text-xs text-text-secondary">Reference {item.id} · {new Date(`${item.date}T00:00:00`).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})}</p></div><button onClick={onDashboard} className="text-xs text-text-secondary hover:text-text-primary">Back to dashboard</button></div>
    <div className="grid items-start gap-4 lg:grid-cols-[.75fr_1.25fr]">
      <article className="rounded-md border border-border bg-surface p-5"><p className="text-[11px] font-medium tracking-wide text-text-muted">OVERALL CLIMATE RISK</p><div className="mt-3 flex items-baseline gap-1"><b className="text-5xl font-medium tracking-tight">{item.score}</b><span className="text-sm text-text-muted">/ 100</span></div><div className="mt-3"><RiskBadge level={item.level}/></div><p className="mt-4 text-xs leading-5 text-text-secondary">This score summarizes the assessment indicators available for this business.</p><div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-secondary"><div className="h-full rounded-full bg-brand" style={{width:`${item.score}%`}}/></div><div className="mt-1.5 flex justify-between text-[11px] text-text-muted"><span>Lower risk</span><span>Higher risk</span></div></article>
      <article className="rounded-md border border-border bg-surface p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-sm font-medium">Hazard assessment</h2><p className="mt-1 text-xs text-text-secondary">{item.business} · {item.location}</p></div><span className="inline-flex items-center gap-1.5 rounded-md bg-surface-secondary px-2.5 py-1.5 text-xs text-text-secondary"><CloudRain size={14}/>{item.hazard}</span></div>
        <div className="mt-4 grid gap-3 rounded-md bg-surface-secondary p-3 sm:grid-cols-3">{[["Industry",item.industry],["Assessed asset",item.asset],["Asset value",money(item.assetValue)]].map(([label,value])=><div className="min-w-0" key={label}><span className="block text-[11px] text-text-muted">{label}</span><b className="mt-1 block truncate text-xs font-medium">{value}</b></div>)}</div>
        <div className="mt-3 divide-y divide-border">{factors.map(factor=><div className="py-3" key={factor.name}><div className="flex justify-between gap-3 text-xs"><b className="font-medium">{factor.name}</b><span className="text-text-secondary">{factor.level}</span></div><div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-secondary"><div className="h-full bg-brand" style={{width:`${factor.width}%`}}/></div><p className="mt-1.5 text-xs leading-5 text-text-secondary">{factor.description}</p></div>)}</div>
        <div className="mt-2 rounded-md border border-border p-3 text-xs"><b className="font-medium">Scoring methodology</b><p className="mt-1 text-text-secondary">{item.factors ? "Risk factors and score are sourced from the project mock data." : "Exposure (60%) and vulnerability (40%) are combined with deterministic rules. No AI-generated scoring."}</p></div>
      </article>
    </div>
    <div className="mt-4 flex justify-end gap-2"><button onClick={onNew} className="rounded-md border border-border bg-surface px-4 py-2.5 text-xs font-medium hover:bg-surface-secondary">Create another</button><button onClick={onDashboard} className="inline-flex items-center gap-2 rounded-md bg-text-primary px-4 py-2.5 text-xs font-medium text-text-inverse hover:bg-text-secondary">Done <ArrowRight size={14}/></button></div>
  </div>;
}

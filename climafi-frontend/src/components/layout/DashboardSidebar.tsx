import { Activity, ArrowRight, ChevronDown, CloudRain, ShieldCheck, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

type DashboardSidebarProps = { active?: "dashboard" | "assessments" };

export default function DashboardSidebar({ active = "dashboard" }: DashboardSidebarProps) {
  const linkClass = (isActive: boolean) => `flex min-h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors ${isActive ? "bg-brand-soft font-medium text-text-primary" : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"}`;

  return <aside className="fixed inset-x-0 top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:inset-y-0 md:right-auto md:h-auto md:w-60 md:flex-col md:items-stretch md:px-4 md:py-6">
    <Link to="/dashboard" className="flex items-center gap-2.5 px-1 text-xl font-semibold tracking-tight text-text-primary no-underline">
      <span className="grid size-8 place-items-center rounded-md bg-brand text-lg text-text-inverse">c</span><span>clima<span className="text-brand">fi</span></span>
    </Link>
    <nav className="hidden md:block">
      <p className="mb-2 mt-10 px-3 text-[11px] font-medium tracking-[.14em] text-text-muted">WORKSPACE</p>
      <Link to="/dashboard" className={linkClass(active === "dashboard")}><Activity size={17}/> Overview</Link>
      <Link to="/assessments/new" className={linkClass(active === "assessments")}><ShieldCheck size={17}/> Climate assessments</Link>
      <a href="/dashboard#assessment-history" className={linkClass(false)}><TrendingUp size={17}/> Portfolio</a>
      <a href="/dashboard#assessment-history" className={linkClass(false)}><Activity size={17}/> Reports</a>
    </nav>
    <div className="hidden md:mt-auto md:block">
      <div className="mb-5 rounded-md border border-border bg-surface-secondary p-4">
        <span className="mb-3 grid size-8 place-items-center rounded-md bg-brand-light text-brand"><CloudRain size={17}/></span>
        <b className="text-xs font-medium text-text-primary">Climate-ready finance</b>
        <p className="mb-3 mt-1.5 text-xs leading-5 text-text-secondary">Understand exposure. Make resilient decisions.</p>
        <a href="/dashboard#assessment-history" className="inline-flex items-center gap-1 text-xs font-medium text-brand-hover no-underline">Explore insights <ArrowRight size={13}/></a>
      </div>
      <div className="flex items-center gap-2.5 border-t border-border pt-4">
        <div className="grid size-8 place-items-center rounded-full bg-brand-light text-xs font-medium text-brand-hover">NT</div>
        <div className="min-w-0 flex-1"><b className="block text-xs font-medium text-text-primary">Nguyen Tran</b><small className="text-[11px] text-text-muted">Portfolio manager</small></div>
        <ChevronDown size={15} className="text-text-muted"/>
      </div>
    </div>
    <span className="text-xs text-text-secondary md:hidden">Portfolio workspace</span>
  </aside>;
}

import { Activity, ArrowRight, ChevronDown, CloudRain, ShieldCheck, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function DashboardSidebar({ active = "dashboard" }: { active?: "dashboard" | "assessments" }) {
  return <aside className="sidebar">
    <Link to="/dashboard" className="brand-mark"><span className="brand-icon">c</span><span>clima<span>fi</span></span></Link>
    <div className="workspace-label">WORKSPACE</div>
    <Link to="/dashboard" className={`nav-link ${active === "dashboard" ? "selected" : ""}`}><Activity size={17}/> Overview</Link>
    <Link to="/assessments/new" className={`nav-link ${active === "assessments" ? "selected" : ""}`}><ShieldCheck size={17}/> Climate assessments</Link>
    <a href="/dashboard#assessment-history" className="nav-link muted-link"><TrendingUp size={17}/> Portfolio</a>
    <a href="/dashboard#assessment-history" className="nav-link muted-link"><Activity size={17}/> Reports</a>
    <div className="sidebar-bottom">
      <div className="plan-card"><span className="plan-icon"><CloudRain size={17}/></span><b>Climate-ready finance</b><p>Understand exposure. Make resilient decisions.</p><a href="/dashboard#assessment-history">Explore insights <ArrowRight size={13}/></a></div>
      <div className="profile"><div className="avatar">NT</div><div><b>Nguyen Tran</b><small>Portfolio manager</small></div><ChevronDown size={15}/></div>
    </div>
  </aside>;
}

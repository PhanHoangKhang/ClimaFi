import { Activity, ArrowDownRight, ArrowRight, Bell, ChevronDown, CircleHelp, CloudRain, Plus, Search, ShieldAlert, ShieldCheck, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import { mockSMEs } from "../data/mockSMEs";
import { useAssessments } from "../features/assessment/AssessmentContext";
import { money } from "../features/assessment/assessmentData";
import "../styles/dashboard.css";

const riskStyle: Record<string, string> = { Low: "low", Moderate: "moderate", High: "high", Critical: "critical" };
const riskLevels = ["Low", "Moderate", "High", "Critical"] as const;

export default function DashboardPage() {
  const { assessments } = useAssessments();
  const high = assessments.filter((item) => item.score >= 55);
  const assessedValue = high.reduce((sum, item) => sum + item.assetValue, 0);
  const distribution = riskLevels.map((level) => ({ level, count: assessments.filter((item) => item.level === level).length }));
  const total = assessments.length;
  const share = (count: number) => total ? Math.round(count / total * 100) : 0;
  const riskSegments = distribution.map((item, index) => {
    const start = distribution.slice(0, index).reduce((sum, prior) => sum + share(prior.count), 0);
    const end = start + share(item.count);
    const color = { Low: "var(--color-risk-low)", Moderate: "#b8c4b7", High: "var(--color-brand)", Critical: "var(--color-risk-critical)" }[item.level];
    return `${color} ${start}% ${end}%`;
  });

  return <div className="app-shell">
    <DashboardSidebar />
    <main className="main-panel">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Overview</div><div className="top-actions"><button className="icon-button" aria-label="Search"><Search size={17}/></button><button className="icon-button notify" aria-label="Notifications"><Bell size={17}/><i/></button><div className="top-profile"><div className="avatar">NT</div><span>Nguyen Tran</span><ChevronDown size={14}/></div></div></header>
      <div className="page-content">
        <div className="welcome-row"><div><p className="eyebrow">CLIMAFI PORTFOLIO <span>·</span> {mockSMEs[0]?.location.city.toUpperCase()}</p><h1>Good morning, Nguyen</h1><p className="subheading">Here’s your climate risk overview for this portfolio.</p></div><Link to="/assessments/new" className="primary-action"><Plus size={17}/> New assessment</Link></div>
        <section className="metric-grid">
          <Metric title="SMEs assessed" value={String(total)} note={`${mockSMEs.length} businesses in mock portfolio`} icon={<ShieldCheck size={18}/>} tone="orange"/>
          <Metric title="High risk asset value" value={money(assessedValue)} note={<><ArrowDownRight size={14}/> Assessed assets rated high or above</>} icon={<ShieldAlert size={18}/>} tone="red"/>
          <Metric title="Portfolio at risk" value={`${mockSMEs.length ? Math.round(high.length / mockSMEs.length * 100) : 0}%`} note={`${high.length} assessed high-risk businesses`} icon={<Activity size={18}/>} tone="amber"/>
          <Metric title="Assessments" value={String(total)} note="From available assessment data" icon={<TrendingUp size={18}/>} tone="green"/>
        </section>
        <section className="overview-grid">
          <article className="panel distribution-panel"><div className="panel-head"><div><h2>Portfolio risk distribution</h2><p>Risk levels from available assessments</p></div><span className="select-button">All sectors <ChevronDown size={14}/></span></div>
            <div className="distribution-body"><div className="donut-wrap"><div className="donut" style={{ background: `conic-gradient(${riskSegments.length ? riskSegments.join(",") : "#e8eae7 0 100%"})` }}><div><strong>{total}</strong><small>SMEs assessed</small></div></div></div><div className="distribution-legend">{distribution.map(({level,count})=><div className="legend-row" key={level}><span className={`legend-dot ${riskStyle[level]}`}/><span>{level} risk</span><b>{share(count)}%</b><small>{count} {count === 1 ? "assessment" : "assessments"}</small></div>)}</div></div>
            <div className="panel-foot"><span><span className="live-dot"/> Data from mock fixtures</span><a href="#assessment-history">View assessments <ArrowRight size={13}/></a></div>
          </article>
          <article className="panel insight-panel"><div className="panel-head"><div><h2>Risk insights</h2><p>Signals from available assessment data</p></div><button className="icon-button" aria-label="Risk insights information"><CircleHelp size={16}/></button></div>
            {assessments.length ? <><div className="insight-callout"><div className="insight-icon"><CloudRain size={18}/></div><div><b>{assessments[0].hazard} exposure identified</b><p>{assessments[0].business} has a {assessments[0].level.toLowerCase()} climate risk score of {assessments[0].score}.</p></div></div><div className="insight-stat"><span>Industry</span><b>{assessments[0].industry}</b></div><div className="insight-stat"><span>Business location</span><b>{assessments[0].location}</b></div></> : <p className="empty-insight">Create an assessment to see portfolio risk insights.</p>}
            <Link to="/assessments/new" className="text-action">Assess a business <ArrowRight size={14}/></Link>
          </article>
        </section>
        <section className="lower-grid" id="assessment-history"><article className="panel table-panel"><div className="panel-head"><div><h2>Recent assessments</h2><p>Latest assessments from the mock data</p></div><Link to="/assessments/new" className="small-link">New assessment <ArrowRight size={13}/></Link></div>
          <div className="table-scroll"><table><thead><tr><th>BUSINESS</th><th>HAZARD</th><th>SCORE</th><th>RISK LEVEL</th><th>ASSESSED</th><th/></tr></thead><tbody>{assessments.slice(0,5).map(item=><tr key={item.id}><td><Link to={`/assessments/${item.id}`} className="business-name"><span className="business-avatar">{item.business[0]}</span><span><b>{item.business}</b><small>{item.location}</small></span></Link></td><td><span className="hazard-chip"><CloudRain size={14}/>{item.hazard}</span></td><td><b className="score">{item.score}</b><span className="out-of"> / 100</span></td><td><span className={`risk-pill ${riskStyle[item.level]}`}><i/>{item.level}</span></td><td className="date-cell">{new Date(`${item.date}T00:00:00`).toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" })}</td><td><Link className="row-arrow" to={`/assessments/${item.id}`} aria-label={`View ${item.business}`}><ArrowRight size={15}/></Link></td></tr>)}</tbody></table></div>
          {assessments.length === 0 && <div className="empty-table">No assessment data yet. <Link to="/assessments/new">Create an assessment</Link>.</div>}
          <Link to="/assessments/new" className="mobile-view-all">Create an assessment <ArrowRight size={14}/></Link>
        </article>
        <article className="panel high-risk-panel"><div className="panel-head"><div><h2>High-risk SMEs</h2><p>Businesses rated high or critical</p></div><span className="count-badge">{high.length}</span></div><div className="high-list">{high.slice(0,4).map((item,index)=><Link to={`/assessments/${item.id}`} className="high-item" key={item.id}><span className={`high-avatar avatar-${index}`}>{item.business.slice(0,1)}</span><span className="high-copy"><b>{item.business}</b><small>{item.location}</small></span><span className="mini-score"><b>{item.score}</b><small>score</small></span><ArrowRight size={14} className="high-arrow"/></Link>)}</div>{high.length === 0 && <p className="empty-insight">No high-risk assessments in the available data.</p>}<Link to="/assessments/new" className="text-action full-action">Assess a business <ArrowRight size={14}/></Link></article></section>
        <footer className="dashboard-footer">© 2026 ClimaFi <span>Illustrative data from project mock fixtures</span><a href="#assessment-history">Assessment history</a></footer>
      </div>
    </main>
  </div>;
}

function Metric({title,value,note,icon,tone}:{title:string;value:string;note:React.ReactNode;icon:React.ReactNode;tone:string}) { return <article className="metric-card"><div className="metric-top"><span>{title}</span><span className={`metric-icon ${tone}`}>{icon}</span></div><b className="metric-value">{value}</b><div className={`metric-note ${tone}`}>{note}</div></article>; }

"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Activity, ArrowUpRight, Bell, CalendarDays, ChevronRight, Clock3, Gamepad2, Globe2, LayoutDashboard, Medal, Moon, Settings2, ShieldCheck, Sparkles, Sun, Trophy, Users, Zap } from "lucide-react";

type Theme = "system" | "light" | "dark";
type Section = "Overview" | "Leaderboard" | "Game history" | "Player history" | "Hall of fame" | "Settings";
const nav: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: "Overview", icon: LayoutDashboard }, { label: "Leaderboard", icon: Trophy },
  { label: "Game history", icon: Gamepad2 }, { label: "Player history", icon: Users },
  { label: "Hall of fame", icon: Medal }, { label: "Settings", icon: Settings2 },
];

export default function Home() {
  const [theme, setTheme] = useState<Theme>("system");
  const [section, setSection] = useState<Section>("Overview");
  const [notice, setNotice] = useState("Connect a Roblox account to start your first online streak.");
  const [showNotice, setShowNotice] = useState(true);
  useEffect(() => {
    const saved = window.localStorage.getItem("remoka-theme") as Theme | null;
    if (saved === "light" || saved === "dark" || saved === "system") setTheme(saved);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    root.classList.toggle("dark", dark);
    window.localStorage.setItem("remoka-theme", theme);
  }, [theme]);
  const nextTheme = () => setTheme((current) => current === "system" ? "dark" : current === "dark" ? "light" : "system");
  const themeLabel = theme === "system" ? "System theme" : theme === "dark" ? "Dark theme" : "Light theme";
  const active = nav.find((item) => item.label === section);
  const ActiveIcon = active?.icon ?? LayoutDashboard;

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setSection("Overview"); }}>
        <span className="brand-mark">r.</span><span><span className="brand-name">remoka</span><span className="brand-caption" style={{display:"block"}}>ROBLOX ACTIVITY</span></span>
      </a>
      <div className="nav-label">WORKSPACE</div>
      <nav className="nav-list" aria-label="Main navigation">{nav.map(({label,icon:Icon}) => <button key={label} className={`nav-item ${section===label?"active":""}`} onClick={() => setSection(label)}><Icon/><span>{label}</span>{section===label && <ChevronRight size={14} style={{marginLeft:"auto"}}/>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="sidebar-note"><div style={{display:"flex",alignItems:"center",gap:7,marginBottom:7}}><Sparkles size={13} color="var(--accent)"/><span className="sidebar-note-title">A fairer AFK race.</span></div><p>Presence is checked server-side. Unknown API responses never count as offline.</p></div>
        <div className="sidebar-profile"><div className="avatar-placeholder"><Users size={15}/></div><div className="profile-meta"><strong>Guest explorer</strong><span>Account not connected</span></div><ChevronRight size={14} color="var(--muted)"/></div>
      </div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="breadcrumb"><span className="mobile-brand"><span className="brand-mark">r.</span> remoka</span><span className="desktop-crumb"><span>Workspace</span><ChevronRight size={12} style={{display:"inline",verticalAlign:"middle",margin:"0 7px"}}/><strong>{section}</strong></span></div><div className="top-actions"><button className="icon-button" title={themeLabel} aria-label={themeLabel} onClick={nextTheme}>{theme==="light"?<Sun size={16}/>:theme==="dark"?<Moon size={16}/>:<Globe2 size={16}/>}</button><button className="icon-button" title="Notifications" aria-label="Notifications" onClick={()=>{setNotice("You are all caught up. Remoka will notify you when tracking is available.");setShowNotice(true);}}><Bell size={16}/></button><button className="button-primary" onClick={()=>{setNotice("Roblox account linking is coming after the OAuth credentials and redirect URL are configured.");setShowNotice(true);}}><Zap size={14}/> Connect Roblox</button></div></header>
      <div className="main-content">
        <div className="page-heading"><div><div className="eyebrow">YOUR ROBLOX COMPANION</div><h1>{section==="Overview"?"Your activity, at a glance.":section}</h1><p>{section==="Overview"?"A clearer picture of your online time. A fairer way to compete.":`Explore your ${section.toLowerCase()} on Remoka.`}</p></div>{section==="Overview"&&<button className="button-secondary" onClick={()=>setSection("Settings")}><Settings2 size={14}/> Preferences</button>}</div>
        {showNotice && <div className="status-banner"><div className="status-icon"><ShieldCheck size={17}/></div><div className="status-copy"><strong>Tracking is not connected yet</strong><span>{notice}</span></div><span className="status-pill">NOT CONNECTED</span><button className="icon-button" aria-label="Dismiss notice" onClick={()=>setShowNotice(false)} style={{width:27,height:27,border:0}}><span style={{fontSize:17}}>×</span></button></div>}
        {section==="Overview" ? <>
          <div className="stats-grid">
            <Stat icon={Clock3} label="CURRENT STREAK" value="—" foot="Connect Roblox to begin"/><Stat icon={Trophy} label="LONGEST STREAK" value="—" foot="Your personal record"/><Stat icon={Activity} label="TOTAL ONLINE TIME" value="—" foot="Across all tracked sessions"/><Stat icon={Gamepad2} label="GAMES DETECTED" value="—" foot="Experience history"/></div>
          <div className="content-grid"><section className="panel"><div className="panel-header"><div><div className="panel-title">Current online streak</div><div className="panel-subtitle">Your continuous Roblox presence</div></div><span className="status-pill">AWAITING LINK</span></div><div className="streak-empty"><div className="empty-orbit"><Clock3 size={24}/></div><strong>Your next record starts here.</strong><p>Link your Roblox account to let Remoka monitor your online presence in the background.</p><button className="button-primary" onClick={()=>{setNotice("Roblox OAuth is not configured yet. Add the required application credentials to enable secure account linking.");setShowNotice(true);}}><Zap size={13}/> Connect account</button></div></section>
            <section className="panel"><div className="panel-header"><div><div className="panel-title">Recent activity</div><div className="panel-subtitle">Your latest detected sessions</div></div><a className="panel-link" href="#" onClick={(e)=>{e.preventDefault();setSection("Game history");}}>View history <ArrowUpRight size={12} style={{display:"inline",verticalAlign:"middle"}}/></a></div><div className="mini-rows"><MiniRow icon={Gamepad2} title="No game sessions yet" detail="Your activity will appear here"/><MiniRow icon={Users} title="No player encounters" detail="Shared experiences, when available"/><MiniRow icon={CalendarDays} title="Waiting for first session" detail="Your timeline starts after linking"/></div></section></div>
          <div className="lower-grid"><section className="panel"><div className="panel-header"><div><div className="panel-title">Online activity</div><div className="panel-subtitle">Your weekly presence overview</div></div><span className="status-pill">7 DAYS</span></div><div className="chart-placeholder" aria-label="No activity data yet">{[28,42,34,58,47,68,39,52,30,64,43,25].map((h,i)=><div key={i} className="chart-bar" style={{"--h":`${h}%`} as CSSProperties}/>)}</div><div className="chart-caption"><span>Activity preview</span><span>No data collected</span></div></section><section className="panel"><div className="panel-header"><div><div className="panel-title">Global leaderboard</div><div className="panel-subtitle">The community’s longest active streaks</div></div><a className="panel-link" href="#" onClick={(e)=>{e.preventDefault();setSection("Leaderboard");}}>Explore <ArrowUpRight size={12} style={{display:"inline",verticalAlign:"middle"}}/></a></div><div className="rank-empty"><div><Trophy size={24} style={{margin:"0 auto 8px",opacity:.5}}/><div>Leaderboard will appear when verified<br/>players begin tracking.</div></div></div></section></div>
        </> : section==="Settings" ? <section className="panel" style={{maxWidth:720}}><div className="panel-header"><div><div className="panel-title">Preferences</div><div className="panel-subtitle">Make Remoka feel like yours.</div></div></div><div className="mini-row"><div className="mini-row-icon"><Sun size={16}/></div><div className="mini-row-copy"><strong>Appearance</strong><span>Choose how Remoka looks on this device</span></div><select aria-label="Appearance" value={theme} onChange={e=>setTheme(e.target.value as Theme)} style={{background:"var(--surface-2)",color:"var(--text)",border:"1px solid var(--line)",padding:"8px 10px",borderRadius:8,fontSize:11}}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div><div className="mini-row"><div className="mini-row-icon"><ShieldCheck size={16}/></div><div className="mini-row-copy"><strong>Presence integrity</strong><span>Unknown API responses will never break a streak.</span></div><span className="status-pill">ENFORCED</span></div><div className="mini-row"><div className="mini-row-icon"><Globe2 size={16}/></div><div className="mini-row-copy"><strong>Streak visibility</strong><span>Current streak and total online time are public by design.</span></div><span className="status-pill">PUBLIC</span></div></section> : <section className="panel" style={{maxWidth:760}}><div className="streak-empty"><div className="empty-orbit"><ActiveIcon size={24}/></div><strong>{section} is being prepared.</strong><p>This area will show verified Remoka data. We will not fill it with invented players, game sessions, or leaderboard scores.</p><button className="button-secondary" onClick={()=>setSection("Overview")}>Back to overview</button></div></section>}
        <div className="footer-note"><span>REMOKA</span> · Built for fair play. Presence data is subject to Roblox API availability.</div>
      </div>
    </main>
  </div>;
}

function Stat({icon:Icon,label,value,foot}:{icon:typeof Clock3;label:string;value:string;foot:string}){return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={15}/></span></div><div className="stat-value">{value}</div><div className="stat-foot">{foot}</div></div>}
function MiniRow({icon:Icon,title,detail}:{icon:typeof Gamepad2;title:string;detail:string}){return <div className="mini-row"><div className="mini-row-icon"><Icon size={15}/></div><div className="mini-row-copy"><strong>{title}</strong><span>{detail}</span></div><ChevronRight size={14} color="var(--muted)"/></div>}

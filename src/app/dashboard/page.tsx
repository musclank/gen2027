import "./dashboard.css";
import SessionGate from "./session-gate";

const workspaces = [
  { label: "NEXUS AI STUDIO", detail: "Multi-model chat and creative AI workspace", mark: "AI", state: "Preview" },
  { label: "Creator Studio", detail: "Ideas, drafts, and AI-assisted creation", mark: "02", state: "Coming next" },
  { label: "My Identity", detail: "Your public creator profile and portfolio", mark: "03", state: "Foundation" },
  { label: "Marketplace", detail: "Digital products and creator collections", mark: "05", state: "Planned" },
  { label: "Community", detail: "Memberships and direct fan support", mark: "04", state: "Planned" },
];

const activity = [
  { title: "Creator profile", detail: "Your identity workspace is ready to shape", status: "Start here" },
  { title: "Connect a wallet", detail: "Base wallet connection will be added in the next build", status: "Coming soon" },
  { title: "Publish your first work", detail: "Creator Studio publishing is on the roadmap", status: "In progress" },
];

export default function DashboardPage() {
  return (
    <SessionGate>
    <main className="dash-shell">
      <aside className="dash-sidebar">
        <a className="dash-brand" href="/"><span className="dash-brand-mark">C</span><span>CREATOR<span>OS</span></span></a>
        <div className="dash-side-label">WORKSPACE</div>
        <a className="dash-nav active" href="/dashboard"><span>⌂</span> Overview</a>
        <a className="dash-nav" href="/studio"><span>✦</span> NEXUS AI STUDIO</a>
        <a className="dash-nav" href="/#platform"><span>✳</span> Creator Studio</a>
        <a className="dash-nav" href="/#platform"><span>◈</span> My Identity</a>
        <a className="dash-nav" href="/#platform"><span>▦</span> Marketplace</a>
        <a className="dash-nav" href="/#platform"><span>◎</span> Community</a>
        <div className="dash-sidebar-bottom"><div className="dash-avatar">C</div><div><strong>Creator workspace</strong><small>Preview mode</small></div></div>
      </aside>

      <section className="dash-main">
        <header className="dash-topbar"><div><span className="dash-breadcrumb">WORKSPACE /</span> Overview</div><a href="/" className="dash-back">Back to website</a></header>
        <div className="dash-content">
          <div className="dash-welcome"><div><div className="dash-eyebrow"><i /> YOUR CREATOR HQ</div><h1>Build something<br /><em>that belongs to you.</em></h1><p>Your creator workspace is taking shape. Start with your identity, then bring your ideas, audience, and onchain activity together.</p></div><div className="dash-welcome-art"><div className="dash-art-ring ring-a"/><div className="dash-art-ring ring-b"/><div className="dash-art-core">C<span>.</span></div></div></div>

          <div className="dash-section-head"><div><span className="dash-kicker">YOUR TOOLKIT</span><h2>Creator workspace</h2></div><span className="dash-muted">5 modules</span></div>
          <div className="dash-modules">{workspaces.map((item) => <article className="dash-module" key={item.label}><div className="dash-module-top"><span>{item.mark}</span><span className="dash-module-state">{item.state}</span></div><h3>{item.label}</h3><p>{item.detail}</p><a href={item.label === "NEXUS AI STUDIO" ? "/studio" : "/#platform"}>Explore module <span>↗</span></a></article>)}</div>

          <div className="dash-lower">
            <section className="dash-panel"><div className="dash-panel-head"><div><span className="dash-kicker">GETTING STARTED</span><h2>Your next steps</h2></div><span className="dash-muted">Setup guide</span></div>{activity.map((item, i) => <div className="dash-activity" key={item.title}><span className="dash-step">{String(i + 1).padStart(2, "0")}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div><span className="dash-activity-status">{item.status}</span></div>)}</section>
            <section className="dash-panel dash-network"><span className="dash-kicker">ONCHAIN LAYER</span><h2>Built on Base.</h2><p>Wallet identity, USDC payments, creator ownership, and transparent earnings are planned for the next platform stages.</p><div className="dash-network-foot"><span className="dash-base-mark">B</span><span>BASE NETWORK</span><span className="dash-network-pill">INTEGRATION PLANNED</span></div></section>
          </div>
          <footer className="dash-footer"><span>CREATOR OS · WORKSPACE PREVIEW</span><span>Independent by nature. Open by design.</span></footer>
        </div>
      </section>
    </main>
    </SessionGate>
  );
}

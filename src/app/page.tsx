const features = [
  { number: "01", title: "Creator Studio", text: "Turn ideas into content, campaigns, and creative assets with an AI-powered workspace.", tag: "CREATE" },
  { number: "02", title: "Creator Identity", text: "Build a portable profile with your work, audience, wallet, and reputation in one place.", tag: "OWN" },
  { number: "03", title: "Digital Marketplace", text: "Publish and sell digital products, collections, templates, and premium experiences.", tag: "SELL" },
  { number: "04", title: "Community", text: "Bring your audience closer with memberships, gated spaces, and direct fan support.", tag: "CONNECT" },
  { number: "05", title: "Onchain Earnings", text: "Accept USDC, receive tips, and track every sale with transparent onchain settlement.", tag: "EARN" },
  { number: "06", title: "Growth Intelligence", text: "Understand your audience, content performance, campaigns, and revenue momentum.", tag: "GROW" }
];

export default function Home() {
  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">C</span> CREATOR<span className="brand-muted">OS</span></a>
        <div className="nav-links"><a href="#platform">Platform</a><a href="#vision">Vision</a><a href="#roadmap">Roadmap</a><a href="/dashboard">Workspace</a></div>
        <a className="nav-cta" href="/dashboard">Open workspace</a>
      </nav>

      <section className="hero" id="vision">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> THE CREATOR ECONOMY, REBUILT</div>
          <h1>Your work.<br /><em>Your world.</em><br />Your upside.</h1>
          <p className="hero-text">One operating system to create, connect, own, and earn. Built for the next generation of independent creators.</p>
          <div className="hero-actions"><a className="primary-btn" href="#platform">Explore the platform</a><a className="text-btn" href="#roadmap">See what’s coming</a></div>
          <div className="hero-note"><span className="note-line" /> AI-native <b>·</b> Web3-enabled <b>·</b> Creator-first</div>
        </div>
        <div className="hero-visual" aria-label="Creator OS platform preview">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="visual-core"><div className="core-symbol">C<span>.</span></div><div className="core-caption">CREATOR<br />ECONOMY OS</div></div>
          <div className="float-card card-top"><span className="mini-icon">✳</span><div><small>CREATIVE FLOW</small><strong>Idea → Impact</strong></div><span className="card-dot" /></div>
          <div className="float-card card-bottom"><span className="coin-icon">$</span><div><small>ONCHAIN PAYOUTS</small><strong>USDC · BASE</strong></div><span className="status-live">LIVE READY</span></div>
          <div className="visual-label label-left">CREATE<br />WITHOUT LIMITS</div><div className="visual-label label-right">OWN<br />YOUR VALUE</div>
        </div>
      </section>

      <section className="signal-row"><div><strong>ONE HOME</strong><span>for your creator business</span></div><div><strong>AI-NATIVE</strong><span>tools that move with you</span></div><div><strong>ONCHAIN</strong><span>ownership and payments</span></div><div><strong>GLOBAL</strong><span>built for creators everywhere</span></div></section>

      <section className="platform-section" id="platform">
        <div className="section-heading"><div><div className="eyebrow">THE CREATOR OS ECOSYSTEM</div><h2>Everything you need.<br /><em>Nothing holding you back.</em></h2></div><p>From the first spark to a sustainable creator business, every part of your journey works together.</p></div>
        <div className="feature-grid">{features.map((f) => <article className="feature-card" key={f.title}><div className="feature-top"><span>{f.tag}</span><span className="feature-number">{f.number}</span></div><h3>{f.title}</h3><p>{f.text}</p><div className="feature-line" /></article>)}</div>
      </section>

      <section className="roadmap" id="roadmap"><div className="eyebrow">BUILT IN LAYERS</div><h2>A stronger creator economy<br /><em>starts with better foundations.</em></h2><div className="roadmap-grid"><div><span>PHASE 01 · FOUNDATION</span><h3>Identity & workspace</h3><p>Profiles, authentication, wallet connection, and the creator dashboard.</p></div><div><span>PHASE 02 · CREATOR ECONOMY</span><h3>Create & monetize</h3><p>AI studio, publishing, marketplace, USDC payments, and tipping.</p></div><div><span>PHASE 03 · OPEN ECOSYSTEM</span><h3>Own & expand</h3><p>Collectibles, memberships, analytics, campaigns, and integrations.</p></div></div></section>

      <section className="closing" id="waitlist"><div className="eyebrow">THE NEXT CHAPTER IS YOURS</div><h2>Make what matters.<br /><em>Own what you build.</em></h2><p>CREATOR OS is building the infrastructure for a more open creator economy.</p><a className="primary-btn" href="https://github.com/musclank/gen2027" target="_blank" rel="noreferrer">Follow the build on GitHub</a></section>
      <footer><a className="brand" href="#"><span className="brand-mark">C</span> CREATOR<span className="brand-muted">OS</span></a><span>Independent by nature. Open by design.</span><span>© 2027 CREATOR OS</span></footer>
    </main>
  );
}
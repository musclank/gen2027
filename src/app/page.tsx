"use client";

import { useCallback, useRef, useState } from "react";
import { BarChart3, Layers3, RotateCcw, Sparkles, Store, UsersRound, WalletCards, X, ZoomIn, ZoomOut, UserRound } from "lucide-react";

const worlds = [
  { id: "studio", icon: Sparkles, name: "Creator Studio", label: "CREATE", x: 14, y: 18, description: "Turn raw ideas into standout content with an AI-native creative workspace.", details: ["AI-assisted ideas & writing", "Campaign and content planning", "Creative asset workspace"], color: "violet" },
  { id: "identity", icon: UserRound, name: "Creator Identity", label: "OWN", x: 57, y: 13, description: "A portable home for your work, reputation, audience, and wallet.", details: ["Public creator profile", "Portfolio and reputation", "Wallet identity"], color: "blue" },
  { id: "marketplace", icon: Store, name: "Marketplace", label: "SELL", x: 70, y: 56, description: "Turn your knowledge and creativity into digital products and experiences.", details: ["Digital products & collections", "Templates and premium content", "Creator storefronts"], color: "cyan" },
  { id: "community", icon: UsersRound, name: "Community", label: "CONNECT", x: 36, y: 66, description: "Build closer relationships through memberships and fan-powered spaces.", details: ["Membership experiences", "Token-gated access", "Fan support"], color: "pink" },
  { id: "earnings", icon: WalletCards, name: "Onchain Earnings", label: "EARN", x: 12, y: 53, description: "Accept USDC, receive tips, and track transparent creator earnings on Base.", details: ["USDC payments", "Direct tips and sales", "Onchain transaction history"], color: "green" },
  { id: "growth", icon: BarChart3, name: "Growth Intelligence", label: "GROW", x: 43, y: 38, description: "Understand your audience and make smarter decisions with useful insights.", details: ["Audience and engagement", "Campaign performance", "Revenue analytics"], color: "gold" }
];

type Point = { x: number; y: number };
type Pointer = { x: number; y: number };

export default function Home() {
  const [zoom, setZoom] = useState(0.72);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const [active, setActive] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const pointers = useRef(new Map<number, Pointer>());
  const lastPoint = useRef<Point | null>(null);
  const pinchDistance = useRef<number | null>(null);
  const canvas = useRef<HTMLDivElement>(null);

  const clampZoom = (value: number) => Math.min(2.4, Math.max(0.38, value));
  const zoomAt = useCallback((next: number) => setZoom(current => clampZoom(next)), []);
  const reset = () => { setZoom(0.72); setOffset({ x: 0, y: 0 }); setActive(null); };

  const focusWorld = (id: string) => {
    const world = worlds.find(item => item.id === id);
    if (!world) return;
    setActive(id);
    setZoom(1.48);
    setOffset({ x: (50 - world.x) * 5.1, y: (45 - world.y) * 4.2 });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 1) lastPoint.current = { x: event.clientX, y: event.clientY };
    if (pointers.current.size === 2) {
      const pts = [...pointers.current.values()];
      pinchDistance.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      const pts = [...pointers.current.values()];
      const distance = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (pinchDistance.current) zoomAt(zoom * (distance / pinchDistance.current));
      pinchDistance.current = distance;
      return;
    }
    const previous = lastPoint.current;
    if (previous) setOffset(current => ({ x: current.x + event.clientX - previous.x, y: current.y + event.clientY - previous.y }));
    lastPoint.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinchDistance.current = null;
    if (pointers.current.size === 0) { lastPoint.current = null; setDragging(false); }
    else lastPoint.current = [...pointers.current.values()][0];
  };

  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    zoomAt(zoom * (event.deltaY < 0 ? 1.09 : 0.92));
  };

  const selected = worlds.find(item => item.id === active);

  return (
    <main className="infinite-app">
      <div className="space-glow" />
      <header className="infinite-nav">
        <a className="brand" href="/" aria-label="Creator OS home"><span className="brand-mark"><Layers3 size={17} strokeWidth={2.2} /></span> CREATOR<span className="brand-muted">OS</span></a>
        <div className="nav-center"><span className="live-dot" /> THE CREATOR UNIVERSE</div>
        <a className="nav-login" href="/login">Sign in</a>
      </header>

      <div className="canvas-hint"><span>EXPLORE THE UNIVERSE</span><small>Drag to move · Scroll or pinch to zoom · Select a world to explore</small></div>

      <div
        ref={canvas}
        className={`infinite-canvas ${dragging ? "is-dragging" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      >
        <div className="universe-grid" style={{ transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) scale(${zoom})` }}>
          <div className="universe-ring ring-a" /><div className="universe-ring ring-b" /><div className="universe-ring ring-c" />
          <svg className="world-links" viewBox="0 0 1000 760" aria-hidden="true">
            <path d="M500 365 L190 170 M500 365 L700 145 M500 365 L810 540 M500 365 L400 650 M500 365 L150 510 M500 365 L600 400" />
            <path d="M190 170 L700 145 L810 540 L400 650 L150 510 Z" className="outer-link" />
          </svg>
          <div className="universe-core"><div className="core-halo" /><span className="core-letter">C<span>.</span></span><strong>CREATOR OS</strong><small>ONE UNIVERSE · MANY POSSIBILITIES</small></div>
          {worlds.map(world => (
            <button key={world.id} className={`world-node ${world.color} ${active === world.id ? "selected" : ""}`} style={{ left: `${world.x}%`, top: `${world.y}%` }} onClick={() => focusWorld(world.id)}>
              <span className="node-orbit" /><span className="node-icon"><world.icon size={23} strokeWidth={1.8} /></span><span className="node-label">{world.name}</span><small>{world.label}</small>
            </button>
          ))}
          <div className="universe-caption caption-one">CREATE WITHOUT LIMITS</div><div className="universe-caption caption-two">OWN YOUR VALUE</div>
          <div className="universe-caption caption-three">BUILT ON BASE</div>
        </div>
      </div>

      {selected && <aside className="world-detail">
        <button className="detail-close" onClick={() => setActive(null)} aria-label="Close details"><X size={18} /></button>
        <span className="detail-kicker">{selected.label} / CREATOR OS WORLD</span>
        <h2>{selected.name}</h2><p>{selected.description}</p>
        <ul>{selected.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        <a href="/dashboard" className="detail-link">Open workspace</a>
      </aside>}

      <div className="zoom-controls" aria-label="Canvas controls">
        <button onClick={() => zoomAt(zoom * 1.18)} aria-label="Zoom in"><ZoomIn size={16} /></button>
        <span>{Math.round(zoom * 100)}%</span>
        <button onClick={() => zoomAt(zoom / 1.18)} aria-label="Zoom out"><ZoomOut size={16} /></button>
        <i />
        <button onClick={reset} aria-label="Reset view"><RotateCcw size={13} /> Reset</button>
      </div>

      <div className="world-index"><span>DISCOVER A WORLD</span>{worlds.map(world => <button key={world.id} className={active === world.id ? "active" : ""} onClick={() => focusWorld(world.id)}>{world.name}</button>)}</div>
      <div className="canvas-footer"><span>CREATOR OS © 2027</span><span>CREATE · CONNECT · OWN · EARN</span><a href="/register">Start creating</a></div>
    </main>
  );
}

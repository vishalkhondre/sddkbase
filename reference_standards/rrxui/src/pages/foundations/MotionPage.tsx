import { useState } from "react";
import { Button } from "@/components/ui/button";

const easings = [
  { name: "ease-out", css: "cubic-bezier(0.16, 1, 0.3, 1)", usage: "Enter / appear transitions", token: "--ease-out" },
  { name: "ease-in", css: "cubic-bezier(0.55, 0.06, 0.68, 0.19)", usage: "Exit / disappear transitions", token: "--ease-in" },
  { name: "ease-in-out", css: "cubic-bezier(0.45, 0, 0.55, 1)", usage: "Move / resize transitions", token: "--ease-in-out" },
  { name: "spring", css: "cubic-bezier(0.34, 1.56, 0.64, 1)", usage: "Playful feedback (toasts, badges)", token: "--ease-spring" },
];

const durations = [
  { token: "instant", ms: 100, usage: "Hover states, focus rings, toggles" },
  { token: "fast", ms: 150, usage: "Tooltips, dropdowns, small reveals" },
  { token: "normal", ms: 250, usage: "Modals, drawers, page sections" },
  { token: "slow", ms: 400, usage: "Page transitions, large reveals" },
  { token: "deliberate", ms: 600, usage: "Onboarding, celebration animations" },
];

const principles = [
  { title: "Purposeful", desc: "Every animation must serve a functional purpose — guiding attention, confirming actions, or showing spatial relationships." },
  { title: "Subtle", desc: "Enterprise UIs demand restraint. Prefer micro-interactions over dramatic transitions. Users should feel smoothness, not notice animation." },
  { title: "Consistent", desc: "Use the same timing and easing tokens across all products. Inconsistent motion feels broken." },
  { title: "Performant", desc: "Animate only transform and opacity. Never animate layout properties (width, height, top, left) to avoid jank." },
];

function DemoBox({ label, className }: { label: string; className: string }) {
  const [active, setActive] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`w-16 h-16 rounded-md bg-secondary cursor-pointer ${className} ${active ? "translate-x-12 opacity-70" : ""}`}
        onClick={() => setActive(!active)}
        role="button"
        tabIndex={0}
        aria-label={`Demo ${label}`}
      />
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export default function MotionPage() {
  const [fadeIn, setFadeIn] = useState(false);
  const [scaleIn, setScaleIn] = useState(false);
  const [slideIn, setSlideIn] = useState(false);

  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Motion & Animation</h1>
      <p className="rrds-page-subtitle">
        Purposeful, subtle motion that enhances usability without distracting from content.
      </p>

      {/* Principles */}
      <h2 className="text-lg font-semibold mt-8 mb-4">Principles</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {principles.map((p) => (
          <div key={p.title} className="rrds-card">
            <h3 className="font-semibold text-sm mb-1">{p.title}</h3>
            <p className="text-sm text-muted-foreground">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Duration Scale */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Duration Scale</h2>
      <div className="rrds-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              <th className="text-left p-3 font-medium">Token</th>
              <th className="text-left p-3 font-medium">Duration</th>
              <th className="text-left p-3 font-medium">Visual</th>
              <th className="text-left p-3 font-medium">Usage</th>
            </tr>
          </thead>
          <tbody>
            {durations.map((d) => (
              <tr key={d.token} className="border-b last:border-0">
                <td className="p-3 font-mono text-xs text-secondary">--duration-{d.token}</td>
                <td className="p-3">{d.ms}ms</td>
                <td className="p-3">
                  <div className="w-full max-w-[200px] bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-secondary rounded-full animate-pulse"
                      style={{ width: `${Math.min((d.ms / 600) * 100, 100)}%` }}
                    />
                  </div>
                </td>
                <td className="p-3 text-muted-foreground">{d.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Easing Curves */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Easing Curves</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {easings.map((e) => (
          <div key={e.name} className="rrds-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm">{e.name}</h3>
              <code className="text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground">{e.token}</code>
            </div>
            <p className="text-xs text-muted-foreground mb-2">{e.usage}</p>
            <code className="text-[10px] text-secondary block font-mono">{e.css}</code>
          </div>
        ))}
      </div>

      {/* Live Demos */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Live Demos</h2>
      <p className="text-sm text-muted-foreground mb-4">Click the buttons to trigger animation patterns.</p>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rrds-card flex flex-col items-center gap-4">
          <h3 className="text-sm font-semibold">Fade In</h3>
          <div className="h-16 flex items-center justify-center">
            {fadeIn && (
              <div className="w-16 h-16 rounded-md bg-secondary animate-fade-in" />
            )}
            {!fadeIn && <div className="w-16 h-16 rounded-md border-2 border-dashed border-muted-foreground/30" />}
          </div>
          <Button size="sm" variant="outline" onClick={() => { setFadeIn(false); setTimeout(() => setFadeIn(true), 50); }}>
            Play
          </Button>
        </div>

        <div className="rrds-card flex flex-col items-center gap-4">
          <h3 className="text-sm font-semibold">Scale In</h3>
          <div className="h-16 flex items-center justify-center">
            {scaleIn && (
              <div className="w-16 h-16 rounded-md bg-success animate-scale-in" />
            )}
            {!scaleIn && <div className="w-16 h-16 rounded-md border-2 border-dashed border-muted-foreground/30" />}
          </div>
          <Button size="sm" variant="outline" onClick={() => { setScaleIn(false); setTimeout(() => setScaleIn(true), 50); }}>
            Play
          </Button>
        </div>

        <div className="rrds-card flex flex-col items-center gap-4">
          <h3 className="text-sm font-semibold">Slide In</h3>
          <div className="h-16 flex items-center justify-center overflow-hidden">
            {slideIn && (
              <div className="w-16 h-16 rounded-md bg-primary animate-slide-in" />
            )}
            {!slideIn && <div className="w-16 h-16 rounded-md border-2 border-dashed border-muted-foreground/30" />}
          </div>
          <Button size="sm" variant="outline" onClick={() => { setSlideIn(false); setTimeout(() => setSlideIn(true), 50); }}>
            Play
          </Button>
        </div>
      </div>

      {/* Hover Demo */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Interactive Easing</h2>
      <p className="text-sm text-muted-foreground mb-4">Click each box to see the easing in action.</p>
      <div className="flex flex-wrap gap-6 justify-center rrds-card">
        <DemoBox label="ease-out" className="transition-all duration-300 ease-out" />
        <DemoBox label="ease-in" className="transition-all duration-300 ease-in" />
        <DemoBox label="ease-in-out" className="transition-all duration-300 ease-in-out" />
        <DemoBox label="spring" className="transition-all duration-300" />
      </div>

      {/* Do's and Don'ts */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Do's and Don'ts</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rrds-card border-l-4 border-l-success">
          <h3 className="text-sm font-semibold text-success mb-2">✓ Do</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Animate <code className="text-xs bg-muted px-1 rounded">transform</code> and <code className="text-xs bg-muted px-1 rounded">opacity</code> only</li>
            <li>Use <code className="text-xs bg-muted px-1 rounded">ease-out</code> for elements entering</li>
            <li>Keep durations under 400ms for UI interactions</li>
            <li>Respect <code className="text-xs bg-muted px-1 rounded">prefers-reduced-motion</code></li>
            <li>Use consistent timing tokens across products</li>
          </ul>
        </div>
        <div className="rrds-card border-l-4 border-l-destructive">
          <h3 className="text-sm font-semibold text-destructive mb-2">✗ Don't</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Animate layout properties (width, height, margin)</li>
            <li>Use bouncy/spring easing for data-heavy UIs</li>
            <li>Add animation that blocks user interaction</li>
            <li>Loop animations unless indicating loading</li>
            <li>Use motion for purely decorative purposes</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

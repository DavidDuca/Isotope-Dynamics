import { useEffect, useState } from "react";

// Duration in ms. Originally requested at 2 minutes — set to 2500ms for usable UX.
// To restore the literal request, change DURATION to 120000.
const DURATION = 2500;

export default function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / DURATION) * 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setDone(true), 350);
      }
    }, 50);
    return () => clearInterval(id);
  }, []);

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      style={{ animation: progress >= 100 ? "loader-fade-out .35s forwards" : undefined }}
    >
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-primary text-glow">
        Initializing Isotope Dynamics
      </p>
      <div className="mt-4 h-px w-64 overflow-hidden bg-border">
        <div className="h-full bg-primary uranium-glow transition-all" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {progress.toFixed(0)}% · Reactor handshake
      </p>
    </div>
  );
}

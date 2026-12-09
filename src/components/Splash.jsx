import { useEffect, useState } from "react";

// Name first, then the two brown curtains slide apart and the website opens.
export default function Splash({ onDone }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => setOpen(true), 2600);
    const b = setTimeout(onDone, 3800);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [onDone]);

  return (
    <div className={`splash ${open ? "splash-open" : ""}`} role="status" aria-label="Loading Sahulat">
      <div className="splash-panel splash-l" />
      <div className="splash-panel splash-r" />
      <div className="splash-mark">
        <h1>
          {"Sahulat".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.13}s` }}>{c}</span>
          ))}
        </h1>
        <p>سہولت</p>
        <i />
        <small>Everyday services, one place</small>
      </div>
    </div>
  );
}

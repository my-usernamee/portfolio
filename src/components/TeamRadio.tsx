"use client";

import { useEffect, useRef, useState } from "react";

// "Team radio" on each F1 card: tap to play, the message types itself out while the bars bounce.
export default function TeamRadio({ text, call = "HARI" }: { text: string; call?: string }) {
  const [shown, setShown] = useState(0);
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const playing = on && shown < text.length;

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const play = () => {
    if (timer.current) clearInterval(timer.current);
    setOn(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(text.length);
    setShown(0);
    timer.current = setInterval(() => {
      setShown((n) => {
        if (n + 1 >= text.length && timer.current) clearInterval(timer.current);
        return n + 1;
      });
    }, 28);
  };

  return (
    <div className="mt-4">
      <button type="button" onClick={play} aria-expanded={on} className="route-tag !rotate-0" style={{ ["--tag" as string]: "var(--teal-bright)" }}>
        {on ? "↻ replay radio" : "▶ team radio"}
      </button>
      {on && (
        <div className="radio-box mt-3" role="status" aria-live="polite">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
            <span className="text-teal">{call}</span>
            <span className={`radio-bars ${playing ? "is-live" : ""}`} aria-hidden="true">
              <i /><i /><i /><i /><i />
            </span>
          </div>
          <p className="mt-1.5 font-mono text-[13px] leading-snug text-ink">
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
              {text.slice(0, shown)}
              {playing && <span className="text-teal">▍</span>}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

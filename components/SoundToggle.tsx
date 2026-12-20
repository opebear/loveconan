"use client";
import { useEffect, useState } from "react";
import { initSound, play, setOn } from "@/components/sound";

export default function SoundToggle() {
  const [on, set] = useState(true);
  useEffect(() => { set(initSound()); }, []);
  const toggle = () => { const v = !on; setOn(v); set(v); if (v) play("clack"); };
  return (
    <button type="button" className="soundbtn" onClick={toggle} aria-pressed={on} aria-label={on ? "Tắt âm thanh" : "Bật âm thanh"} title={on ? "Âm thanh đang bật, bấm để tắt" : "Âm thanh đang tắt, bấm để bật"}>
      <svg viewBox="0 0 24 24" fill="none" stroke="#2b1a04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="#2b1a04" />
        {on ? <path d="M16 9l5 6M21 9l-5 6" /> : <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />}
      </svg>
    </button>
  );
}

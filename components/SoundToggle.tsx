"use client";
import { useSyncExternalStore } from "react";
import { isOn, play, setOn, subscribeSound } from "@/components/sound";

export default function SoundToggle() {
  const on = useSyncExternalStore(subscribeSound, isOn, () => true);
  const toggle = () => { setOn(!on); play("clack"); };
  return (
    <button type="button" className="soundbtn" onClick={toggle} aria-pressed={on} aria-label="Âm thanh" title={on ? "Âm thanh đang bật, bấm để tắt" : "Âm thanh đang tắt, bấm để bật"}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        {on ? <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" /> : <path d="M16 9l5 6M21 9l-5 6" />}
      </svg>
    </button>
  );
}

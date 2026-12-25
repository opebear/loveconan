"use client";
import { useSyncExternalStore } from "react";
import { getAsk, install, onAsk } from "@/components/installer";

const never = () => () => {};
const where = () => {
  if (matchMedia("(display-mode: standalone)").matches) return "roi";
  const ua = navigator.userAgent;
  return /iPhone|iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? "ios" : "khac";
};

export default function InstallApp() {
  const ask = useSyncExternalStore(onAsk, getAsk, () => null);
  const at = useSyncExternalStore(never, where, () => "khac");
  return (
    <section className="cb-move" aria-labelledby="cb-app">
      <h2 id="cb-app">Cài như ứng dụng</h2>
      <p>LoveConan có biểu tượng riêng trên máy và vẫn mở được sổ, các chuyên đề khi mất mạng. Riêng video cần có mạng.</p>
      {at === "roi" ? <p className="cb-msg">Bạn đang dùng bản đã cài.</p>
        : ask ? <button type="button" className="btn gold" onClick={install}>Cài LoveConan</button>
        : at === "ios" ? <p className="cb-msg">Trong Safari, bấm nút Chia sẻ rồi chọn “Thêm vào MH chính”.</p>
        : <p className="cb-msg">Mở menu của trình duyệt rồi chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.</p>}
    </section>
  );
}

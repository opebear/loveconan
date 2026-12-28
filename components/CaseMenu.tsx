"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { play } from "@/components/sound";
import { cases } from "@/data/cases";
import "./CaseMenu.css";

const toss = [[90, -18], [-20, 14], [110, -10], [-10, 20], [60, -15], [30, 11]]; // [lệch ngang, góc xoay] lúc tệp quăng ra

// Mọi chuyên đề gộp vào một bìa hồ sơ trên thanh đầu trang, bấm vào thì thả danh sách xuống
export default function CaseMenu({ current }: { current?: string }) {
  const path = usePathname();
  const box = useRef<HTMLDetailsElement>(null);
  const name = cases.find((c) => c.slug === current)?.name;
  const close = () => box.current?.removeAttribute("open");

  useEffect(() => close(), [path]);
  useEffect(() => {
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) close(); };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !box.current?.open) return;
      close();
      box.current.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, []);

  return (
    <details className="files" ref={box} onToggle={(e) => { if (e.currentTarget.open) play("rustle"); }}>
      {/* Tên chuyên đề hiện bằng CSS: trang báo mất mạng được trả về ở mọi địa chỉ, để chữ trong HTML thì React báo lệch */}
      <summary>Hồ sơ<span data-name={name ? ` ${name}` : ""} /></summary>
      <nav aria-label="Các hồ sơ">
        <ul>
          {cases.map((c, i) => (
            <li key={c.slug} style={{ "--n": i, "--x": `${toss[i % 6][0]}px`, "--r": `${toss[i % 6][1]}deg` } as React.CSSProperties}>
              <Link href={`/ho-so/${c.slug}`} aria-current={c.slug === current ? "true" : undefined} onClick={close}>
                <i aria-hidden="true">{String(i + 1).padStart(2, "0")}</i>
                {c.name}
                <small>{c.episodes.length} vụ</small>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}

"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { play } from "@/components/sound";
import "./PersonCard.css";

type Props = { name: string; alias: string; role: string; blurb: string; color: string; art: string; photo?: string; links: { href: string; text: string }[] };

// Thẻ nhân vật: mặt trước là hình, bấm để lật sang mặt sau đọc thông tin
export default function PersonCard({ name, alias, role, blurb, color, art, photo, links }: Props) {
  const [open, setOpen] = useState(false);
  const front = useRef<HTMLButtonElement>(null), back = useRef<HTMLButtonElement>(null);
  const flip = (to: boolean) => {
    setOpen(to);
    play("rustle");
    requestAnimationFrame(() => (to ? back : front).current?.focus({ preventScroll: true })); // người dùng bàn phím đi theo mặt đang ngửa
  };
  return (
    <li className={`pc${open ? " open" : ""}`} style={{ "--c": color } as React.CSSProperties} onKeyDown={(e) => { if (e.key === "Escape" && open) flip(false); }}>
      <div className="pc-inner">
        <button ref={front} type="button" className="pc-face pc-front" onClick={() => flip(true)} aria-expanded={open} aria-label={`${name}. Bấm để lật thẻ`} inert={open}>
          {/* eslint-disable-next-line @next/next/no-img-element -- trang xuất tĩnh, không có máy chủ thu nhỏ ảnh */}
          {photo ? <img className="pc-art" src={photo} alt="" loading="lazy" /> : <span className="pc-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />}
          <span className="pc-name"><b>{name}</b><small>{role}</small></span>
        </button>
        <div className="pc-face pc-back" inert={!open} onClick={(e) => { if (!(e.target as Element).closest("a, button")) flip(false); }}>
          <h3>{name}</h3>
          {alias && <p className="pc-alias">{alias}</p>}
          <p className="pc-role">{role}</p>
          <p>{blurb}</p>
          {links.length > 0 && <p className="pc-links">{links.map((l) => <Link key={l.href} href={l.href}>{l.text}</Link>)}</p>}
          <button ref={back} type="button" className="pc-turn" onClick={() => flip(false)}>Lật lại</button>
        </div>
      </div>
    </li>
  );
}

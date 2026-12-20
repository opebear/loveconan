"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cases, caseOfEpisode } from "@/data/cases";
import "./CaseMenu.css";

export default function CaseMenu() {
  const path = usePathname();
  const [, section, key] = path.split("/");
  const current =
    (section === "ho-so" ? cases.find((c) => c.slug === key) : section === "xem" ? caseOfEpisode(key) : null) ?? cases[0];

  return (
    <details className="cases">
      <summary>Hồ sơ {current.name}</summary>
      <ul>
        {cases.map((c, i) => (
          <li key={c.slug} style={{ "--n": i, "--x": `${[90, -20, 110, -10, 60][i % 5]}px`, "--r": `${[-18, 14, -10, 20, -15][i % 5]}deg` } as React.CSSProperties}>
            <Link href={i === 0 ? "/" : `/ho-so/${c.slug}`} className={c === current ? "on" : ""}
              onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}>
              <i>0{i + 1}</i>
              {c.name}
              <small>{c.episodes.length} hồ sơ</small>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

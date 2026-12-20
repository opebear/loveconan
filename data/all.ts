import { cases } from "./cases";

export type Flat = { id: string; number: string; title: string; note: string; color: string; caseSlug: string; caseName: string };

// Toàn bộ tập của mọi hồ sơ, xếp theo số tập
export const all: Flat[] = cases
  .flatMap((c) => c.episodes.map((e) => ({ id: e.id, number: e.number, title: e.title, note: e.note, color: e.color, caseSlug: c.slug, caseName: c.name })))
  .sort((a, b) => parseInt(a.number) - parseInt(b.number));

// Bỏ tập trùng số giữa các hồ sơ (ví dụ tập 1), gom tên hồ sơ lại
export const unique: (Flat & { cases: string[] })[] = all.reduce<(Flat & { cases: string[] })[]>((acc, e) => {
  const n = parseInt(e.number);
  const hit = acc.find((x) => parseInt(x.number) === n);
  if (hit) hit.cases.push(e.caseName);
  else acc.push({ ...e, cases: [e.caseName] });
  return acc;
}, []);

export const norm = (s: string) => s.normalize("NFD").toLowerCase().replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

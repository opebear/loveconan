import { cases } from "./cases";
import type { Episode } from "./episodes";

export type Flat = Episode & { caseSlug: string; caseName: string };

// Toàn bộ tập của mọi chuyên đề, xếp theo số tập bản Việt
export const all: Flat[] = cases
  .flatMap((c) => c.episodes.map((e) => ({ ...e, caseSlug: c.slug, caseName: c.name })))
  .sort((a, b) => parseInt(a.number) - parseInt(b.number));

export const byId = new Map(all.map((e) => [e.id, e]));

export const norm = (s: string) => s.normalize("NFD").toLowerCase().replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

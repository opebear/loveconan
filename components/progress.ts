"use client";
// Tiến độ xem, phần đang xem, phiếu chấm, lời đoán và tùy chọn; lưu trên trình duyệt của người xem (localStorage), không cần máy chủ
import { useSyncExternalStore } from "react";

export type Side = "dong" | "tay";
export type Mark = "" | "trung" | "gan" | "truot";
export type Guess = { way: string; text: string; mark: Mark };
type Snap = { watched: string[]; last: string | null; parts: Record<string, number>; votes: Record<string, Side>; guesses: Record<string, Guess>; hide: boolean };

const KEYS = { watched: "loveconan:watched", last: "loveconan:last", parts: "loveconan:parts", votes: "loveconan:votes", guesses: "loveconan:guesses", hide: "loveconan:hide" };
const EMPTY: Snap = { watched: [], last: null, parts: {}, votes: {}, guesses: {}, hide: true };

let snap: Snap | null = null;
const subs = new Set<() => void>();

const json = (key: string): unknown => { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; } };

// Dữ liệu trên máy hoặc trong mã chuyển có thể hỏng hay bị sửa tay: chỉ giữ phần đúng kiểu
const rec = (v: unknown) => (v && typeof v === "object" && !Array.isArray(v) ? Object.entries(v) : []);
const cleanWatched = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string"))] : []);
const cleanParts = (v: unknown) => Object.fromEntries(rec(v).filter(([, n]) => Number.isInteger(n) && (n as number) >= 0)) as Snap["parts"];
const cleanVotes = (v: unknown) => Object.fromEntries(rec(v).filter(([, s]) => s === "dong" || s === "tay")) as Snap["votes"];
const cleanGuesses = (v: unknown) =>
  Object.fromEntries(rec(v).flatMap(([id, g]) => {
    const { way, text, mark } = (g ?? {}) as Partial<Guess>;
    if (typeof way !== "string") return [];
    return [[id, { way, text: typeof text === "string" ? text.slice(0, 200) : "", mark: mark === "trung" || mark === "gan" || mark === "truot" ? mark : "" }]];
  })) as Snap["guesses"];

const read = (): Snap => {
  try {
    return {
      watched: cleanWatched(json(KEYS.watched)),
      last: localStorage.getItem(KEYS.last),
      parts: cleanParts(json(KEYS.parts)),
      votes: cleanVotes(json(KEYS.votes)),
      guesses: cleanGuesses(json(KEYS.guesses)),
      hide: localStorage.getItem(KEYS.hide) !== "0", // mặc định giấu tình tiết
    };
  } catch {
    return EMPTY;
  }
};
const get = () => (snap ??= read());
const emit = () => { snap = read(); subs.forEach((f) => f()); };
const put = (key: string, value: unknown) => { try { localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value)); } catch {} };
const save = (key: string, value: unknown) => { put(key, value); emit(); };
const subscribe = (f: () => void) => {
  subs.add(f);
  const onStorage = (e: StorageEvent) => { if (e.key === null || Object.values(KEYS).includes(e.key)) emit(); }; // đồng bộ giữa các tab
  window.addEventListener("storage", onStorage);
  return () => { subs.delete(f); window.removeEventListener("storage", onStorage); };
};

// Máy chủ luôn trả EMPTY; trình duyệt đọc localStorage sau khi gắn kết
export const useProgress = () => useSyncExternalStore(subscribe, get, () => EMPTY);

export function setWatched(id: string, on: boolean) {
  const s = new Set(get().watched);
  if (on) s.add(id); else s.delete(id);
  save(KEYS.watched, [...s]);
}

export const setLast = (id: string) => save(KEYS.last, id);
export const setPart = (id: string, i: number) => save(KEYS.parts, { ...get().parts, [id]: i });
export const setHide = (on: boolean) => save(KEYS.hide, on ? "1" : "0");

// Bấm lại đúng bên đã chấm thì rút phiếu
export function vote(id: string, side: Side) {
  const v = { ...get().votes };
  if (v[id] === side) delete v[id]; else v[id] = side;
  save(KEYS.votes, v);
}

// Lời đoán của câu đố Kaito Kid; null là bỏ lời đoán
export function setGuess(id: string, g: Guess | null) {
  const v = { ...get().guesses };
  if (g) v[id] = g; else delete v[id];
  save(KEYS.guesses, v);
}

// Mã chuyển sổ sang máy khác: "LC1." + JSON mã hóa base64url
const PREFIX = "LC1.";
export function exportCode() {
  const { watched, last, parts, votes, guesses } = get();
  const bytes = new TextEncoder().encode(JSON.stringify({ w: watched, l: last, p: parts, v: votes, g: guesses }));
  return PREFIX + btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

// Gộp sổ từ mã vào sổ trên máy này, không xóa gì đang có. Trả về số tập đã xem mới thêm, hoặc null nếu mã hỏng.
export function importCode(code: string): number | null {
  const raw = code.replace(/\s/g, "");
  if (!raw.startsWith(PREFIX)) return null;
  try {
    const bin = atob(raw.slice(PREFIX.length).replaceAll("-", "+").replaceAll("_", "/"));
    const d = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))) as Record<string, unknown>;
    if (!d || !Array.isArray(d.w)) return null;
    const now = get(), watched = cleanWatched([...now.watched, ...d.w]);
    put(KEYS.watched, watched);
    put(KEYS.parts, { ...now.parts, ...cleanParts(d.p) });
    put(KEYS.votes, { ...now.votes, ...cleanVotes(d.v) });
    put(KEYS.guesses, { ...now.guesses, ...cleanGuesses(d.g) });
    if (typeof d.l === "string") put(KEYS.last, d.l);
    emit();
    return watched.length - now.watched.length;
  } catch {
    return null;
  }
}

"use client";
// Tiến độ xem, phiếu chấm và tùy chọn, lưu trên trình duyệt của người xem (localStorage), không cần máy chủ
import { useSyncExternalStore } from "react";

export type Side = "dong" | "tay";
type Snap = { watched: string[]; last: string | null; votes: Record<string, Side>; hide: boolean };

const KEYS = { watched: "loveconan:watched", last: "loveconan:last", votes: "loveconan:votes", hide: "loveconan:hide" };
const EMPTY: Snap = { watched: [], last: null, votes: {}, hide: true };

let snap: Snap | null = null;
const subs = new Set<() => void>();

const json = (key: string): unknown => { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; } };
const read = (): Snap => {
  try {
    const w = json(KEYS.watched), v = json(KEYS.votes);
    return {
      watched: Array.isArray(w) ? w.filter((x) => typeof x === "string") : [],
      last: localStorage.getItem(KEYS.last),
      votes: v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(([, s]) => s === "dong" || s === "tay")) : {},
      hide: localStorage.getItem(KEYS.hide) !== "0", // mặc định giấu tình tiết
    };
  } catch {
    return EMPTY;
  }
};
const get = () => (snap ??= read());
const emit = () => { snap = read(); subs.forEach((f) => f()); };
const save = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch {} emit(); };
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
  save(KEYS.watched, JSON.stringify([...s]));
}

export const setLast = (id: string) => save(KEYS.last, id);
export const setHide = (on: boolean) => save(KEYS.hide, on ? "1" : "0");

// Bấm lại đúng bên đã chấm thì rút phiếu
export function vote(id: string, side: Side) {
  const v = { ...get().votes };
  if (v[id] === side) delete v[id]; else v[id] = side;
  save(KEYS.votes, JSON.stringify(v));
}

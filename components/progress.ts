"use client";
// Tiến độ xem lưu trên trình duyệt của người xem (localStorage), không cần máy chủ
import { useSyncExternalStore } from "react";

const KEY = "loveconan:watched";
const LAST = "loveconan:last";
type Snap = { watched: string[]; last: string | null };
const EMPTY: Snap = { watched: [], last: null };

let snap: Snap | null = null;
const subs = new Set<() => void>();

const read = (): Snap => {
  try {
    const w = JSON.parse(localStorage.getItem(KEY) || "[]");
    return { watched: Array.isArray(w) ? w.filter((x) => typeof x === "string") : [], last: localStorage.getItem(LAST) };
  } catch {
    return EMPTY;
  }
};
const get = () => (snap ??= read());
const emit = () => { snap = read(); subs.forEach((f) => f()); };
const subscribe = (f: () => void) => {
  subs.add(f);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY || e.key === LAST) emit(); }; // đồng bộ giữa các tab
  window.addEventListener("storage", onStorage);
  return () => { subs.delete(f); window.removeEventListener("storage", onStorage); };
};

// Máy chủ luôn trả EMPTY; trình duyệt đọc localStorage sau khi gắn kết
export const useProgress = () => useSyncExternalStore(subscribe, get, () => EMPTY);

export function setWatched(id: string, on: boolean) {
  const s = new Set(get().watched);
  if (on) s.add(id); else s.delete(id);
  try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch {}
  emit();
}

export function setLast(id: string) {
  try { localStorage.setItem(LAST, id); } catch {}
  emit();
}

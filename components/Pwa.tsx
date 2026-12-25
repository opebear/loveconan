"use client";
import { useEffect } from "react";
import { startPwa } from "@/components/installer";

// Bật chế độ ứng dụng: lưu trang đã mở để xem lại khi mất mạng
export default function Pwa() {
  useEffect(() => startPwa(), []);
  return null;
}

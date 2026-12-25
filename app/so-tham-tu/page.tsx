import type { Metadata } from "next";
import Casebook from "@/components/Casebook";

export const metadata: Metadata = { title: "Sổ thám tử", description: "Hồ sơ, thư, huy hiệu, vé tàu và bưu thiếp bạn đã gom được ở cả năm chuyên đề." };

export default function Page() {
  return <Casebook />;
}

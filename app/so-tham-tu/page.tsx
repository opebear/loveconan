import type { Metadata } from "next";
import Casebook from "@/components/Casebook";

export const metadata: Metadata = { title: "Sổ thám tử", description: "Hồ sơ, thư, huy hiệu, vé tàu, bưu thiếp và những ô cửa sáng bạn đã gom được ở cả sáu chuyên đề." };

export default function Page() {
  return <Casebook />;
}

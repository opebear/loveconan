import Casebook from "@/components/Casebook";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta({ title: "Sổ thám tử: theo dõi các tập Conan đã xem", description: "Hồ sơ, thư, huy hiệu, vé tàu, bưu thiếp và những ô cửa sáng bạn đã gom được ở cả sáu chuyên đề.", path: "/so-tham-tu" });

export default function Page() {
  return <Casebook />;
}

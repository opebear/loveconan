import ai129 from "@/art/canh/ai-129.svg";
import ai176 from "@/art/canh/ai-176.svg";
import ai230 from "@/art/canh/ai-230.svg";
import ai340 from "@/art/canh/ai-340.svg";
import ai699 from "@/art/canh/ai-699.svg";
import ai701 from "@/art/canh/ai-701.svg";
import den1 from "@/art/canh/den-1.svg";
import den129 from "@/art/canh/den-129.svg";
import den176 from "@/art/canh/den-176.svg";
import den345 from "@/art/canh/den-345.svg";
import den425 from "@/art/canh/den-425.svg";
import den491 from "@/art/canh/den-491.svg";
import ga1 from "@/art/canh/ga-1.svg";
import ga2 from "@/art/canh/ga-2.svg";
import ga3 from "@/art/canh/ga-3.svg";
import ga4 from "@/art/canh/ga-4.svg";
import ga5 from "@/art/canh/ga-5.svg";
import ga6 from "@/art/canh/ga-6.svg";
import kid76 from "@/art/canh/kid-76.svg";
import kid219 from "@/art/canh/kid-219.svg";
import kid356 from "@/art/canh/kid-356.svg";
import kid469 from "@/art/canh/kid-469.svg";
import kid515 from "@/art/canh/kid-515.svg";
import kid537 from "@/art/canh/kid-537.svg";
import nhi4 from "@/art/canh/nhi-4.svg";
import nhi165 from "@/art/canh/nhi-165.svg";
import nhi509 from "@/art/canh/nhi-509.svg";
import nhi563 from "@/art/canh/nhi-563.svg";
import nhi571 from "@/art/canh/nhi-571.svg";
import nhi880 from "@/art/canh/nhi-880.svg";
import ran1 from "@/art/canh/ran-1.svg";
import ran188 from "@/art/canh/ran-188.svg";
import ran286 from "@/art/canh/ran-286.svg";
import ran521 from "@/art/canh/ran-521.svg";
import ran616 from "@/art/canh/ran-616.svg";
import ran927 from "@/art/canh/ran-927.svg";

// Cảnh riêng của từng tập, vẽ bằng npm run ve-hinh. Tập chưa có cảnh thì dùng biểu tượng và màn chờ chung của chuyên đề.
const scenes: Record<string, { src: string }> = {
  "1": den1, "129": den129, "176": den176, "345": den345, "425": den425, "491": den491,
  "ai-129": ai129, "ai-176": ai176, "ai-230": ai230, "ai-340": ai340, "ai-699": ai699, "ai-701": ai701,
  "kid-76": kid76, "kid-219": kid219, "kid-356": kid356, "kid-469": kid469, "kid-515": kid515, "kid-537": kid537,
  "nhi-4": nhi4, "nhi-165": nhi165, "nhi-509": nhi509, "nhi-563": nhi563, "nhi-571": nhi571, "nhi-880": nhi880,
  // Vé tàu: sáu ga của một tuyến tàu tự nghĩ ra, theo thứ tự vé, không minh họa nội dung tập
  "heiji-48": ga1, "heiji-57": ga2, "heiji-77": ga3, "heiji-118": ga4, "heiji-141": ga5, "heiji-174": ga6,
  "ran-1": ran1, "ran-188": ran188, "ran-286": ran286, "ran-521": ran521, "ran-616": ran616, "ran-927": ran927,
};

export const hasScene = (id: string) => id in scenes;

// live: cho cảnh chuyển động (tuyết, mưa, lửa, khói), chỉ dùng ở khung lớn. Máy đặt giảm chuyển động thì lấy bản đứng yên.
// alt để trống khi tên tập đã ghi ngay cạnh hình.
export default function Scene({ id, live = false, className = "scene", alt = "" }: { id: string; live?: boolean; className?: string; alt?: string }) {
  const { src } = scenes[id];
  return (
    <picture>
      {live && <source media="(prefers-reduced-motion: reduce)" srcSet={src} />}
      <img className={className} src={live ? `${src}#dong` : src} width={1600} height={900} alt={alt} decoding="async" loading={live ? "eager" : "lazy"} fetchPriority={live ? "high" : undefined} />
    </picture>
  );
}

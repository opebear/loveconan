import ai129 from "@/art/canh/ai-129.svg";
import ai176 from "@/art/canh/ai-176.svg";
import ai230 from "@/art/canh/ai-230.svg";
import ai340 from "@/art/canh/ai-340.svg";
import ai699 from "@/art/canh/ai-699.svg";
import ai701 from "@/art/canh/ai-701.svg";
import kid76 from "@/art/canh/kid-76.svg";
import kid219 from "@/art/canh/kid-219.svg";
import kid356 from "@/art/canh/kid-356.svg";
import kid469 from "@/art/canh/kid-469.svg";
import kid515 from "@/art/canh/kid-515.svg";
import kid537 from "@/art/canh/kid-537.svg";

// Cảnh riêng của từng tập, vẽ bằng npm run ve-hinh. Tập chưa có cảnh thì dùng biểu tượng và màn chờ chung của chuyên đề.
const scenes: Record<string, { src: string }> = {
  "ai-129": ai129, "ai-176": ai176, "ai-230": ai230, "ai-340": ai340, "ai-699": ai699, "ai-701": ai701,
  "kid-76": kid76, "kid-219": kid219, "kid-356": kid356, "kid-469": kid469, "kid-515": kid515, "kid-537": kid537,
};

export const hasScene = (id: string) => id in scenes;

// live: cho cảnh chuyển động (tuyết, lửa, khói), chỉ dùng ở khung lớn. Máy đặt giảm chuyển động thì lấy bản đứng yên.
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

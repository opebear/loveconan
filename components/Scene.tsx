import ai129 from "@/art/canh/ai-129.svg";
import ai176 from "@/art/canh/ai-176.svg";
import ai230 from "@/art/canh/ai-230.svg";
import ai340 from "@/art/canh/ai-340.svg";
import ai699 from "@/art/canh/ai-699.svg";
import ai701 from "@/art/canh/ai-701.svg";

// Cảnh riêng của từng tập, vẽ bằng npm run ve-hinh. Tập chưa có cảnh thì dùng biểu tượng và màn chờ chung của chuyên đề.
const scenes: Record<string, { src: string }> = { "ai-129": ai129, "ai-176": ai176, "ai-230": ai230, "ai-340": ai340, "ai-699": ai699, "ai-701": ai701 };

export const hasScene = (id: string) => id in scenes;

// live: cho cảnh chuyển động (tuyết, lửa, khói), chỉ dùng ở khung lớn. Máy đặt giảm chuyển động thì lấy bản đứng yên.
export default function Scene({ id, live = false, className = "scene" }: { id: string; live?: boolean; className?: string }) {
  const { src } = scenes[id];
  return (
    <picture>
      {live && <source media="(prefers-reduced-motion: reduce)" srcSet={src} />}
      <img className={className} src={live ? `${src}#dong` : src} width={1600} height={900} alt="" decoding="async" loading={live ? "eager" : "lazy"} />
    </picture>
  );
}

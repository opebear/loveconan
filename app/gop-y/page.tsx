import FeedbackForm from "@/components/FeedbackForm";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta({ title: "Báo lỗi và góp ý", description: "Báo tập sai link, thông tin chưa đúng hoặc đề nghị thêm chuyên đề Conan mới cho LoveConan.", path: "/gop-y" });

export default function Page() {
  return (
    <main className="page">
      <h1 className="pt">Báo lỗi và góp ý</h1>
      <p className="lead">Tập sai link, thông tin chưa đúng hoặc muốn thêm hồ sơ mới, cứ cho chúng tôi biết.</p>
      <FeedbackForm />
    </main>
  );
}

import FeedbackForm from "@/components/FeedbackForm";

export const metadata = { title: "Báo lỗi và góp ý · Hồ sơ Áo Đen" };

export default function Page() {
  return (
    <main className="page">
      <h1 className="pt">Báo lỗi và góp ý</h1>
      <p className="lead">Tập sai link, thông tin chưa đúng hoặc muốn thêm hồ sơ mới, cứ cho chúng tôi biết.</p>
      <FeedbackForm />
    </main>
  );
}

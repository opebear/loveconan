// Dữ liệu cấu trúc cho máy tìm kiếm, không hiện trên trang
export default function JsonLd({ data }: { data: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

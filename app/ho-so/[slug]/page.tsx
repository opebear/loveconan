import { Suspense } from "react";
import { notFound } from "next/navigation";
import Board from "@/components/Board";
import KidBoard from "@/components/KidBoard";
import { cases } from "@/data/cases";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

async function CaseContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const file = cases.find((c) => c.slug === slug);
  if (!file) notFound();
  // Chuyên đề đã có giao diện riêng; các chuyên đề còn lại tạm dùng bảng điều tra chung
  if (slug === "kaito-kid") return <KidBoard file={file} />;
  return <main className="cork"><Board file={file} /></main>;
}

export default function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <CaseContent params={params} />
    </Suspense>
  );
}

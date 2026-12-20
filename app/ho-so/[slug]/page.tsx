import { Suspense } from "react";
import { notFound } from "next/navigation";
import Board from "@/components/Board";
import { cases } from "@/data/cases";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

async function CaseContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const file = cases.find((c) => c.slug === slug);
  if (!file) notFound();
  return <Board file={file} />;
}

export default function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="cork">
      <Suspense fallback={null}>
        <CaseContent params={params} />
      </Suspense>
    </main>
  );
}

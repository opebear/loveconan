import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Board from "@/components/Board";
import DenBoard from "@/components/DenBoard";
import EpisodeTable from "@/components/EpisodeTable";
import HaibaraBoard from "@/components/HaibaraBoard";
import HeijiBoard from "@/components/HeijiBoard";
import JsonLd from "@/components/JsonLd";
import KidBoard from "@/components/KidBoard";
import NhiBoard from "@/components/NhiBoard";
import RanBoard from "@/components/RanBoard";
import { cases } from "@/data/cases";
import { caseData, caseMeta } from "@/data/seo";

type Props = { params: Promise<{ slug: string }> };

// Mỗi chuyên đề một giao diện. Chuyên đề mới chưa có giao diện riêng thì tự dùng bảng điều tra chung (Board).
const boards: Record<string, typeof DenBoard> = {
  "ao-den": DenBoard,
  "kaito-kid": KidBoard,
  "tham-tu-nhi": NhiBoard,
  "hattori-heiji": HeijiBoard,
  "shinichi-ran": RanBoard,
  "haibara-ai": HaibaraBoard,
};

export const dynamicParams = false;
export const generateStaticParams = () => cases.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const file = cases.find((c) => c.slug === slug);
  return file ? caseMeta(file) : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const file = cases.find((c) => c.slug === slug);
  if (!file) notFound();
  const Themed = boards[slug];
  return (
    <>
      <JsonLd data={caseData(file)} />
      {Themed ? <Themed file={file} /> : <main className="cork"><Board file={file} /></main>}
      <EpisodeTable file={file} />
    </>
  );
}

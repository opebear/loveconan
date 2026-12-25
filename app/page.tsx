import Doors from "@/components/Doors";
import { inlineArt } from "@/components/inlineArt";
import JsonLd from "@/components/JsonLd";
import { cases } from "@/data/cases";
import { abs, homeData } from "@/data/seo";

export const metadata = { alternates: { canonical: abs() } };

export default function Home() {
  return (
    <>
      <JsonLd data={homeData} />
      <Doors art={Object.fromEntries(cases.map((c) => [c.slug, inlineArt(`cua/${c.slug}`)]))} />
    </>
  );
}

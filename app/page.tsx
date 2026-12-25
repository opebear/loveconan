import Doors from "@/components/Doors";
import { inlineArt } from "@/components/inlineArt";
import { cases } from "@/data/cases";

export default function Home() {
  return <Doors art={Object.fromEntries(cases.map((c) => [c.slug, inlineArt(`cua/${c.slug}`)]))} />;
}

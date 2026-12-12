import { notFound } from "next/navigation";
import { Marketing } from "@/components/site/Blocks";
import { solutions } from "@/lib/content/products";

export function generateStaticParams() { return Object.keys(solutions).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = solutions[(await params).slug];
  return p ? { title: p.title, description: p.intro } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = solutions[(await params).slug];
  if (!page) notFound();
  return <Marketing page={page} />;
}

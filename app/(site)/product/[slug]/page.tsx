import { notFound } from "next/navigation";
import { Marketing } from "@/components/site/Blocks";
import { products } from "@/lib/content/products";

export function generateStaticParams() { return Object.keys(products).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = products[(await params).slug];
  return p ? { title: p.title, description: p.intro } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = products[(await params).slug];
  if (!page) notFound();
  return <Marketing page={page} />;
}

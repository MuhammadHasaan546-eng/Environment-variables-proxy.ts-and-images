import { getLeistungBySlug } from "@/lib/leistungen";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getLeistungBySlug(slug);

  if (!item) {
    return { title: "Leistung nicht gefunden" };
  }

  return {
    title: `${item.title} | Leistungen`,
    description: item.summary,
  };
}

export default async function LeistungDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getLeistungBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <main>
      <h1>{item.title}</h1>
      <p>{item.summary}</p>
      <p>Richtpreis: {item.priceEur} EUR</p>
    </main>
  );
}

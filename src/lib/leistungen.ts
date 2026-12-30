export interface Leistung {
  slug: string;
  title: string;
  summary: string;
  priceEur: number;
}

export const LEISTUNGEN: Leistung[] = [
  {
    slug: "web-entwicklung",
    title: "Webentwicklung",
    summary: "Moderne Webseiten und Full-Stack-Anwendungen mit Next.js.",
    priceEur: 1200,
  },
  {
    slug: "seo-audit",
    title: "Technisches SEO-Audit",
    summary: "Analyse von Performance, Metadata, Indexierung und Struktur.",
    priceEur: 450,
  },
 
];

export function getLeistungBySlug(slug: string): Leistung | undefined {
  return LEISTUNGEN.find((item) => item.slug === slug);
}
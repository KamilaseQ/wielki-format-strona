import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import CarriersPage from "@/features/carriers/CarriersPage";
import { cities } from "@/lib/cities";

const realMetadata: Metadata = {
  title: "Mapa nośników reklamowych",
  description:
    "Interaktywna mapa nośników billboardowych w województwie mazowieckim. Poznaj lokalizacje, formaty i rozmieszczenie ponad 1400 nośników.",
  alternates: {
    canonical: "https://wielkiformat.pl/nosniki",
  },
  keywords: [
    "mapa billboardów",
    "mapa nośników reklamowych",
    "billboardy mazowieckie",
    "billboardy Warszawa",
    "lokalizacje billboardów",
    "nośniki reklamowe mazowieckie",
    "wynajem billboardów mazowieckie",
  ],
  openGraph: {
    title: "Mapa nośników reklamowych - Wielkiformat.pl",
    description:
      "Interaktywna mapa nośników billboardowych w województwie mazowieckim.",
    url: "https://wielkiformat.pl/nosniki",
  },
};

export const metadata: Metadata = realMetadata;

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://wielkiformat.pl" },
    { "@type": "ListItem", position: 2, name: "Mapa nośników", item: "https://wielkiformat.pl/nosniki" },
  ],
};

const cityListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Lokalizacje nośników w miastach Mazowsza",
  itemListElement: cities.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `https://wielkiformat.pl/${c.slug}`,
    name: `Billboardy ${c.name}`,
  })),
};

export default function Page() {
  return (
    <ThemeProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityListJsonLd) }}
      />
      <CarriersPage />
    </ThemeProvider>
  );
}

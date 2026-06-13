import { notFound } from "next/navigation";
import { paintings } from "@/lib/data";
import PaintingDetail from "./PaintingDetail";

export function generateStaticParams() {
  return paintings.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const painting = paintings.find((p) => p.id === id);
  if (!painting) return { title: "Pintura no encontrada" };
  return {
    title: `${painting.title} - Galer\u00eda Arte`,
    description: painting.description,
    openGraph: {
      title: `${painting.title} por ${painting.artist}`,
      description: painting.description,
      type: "website",
    },
  };
}

export default async function PaintingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const painting = paintings.find((p) => p.id === id);

  if (!painting) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: painting.title,
    description: painting.description,
    artist: {
      "@type": "Person",
      name: painting.artist,
    },
    image: painting.gradient,
    brand: {
      "@type": "Brand",
      name: "Galería Arte",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "MXN",
      price: painting.price,
      availability: painting.inStock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Galería Arte",
      },
    },
    aggregateRating: painting.reviews && painting.reviews.length > 0
      ? {
          "@type": "AggregateRating",
          ratingValue: (painting.reviews.reduce((acc, r) => acc + r.rating, 0) / painting.reviews.length).toFixed(1),
          reviewCount: String(painting.reviews.length),
        }
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PaintingDetail painting={painting} />
    </>
  );
}

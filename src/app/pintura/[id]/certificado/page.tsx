import { notFound } from "next/navigation";
import { paintings } from "@/lib/data";
import CertificatePage from "./CertificatePage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const painting = paintings.find((p) => p.id === id);
  if (!painting) return { title: "Pintura no encontrada" };
  return {
    title: `Certificado de Autenticidad - ${painting.title} - Galería Arte`,
    description: `Certificado de autenticidad para ${painting.title} por ${painting.artist}`,
  };
}

export default async function CertificateRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const painting = paintings.find((p) => p.id === id);

  if (!painting) notFound();

  return <CertificatePage painting={painting} />;
}

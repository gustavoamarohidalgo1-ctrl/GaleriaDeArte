import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catálogo de Pinturas | Galería Arte",
  description: "Explora nuestra colección de pinturas originales. Obras de arte en diferentes estilos, tamaños y precios. Envío gratuito en México.",
  openGraph: {
    title: "Catálogo de Pinturas | Galería Arte",
    description: "Explora nuestra colección de pinturas originales.",
  },
};

export default function CatalogoLayout({ children }: { children: React.ReactNode }) {
  return children;
}

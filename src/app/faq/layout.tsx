import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preguntas Frecuentes | Galería Arte",
  description: "Resuelve tus dudas sobre compras, envíos, devoluciones y más en Galería Arte.",
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}

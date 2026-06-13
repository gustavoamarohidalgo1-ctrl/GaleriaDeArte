import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto | Galería Arte",
  description: "Contáctanos para resolver tus dudas, hacer pedidos especiales o solicitar información sobre nuestras pinturas.",
};

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return children;
}

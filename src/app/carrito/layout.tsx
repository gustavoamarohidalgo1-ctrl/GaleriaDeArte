import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrito | Galería Arte",
  robots: { index: false },
};

export default function CarritoLayout({ children }: { children: React.ReactNode }) {
  return children;
}

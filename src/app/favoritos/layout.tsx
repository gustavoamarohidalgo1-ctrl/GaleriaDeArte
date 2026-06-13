import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mis Favoritos | Galería Arte",
  robots: { index: false },
};

export default function FavoritosLayout({ children }: { children: React.ReactNode }) {
  return children;
}

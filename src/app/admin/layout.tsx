import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel de Administración | Galería Arte",
  robots: { index: false, noarchive: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}

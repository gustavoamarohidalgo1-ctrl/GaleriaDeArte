import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | Galería Arte",
  robots: { index: false },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}

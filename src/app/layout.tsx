import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CompareBar from "@/components/CompareBar";
import FloatingActionButton from "@/components/FloatingActionButton";
import CartWarning from "@/components/CartWarning";
import WhatsAppButton from "@/components/WhatsAppButton";
import Providers from "@/lib/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Galería Arte - Pinturas Originales en Venta",
    template: "%s | Galería Arte",
  },
  description:
    "Descubre pinturas originales de artistas mexicanos. Arte en óleo, acrílico y acuarela para transformar tus espacios.",
  openGraph: {
    title: "Galería Arte - Pinturas Originales en Venta",
    description:
      "Descubre pinturas originales de artistas mexicanos. Arte único para espacios únicos.",
    type: "website",
    locale: "es_MX",
    siteName: "Galería Arte",
  },
  twitter: {
    card: "summary_large_image",
    title: "Galería Arte - Pinturas Originales en Venta",
    description: "Descubre pinturas originales de artistas mexicanos.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-stone-50 text-stone-800 dark:bg-stone-900 dark:text-stone-100 transition-colors duration-300"
        style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}
      >
        <Providers>
                    <a
                      href="#main-content"
                      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-amber-500 focus:text-stone-900 focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold focus:shadow-lg"
                    >
                      Saltar al contenido principal
                    </a>
                    <Navbar />
                    <main id="main-content" className="flex-1">{children}</main>
                    <Footer />
                    <BackToTop />
                    <CompareBar />
                    <FloatingActionButton />
                    <CartWarning />
                    <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}

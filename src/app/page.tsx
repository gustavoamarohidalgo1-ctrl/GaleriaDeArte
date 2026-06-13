"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { paintings, testimonials } from "@/lib/data";
import PaintingCard from "@/components/PaintingCard";
import Newsletter from "@/components/Newsletter";
import AuthenticityBadge from "@/components/AuthenticityBadge";
import { useRecentlyViewed } from "@/lib/recently-viewed-context";
import { useCart } from "@/lib/cart-context";

export default function Home() {
  const featured = paintings.filter((p) => p.featured);
  const [scrollY, setScrollY] = useState(0);
  const { recentlyViewed } = useRecentlyViewed();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Galería Arte",
    url: "https://galeriaarte.com",
    description: "Arte original de calidad para transformar tus espacios. Cada pintura cuenta una historia única.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coyoacán",
      addressRegion: "CDMX",
      addressCountry: "MX",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+52-55-1234-5678",
      contactType: "customer service",
    },
  };
  const { addItem } = useCart();

  // Painting of the day (based on day of year)
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const paintingOfDay = paintings[dayOfYear % paintings.length];

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section with Parallax */}
      <section className="hero-gradient text-white py-24 px-4 relative overflow-hidden min-h-[70vh] flex items-center">
        <div className="absolute inset-0 opacity-10" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-600 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-amber-400 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="absolute top-32 right-20 w-4 h-4 bg-amber-400/30 rounded-full animate-float" style={{ transform: `translateY(${scrollY * -0.2}px)` }} />
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-amber-300/20 rounded-full animate-float" style={{ animationDelay: "1s", transform: `translateY(${scrollY * -0.15}px)` }} />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in leading-tight">
            Arte que <span className="text-shimmer">inspira</span><br />tu espacio
          </h1>
          <p className="text-lg md:text-xl text-stone-300 max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: "100ms" }}>
            Descubre pinturas originales de artistas mexicanos. Cada obra es única y cuenta su propia historia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "200ms" }}>
            <Link href="/catalogo" className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-4 px-10 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25 text-lg">
              Ver Catálogo
            </Link>
            <Link href="/contacto" className="border-2 border-white hover:bg-white hover:text-stone-900 font-bold py-4 px-10 rounded-lg transition-all duration-300 text-lg">
              Contáctanos
            </Link>
          </div>
        </div>
      </section>

      {/* Painting of the Day */}
      <section className="py-12 px-4 bg-amber-50 dark:bg-amber-900/10 transition-colors">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-2">
            <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <h2 className="text-2xl font-bold">Pintura del Día</h2>
          </div>
          <p className="text-stone-500 dark:text-stone-400 text-center mb-8">Nuestra selección especial de hoy.</p>
          <Link href={`/pintura/${paintingOfDay.id}`} className="block bg-white dark:bg-stone-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2">
                <div className="h-64 md:h-full min-h-[300px]" style={{ background: paintingOfDay.gradient }} />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <AuthenticityBadge className="mb-4" />
                <h3 className="text-2xl font-bold mb-2">{paintingOfDay.title}</h3>
                <p className="text-stone-500 dark:text-stone-400 mb-4">por {paintingOfDay.artist}</p>
                <p className="text-stone-600 dark:text-stone-300 mb-6 line-clamp-3">{paintingOfDay.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-amber-700 dark:text-amber-400">
                    ${paintingOfDay.price.toLocaleString("es-MX")} MXN
                  </span>
                  <span className="bg-amber-500 text-stone-900 font-bold py-2 px-6 rounded-lg">
                    Ver Detalle
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white dark:bg-stone-800 transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z", title: "Arte Original", desc: "Obras creadas por artistas profesionales mexicanos." },
              { icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4", title: "Envío Seguro", desc: "Empaque profesional y envío a toda la República Mexicana." },
              { icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", title: "Hecho con Amor", desc: "Cada pintura está elaborada con pasión y dedicación." },
            ].map((f, i) => (
              <div key={i} className="text-center p-6 animate-fade-in hover-lift bg-stone-50 dark:bg-stone-700/50 rounded-xl transition-colors" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.icon} />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-stone-500 dark:text-stone-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Paintings */}
      <section className="py-16 px-4 dark:bg-stone-900 transition-colors">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Obras <span className="text-amber-600">Destacadas</span>
          </h2>
          <p className="text-stone-500 dark:text-stone-400 text-center mb-12 max-w-lg mx-auto">
            Selección curada de nuestras piezas más impactantes.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((painting, i) => (
              <div key={painting.id} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <PaintingCard painting={painting} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/catalogo" className="bg-stone-900 dark:bg-stone-700 hover:bg-stone-800 dark:hover:bg-stone-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:shadow-lg">
              Ver Todo el Catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Paintings */}
      <section className="py-16 px-4 bg-white dark:bg-stone-800 transition-colors">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            <span className="text-amber-600">Selección</span> del Editor
          </h2>
          <p className="text-stone-500 dark:text-stone-400 text-center mb-12 max-w-lg mx-auto">
            Obras elegidas por nuestro equipo de expertos.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...paintings].sort((a, b) => b.price - a.price).slice(0, 4).map((painting, i) => (
              <div key={painting.id} className="relative animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="absolute -top-2 -left-2 z-10 bg-amber-500 text-stone-900 text-xs font-bold px-2 py-1 rounded-full shadow">
                  Recomendada
                </div>
                <PaintingCard painting={painting} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="py-16 px-4 bg-stone-50 dark:bg-stone-900 transition-colors">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Nuestras <span className="text-amber-600">Colecciones</span>
          </h2>
          <p className="text-stone-500 dark:text-stone-400 text-center mb-12 max-w-lg mx-auto">
            Descubre nuestra selección de obras por categoría.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {paintings.slice(3, 9).map((painting, i) => (
              <div key={painting.id} className="relative group">
                <Link href={`/pintura/${painting.id}`}>
                  <div className="aspect-square rounded-xl overflow-hidden" style={{ background: painting.gradient }}>
                    <div className="w-full h-full flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-all">
                      <svg className="w-8 h-8 text-white/40 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                  </div>
                </Link>
                <div className="mt-2 flex items-center gap-1">
                  <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full">
                    {painting.category}
                  </span>
                </div>
                <p className="text-xs font-semibold mt-1 truncate group-hover:text-amber-600 transition-colors">{painting.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="py-16 px-4 bg-white dark:bg-stone-800 transition-colors">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">
              Vistos <span className="text-amber-600">Recientemente</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {recentlyViewed.slice(0, 6).map((painting) => (
                <div key={painting.id} className="group">
                  <Link href={`/pintura/${painting.id}`}>
                    <div className="h-32 rounded-xl overflow-hidden" style={{ background: painting.gradient }}>
                      <div className="w-full h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                        <span className="text-white text-xs font-medium">{painting.title}</span>
                      </div>
                    </div>
                  </Link>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-stone-500 dark:text-stone-400 truncate group-hover:text-amber-600 transition-colors">{painting.title}</p>
                      <p className="text-xs font-bold text-amber-700 dark:text-amber-400">${painting.price.toLocaleString("es-MX")}</p>
                    </div>
                    <button
                      onClick={(e) => { e.preventDefault(); addItem(painting); }}
                      className="ml-2 w-7 h-7 bg-amber-500 hover:bg-amber-600 text-stone-900 rounded-full flex items-center justify-center transition-colors shrink-0"
                      title="Agregar al carrito"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-16 px-4 bg-stone-50 dark:bg-stone-900 transition-colors">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Lo que dicen nuestros <span className="text-amber-600">clientes</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white dark:bg-stone-800 rounded-xl p-6 hover-lift animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-stone-600 dark:text-stone-300 mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <p className="font-semibold text-stone-800 dark:text-stone-100">&mdash; {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-stone-900 dark:bg-stone-950 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: "150+", label: "Pinturas vendidas" },
            { num: "5", label: "Artistas" },
            { num: "98%", label: "Clientes felices" },
            { num: "5", label: "Años de experiencia" },
          ].map((s, i) => (
            <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
              <p className="text-4xl font-bold text-shimmer">{s.num}</p>
              <p className="text-stone-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

      {/* CTA */}
      <section className="bg-amber-500 dark:bg-amber-600 py-16 px-4 transition-colors relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl font-bold text-stone-900 mb-4">¿Buscas algo especial?</h2>
          <p className="text-stone-800 mb-8 text-lg">
            Realizamos pedidos personalizados. Cuéntanos tu idea y la haremos realidad.
          </p>
          <Link href="/contacto" className="bg-stone-900 hover:bg-stone-800 text-white font-bold py-4 px-10 rounded-lg transition-all duration-300 hover:shadow-lg inline-block text-lg">
            Solicitar Presupuesto
          </Link>
        </div>
      </section>
    </div>
  );
}

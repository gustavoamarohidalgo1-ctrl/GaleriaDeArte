"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Painting } from "@/lib/types";
import PaintingImage from "@/components/PaintingImage";
import PaintingActions from "./PaintingActions";
import Lightbox from "@/components/Lightbox";
import SizeGuide from "@/components/SizeGuide";
import PaintingCard from "@/components/PaintingCard";
import AuthenticityBadge from "@/components/AuthenticityBadge";
import Breadcrumb from "@/components/Breadcrumb";
import ZoomLens from "@/components/ZoomLens";
import ColorPalette from "@/components/ColorPalette";
import PriceHistory from "@/components/PriceHistory";
import CompleteTheLook from "@/components/CompleteTheLook";
import PriceAlert from "@/components/PriceAlert";
import NotifyWhenAvailable from "@/components/NotifyWhenAvailable";
import { useRecentlyViewed } from "@/lib/recently-viewed-context";
import { useCompare } from "@/lib/compare-context";
import { paintings, artists } from "@/lib/data";

const tabs = [
  { id: "info", label: "Descripción" },
  { id: "materials", label: "Materiales" },
  { id: "shipping", label: "Envío" },
  { id: "care", label: "Cuidados" },
  { id: "warranty", label: "Garantía" },
  { id: "reviews", label: "Opiniones" },
];

const reviewsFallback = [
  { name: "María G.", rating: 5, date: "2026-04-10", text: "Increíble calidad. La pintura superó mis expectativas. El marco es elegante y la entrega fue rápida." },
  { name: "Carlos R.", rating: 5, date: "2026-03-22", text: "Obra maestra. La paleta de colores es espectacular. Muy recomendado." },
  { name: "Ana L.", rating: 4, date: "2026-02-15", text: "Muy bonita, los colores son vibrantes. Solo tardó un poco más de lo esperado." },
];

export default function PaintingDetail({ painting }: { painting: Painting }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("info");
  const [selectedSize, setSelectedSize] = useState("original");
  const [selectedFrame, setSelectedFrame] = useState("none");
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { addRecentlyViewed } = useRecentlyViewed();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const hasDiscount = painting.originalPrice && painting.originalPrice > painting.price;
  const inCompare = isInCompare(painting.id);

  const lightboxImages = [
    { id: "main", title: `${painting.title} - Vista principal`, gradient: painting.gradient },
    { id: "detail", title: `${painting.title} - Detalle`, gradient: painting.gradient },
    { id: "frame", title: `${painting.title} - Marco`, gradient: painting.gradient },
  ];

  useEffect(() => {
    addRecentlyViewed(painting);
  }, [painting, addRecentlyViewed]);

  const related = useMemo(() => paintings
    .filter((p) => p.category === painting.category && p.id !== painting.id)
    .slice(0, 3), [painting.category, painting.id]);

  const similar = useMemo(() => paintings
    .filter((p) => {
      const diff = Math.abs(p.price - painting.price);
      return p.id !== painting.id && diff <= painting.price * 0.3;
    })
    .slice(0, 3), [painting.price, painting.id]);

  const avgRating = useMemo(() => (painting.reviews || reviewsFallback).reduce((acc, r) => acc + r.rating, 0) / (painting.reviews || reviewsFallback).length, [painting.reviews, reviewsFallback]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: painting.title,
          text: `Mira esta pintura: ${painting.title} por ${painting.artist}`,
          url: window.location.href,
        });
      } catch {}
    } else {
      setShareOpen(true);
    }
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <Breadcrumb items={[
          { label: "Catálogo", href: "/catalogo" },
          { label: painting.title }
        ]} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image gallery */}
          <div>
            {/* Main image with zoom lens */}
            <div className="mb-4" onClick={() => { setLightboxIndex(0); setLightboxOpen(true); }}>
              <ZoomLens title={painting.title} gradient={painting.gradient} />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {lightboxImages.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => { setLightboxIndex(i); setLightboxOpen(true); }}
                  className="aspect-[4/3] rounded-lg overflow-hidden border-2 border-stone-200 dark:border-stone-700 hover:border-amber-500 transition-all group"
                  style={{ background: img.gradient }}
                >
                  <div className="w-full h-full flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-all">
                    <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full">
                {painting.category}
              </span>
              <AuthenticityBadge />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-2">{painting.title}</h1>
            <p className="text-stone-500 dark:text-stone-400 text-lg mb-2">por {painting.artist}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-4 h-4 ${star <= avgRating ? "text-amber-400" : "text-stone-300 dark:text-stone-600"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-stone-500">{avgRating.toFixed(1)} ({(painting.reviews || reviewsFallback).length} opiniones)</span>
            </div>

            <p className="text-stone-600 dark:text-stone-300 leading-relaxed mb-8">{painting.description}</p>

            {/* Price */}
            <div className="mb-6">
              {selectedSize === "original" ? (
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-amber-700 dark:text-amber-400">
                    ${painting.price.toLocaleString("es-MX")} MXN
                  </span>
                  {hasDiscount && (
                    <>
                      <span className="text-xl text-stone-400 line-through">
                        ${painting.originalPrice!.toLocaleString("es-MX")}
                      </span>
                      <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-bold px-2 py-1 rounded">
                        Ahorra ${(painting.originalPrice! - painting.price).toLocaleString("es-MX")}
                      </span>
                    </>
                  )}
                </div>
              ) : (
                <span className="text-4xl font-bold text-amber-700 dark:text-amber-400">
                  ${selectedSize === "small" ? Math.round(painting.price * 0.6).toLocaleString("es-MX") :
                    selectedSize === "medium" ? Math.round(painting.price * 0.8).toLocaleString("es-MX") :
                    Math.round(painting.price * 1.3).toLocaleString("es-MX")} MXN
                </span>
              )}
            </div>

            {/* Size selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Tamaño</label>
              <div className="flex gap-2">
                {[
                  { value: "small", label: "Pequeño", desc: "40×30cm" },
                  { value: "medium", label: "Mediano", desc: "60×45cm" },
                  { value: "original", label: "Original", desc: painting.dimensions },
                  { value: "large", label: "Grande", desc: "90×60cm" },
                ].map((size) => (
                  <button
                    key={size.value}
                    onClick={() => setSelectedSize(size.value)}
                    className={`flex-1 py-3 px-2 rounded-lg border-2 text-center transition-all ${
                      selectedSize === size.value
                        ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400"
                        : "border-stone-200 dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-500"
                    }`}
                  >
                    <span className="block text-sm font-semibold">{size.label}</span>
                    <span className="block text-xs text-stone-500 dark:text-stone-400 mt-0.5">{size.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Frame options */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Marco</label>
              <div className="flex gap-3">
                {[
                  { value: "none", label: "Sin marco", price: 0, color: "bg-stone-200 dark:bg-stone-700" },
                  { value: "wood", label: "Madera", price: 450, color: "bg-amber-700" },
                  { value: "black", label: "Negro", price: 380, color: "bg-stone-900" },
                  { value: "gold", label: "Dorado", price: 520, color: "bg-yellow-500" },
                ].map((frame) => (
                  <button
                    key={frame.value}
                    onClick={() => setSelectedFrame(frame.value)}
                    className={`flex-1 py-3 px-2 rounded-lg border-2 text-center transition-all ${
                      selectedFrame === frame.value
                        ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20"
                        : "border-stone-200 dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-500"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded mx-auto mb-1 ${frame.color}`} />
                    <span className="block text-xs font-semibold">{frame.label}</span>
                    <span className="block text-[10px] text-stone-500">
                      {frame.price === 0 ? "Incluido" : `+$${frame.price.toLocaleString("es-MX")}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-stone-100 dark:bg-stone-800 rounded-lg p-4">
                <span className="text-xs text-stone-500 uppercase tracking-wide">Medio</span>
                <p className="font-semibold mt-1">{painting.medium}</p>
              </div>
              <div className="bg-stone-100 dark:bg-stone-800 rounded-lg p-4">
                <span className="text-xs text-stone-500 uppercase tracking-wide">Dimensiones</span>
                <p className="font-semibold mt-1">{painting.dimensions}</p>
              </div>
              <div className="bg-stone-100 dark:bg-stone-800 rounded-lg p-4">
                <span className="text-xs text-stone-500 uppercase tracking-wide">Año</span>
                <p className="font-semibold mt-1">{painting.year}</p>
              </div>
              <div className="bg-stone-100 dark:bg-stone-800 rounded-lg p-4">
                <span className="text-xs text-stone-500 uppercase tracking-wide">Disponibilidad</span>
                <p className={`font-semibold mt-1 ${painting.inStock === false ? "text-red-600" : "text-green-600"}`}>
                  {painting.inStock === false ? "Agotada" : "En stock"}
                </p>
              </div>
            </div>

            <PaintingActions
              painting={painting}
              selectedSize={selectedSize}
              selectedFrame={selectedFrame}
              sizeLabel={selectedSize === "original" ? painting.dimensions : selectedSize === "small" ? "40×30cm" : selectedSize === "medium" ? "60×45cm" : "90×60cm"}
              frameLabel={selectedFrame === "none" ? "Sin marco" : selectedFrame === "wood" ? "Madera" : selectedFrame === "black" ? "Negro" : "Dorado"}
              framePrice={selectedFrame === "none" ? 0 : selectedFrame === "wood" ? 450 : selectedFrame === "black" ? 380 : 520}
            />

            {painting.inStock === false && (
              <div className="mt-4">
                <NotifyWhenAvailable paintingTitle={painting.title} />
              </div>
            )}

            <div className="flex gap-3 mt-4">
              <button onClick={() => setSizeGuideOpen(true)} className="flex-1 border-2 border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300 font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Guía de Tamaños
              </button>
              <button onClick={handleShare} className="border-2 border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300 py-3 px-4 rounded-lg transition-colors" title="Compartir">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <Link href={`/pintura/${painting.id}/certificado`} className="border-2 border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300 py-3 px-4 rounded-lg transition-colors flex items-center justify-center" title="Certificado de autenticidad">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </Link>
              <button
                onClick={() => inCompare ? removeFromCompare(painting.id) : addToCompare(painting)}
                className={`border-2 py-3 px-4 rounded-lg transition-colors flex items-center justify-center ${
                  inCompare
                    ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20 text-amber-600"
                    : "border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300"
                }`}
                title={inCompare ? "Quitar de comparar" : "Comparar"}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </button>
            </div>

            {/* Color Palette */}
            {painting.colors && painting.colors.length > 0 && (
              <div className="mt-6">
                <ColorPalette colors={painting.colors} />
              </div>
            )}

            {/* Price History */}
            {painting.priceHistory && painting.priceHistory.length > 0 && (
              <div className="mt-4">
                <PriceHistory
                  currentPrice={painting.price}
                  originalPrice={painting.originalPrice}
                  history={painting.priceHistory}
                />
              </div>
            )}

            {/* Complete the Look */}
            <div className="mt-4">
              <CompleteTheLook />
            </div>

            {/* Price Alert */}
            <div className="mt-4">
              <PriceAlert paintingTitle={painting.title} currentPrice={painting.price} />
            </div>

            {/* Guarantees */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div className="bg-stone-50 dark:bg-stone-800 rounded-lg p-3">
                <svg className="w-6 h-6 text-amber-600 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-xs text-stone-500">Garantía</span>
              </div>
              <div className="bg-stone-50 dark:bg-stone-800 rounded-lg p-3">
                <svg className="w-6 h-6 text-amber-600 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <span className="text-xs text-stone-500">Envío seguro</span>
              </div>
              <div className="bg-stone-50 dark:bg-stone-800 rounded-lg p-3">
                <svg className="w-6 h-6 text-amber-600 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span className="text-xs text-stone-500">Devolución</span>
              </div>
            </div>

            {/* Artist mini-bio */}
            {artists.find((a) => a.name === painting.artist) && (() => {
              const artist = artists.find((a) => a.name === painting.artist)!;
              return (
                <div className="mt-8 bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0"
                      style={{ background: artist.gradient }}
                    >
                      {painting.artist.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-stone-500 mb-0.5">Artista</p>
                      <h4 className="font-bold">{painting.artist}</h4>
                      <p className="text-xs text-stone-500">{artist.specialty}</p>
                    </div>
                    <Link href="/artistas" className="text-amber-600 hover:text-amber-700 text-sm font-medium shrink-0">
                      Ver perfil →
                    </Link>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400 mt-3 line-clamp-2">
                    {artist.bio}
                  </p>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-1 border-b border-stone-200 dark:border-stone-700 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-6 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-amber-500 text-amber-600 dark:text-amber-400"
                    : "border-transparent text-stone-500 hover:text-stone-700 dark:hover:text-stone-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "info" && (
            <div className="animate-fade-in max-w-3xl">
              <h3 className="text-xl font-bold mb-4">Sobre esta obra</h3>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed mb-4">{painting.description}</p>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed">
                Esta pieza fue creada por <strong>{painting.artist}</strong> en {painting.year}, utilizando {painting.medium.toLowerCase()}.
                Cada obra es única y está firmada por el artista. Incluye certificado de autenticidad.
              </p>
            </div>
          )}

          {activeTab === "materials" && (
            <div className="animate-fade-in max-w-3xl">
              <h3 className="text-xl font-bold mb-4">Materiales y técnica</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                    </div>
                    <h4 className="font-semibold">Medio</h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400">{painting.medium}</p>
                  <p className="text-xs text-stone-500 mt-2">
                    {painting.medium.includes("Óleo") && "Pigmentos de alta calidad mezclados con aceite de linaza. Secado lento para mayor detalle."}
                    {painting.medium.includes("Acrílico") && "Pigmentos sintéticos en base acuosa. Secado rápido, colores vibrantes y duraderos."}
                    {painting.medium.includes("Acuarela") && "Pigmentos transparentes en base acuosa. Efectos de transparencia y luminosidad."}
                    {painting.medium.includes("Mixta") && "Combinación de técnicas y materiales para efectos únicos y texturizados."}
                  </p>
                </div>
                <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h4 className="font-semibold">Superficie</h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    Lienzo de algodón de alta calidad, preparado con gesso profesional para una superficie óptima.
                  </p>
                  <p className="text-xs text-stone-500 mt-2">
                    Gramaje: 380g/m² · Trama: 1:1 · Textura: Media
                  </p>
                </div>
                <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h4 className="font-semibold">Acabado</h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    Capa protectora de barniz UV que preserva los colores y protege contra la humedad.
                  </p>
                  <p className="text-xs text-stone-500 mt-2">
                    Barniz: Mate satinado · Protección: UV400
                  </p>
                </div>
                <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <h4 className="font-semibold">Firma</h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    Obra firmada por el artista en el reverso y en la esquina inferior derecha.
                  </p>
                  <p className="text-xs text-stone-500 mt-2">
                    Incluye certificado de autenticidad numerado
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="animate-fade-in max-w-3xl">
              <h3 className="text-xl font-bold mb-4">Información de envío</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold">Envío gratuito en México</p>
                    <p className="text-sm text-stone-500">Entrega en 3-5 días hábiles a todo el país</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold">Empaque especializado</p>
                    <p className="text-sm text-stone-500">Protección profesional para evitar daños durante el transporte</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold">Seguro incluido</p>
                    <p className="text-sm text-stone-500">Tu obra está cubierta durante todo el envío</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <p className="font-semibold">Devolución en 30 días</p>
                    <p className="text-sm text-stone-500">Si no estás satisfecho, devuelve la obra. El costo de envío de devolución corre por cuenta del cliente.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "care" && (
            <div className="animate-fade-in max-w-3xl">
              <h3 className="text-xl font-bold mb-4">Cuidados de la obra</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h4 className="font-semibold">Limpieza</h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    Utiliza un paño suave y seco para polvo. Evita productos químicos. Para manchas, consulta a un restaurador profesional.
                  </p>
                </div>
                <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <h4 className="font-semibold">Luz solar</h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    Evita la exposición directa al sol. La luz UV puede decolorar los pigmentos con el tiempo. Usa cortinas o filtros UV.
                  </p>
                </div>
                <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    </div>
                    <h4 className="font-semibold">Humedad</h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    Mantén un nivel de humedad del 40-60%. Evita baños y cocinas. Usa deshumidificador si es necesario.
                  </p>
                </div>
                <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h4 className="font-semibold">Colgar</h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    Usa clavos o tornillos en la pared. Asegúrate de que esté nivelado. Evita lugares con vibraciones constantes.
                  </p>
                </div>
              </div>
              <div className="mt-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                <p className="text-sm text-amber-800 dark:text-amber-300">
                  <strong>Nota:</strong> Cada obra incluye un certificado de autenticidad y instrucciones de cuidado específicas para su medio y técnica.
                </p>
              </div>
            </div>
          )}

          {activeTab === "warranty" && (
            <div className="animate-fade-in max-w-3xl">
              <h3 className="text-xl font-bold mb-4">Garantía y devoluciones</h3>
              <div className="space-y-6">
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <h4 className="font-semibold text-green-800 dark:text-green-300">Garantía de por vida</h4>
                  </div>
                  <p className="text-sm text-green-700 dark:text-green-400">
                    Cada obra incluye garantía de por vida contra defectos de fabricación y materiales. Si la obra presenta algún problema, la repararemos o reemplazaremos sin costo.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Devolución en 30 días
                    </h4>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      Si no estás satisfecho con tu compra, puedes devolverla dentro de los primeros 30 días. Reembolso completo.
                    </p>
                  </div>
                  <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      Envío seguro
                    </h4>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      Todas las obras viajan con seguro incluido. Si llega dañada, la reemplazamos inmediatamente.
                    </p>
                  </div>
                  <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Certificado incluido
                    </h4>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      Cada obra viene con un certificado de autenticidad firmado que garantiza su originalidad.
                    </p>
                  </div>
                  <div className="bg-stone-50 dark:bg-stone-800 rounded-xl p-5">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Soporte 24/7
                    </h4>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      Nuestro equipo está disponible las 24 horas para ayudarte con cualquier consulta.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="animate-fade-in max-w-3xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Opiniones de clientes</h3>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-5 h-5 ${star <= avgRating ? "text-amber-400" : "text-stone-300 dark:text-stone-600"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-stone-500">{avgRating.toFixed(1)}</span>
                </div>
              </div>
              <div className="space-y-6">
                {(painting.reviews || reviewsFallback).map((review, i) => (
                  <div key={i} className="bg-stone-50 dark:bg-stone-800 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-700 dark:text-amber-400 font-bold text-sm">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold">{review.name}</p>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <svg
                                key={star}
                                className={`w-3 h-3 ${star <= review.rating ? "text-amber-400" : "text-stone-300 dark:text-stone-600"}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-stone-400">{review.date}</span>
                    </div>
                    <p className="text-stone-600 dark:text-stone-300">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Similar by price */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">
              Obras de <span className="text-amber-600">precio similar</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similar.map((p) => (
                <PaintingCard key={p.id} painting={p} />
              ))}
            </div>
          </div>
        )}

        {/* Related by category */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">
              Otras obras de <span className="text-amber-600">{painting.category}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <PaintingCard key={p.id} painting={p} />
              ))}
            </div>
          </div>
        )}

        {/* Other artists */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">
            Explora otros <span className="text-amber-600">artistas</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {artists.filter((a) => a.name !== painting.artist).map((artist) => (
              <Link
                key={artist.name}
                href="/artistas"
                className="bg-white dark:bg-stone-800 rounded-xl p-4 text-center hover:shadow-lg transition-all group"
              >
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-xl font-bold group-hover:scale-110 transition-transform"
                  style={{ background: artist.gradient }}
                >
                  {artist.name.charAt(0)}
                </div>
                <p className="font-semibold text-sm group-hover:text-amber-600 transition-colors">{artist.name}</p>
                <p className="text-xs text-stone-500 mt-1">{artist.specialty}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Lightbox isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)} images={lightboxImages} initialIndex={lightboxIndex} />
      <SizeGuide isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      {/* Share modal */}
      {shareOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShareOpen(false)}>
          <div className="bg-white dark:bg-stone-800 rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Compartir obra</h3>
              <button onClick={() => setShareOpen(false)} className="text-stone-400 hover:text-stone-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-stone-500 mb-4">{painting.title} — {painting.artist}</p>
            <div className="flex gap-3">
              <button
                onClick={copyLink}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copiado
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    Copiar enlace
                  </>
                )}
              </button>
            </div>
            <div className="flex gap-3 mt-4">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors text-center text-sm"
              >
                Facebook
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(painting.title)}&url=${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 rounded-lg transition-colors text-center text-sm"
              >
                Twitter
              </a>
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${painting.title} - Mira esta pintura: `)}${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg transition-colors text-center text-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

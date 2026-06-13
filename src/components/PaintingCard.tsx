"use client";

import { memo } from "react";
import Link from "next/link";
import { Painting } from "@/lib/types";
import PaintingImage from "./PaintingImage";
import { useFavorites } from "@/lib/favorites-context";
import { useCompare } from "@/lib/compare-context";
import { useToast } from "@/lib/toast-context";

function PaintingCard({ painting }: { painting: Painting }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const { showToast } = useToast();
  const fav = isFavorite(painting.id);
  const compared = isInCompare(painting.id);
  const hasDiscount = painting.originalPrice && painting.originalPrice > painting.price;

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (compared) {
      removeFromCompare(painting.id);
      showToast(`${painting.title} removido de comparación`, "info");
    } else {
      addToCompare(painting);
      showToast(`${painting.title} agregado a comparación`, "success");
    }
  };

  return (
    <div className="group bg-white dark:bg-stone-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
      <Link href={`/pintura/${painting.id}`}>
        <div className="relative">
          <PaintingImage title={painting.title} gradient={painting.gradient} size="md" />
          {hasDiscount && (
            <div className="absolute top-3 right-14 z-10">
              <div className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                -{Math.round(((painting.originalPrice! - painting.price) / painting.originalPrice!) * 100)}%
              </div>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg text-stone-800 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
            {painting.title}
          </h3>
          <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">{painting.artist}</p>
          <div className="flex justify-between items-center mt-3">
            <div className="flex items-center gap-2">
              <span className="text-amber-700 dark:text-amber-400 font-bold text-xl">
                ${painting.price.toLocaleString("es-MX")} MXN
              </span>
              {hasDiscount && (
                <span className="text-sm text-stone-400 line-through">
                  ${painting.originalPrice!.toLocaleString("es-MX")}
                </span>
              )}
            </div>
            <span className="text-xs bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300 px-2 py-1 rounded-full">
              {painting.category}
            </span>
          </div>
        </div>
      </Link>

      {/* Favorite button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(painting.id);
          showToast(fav ? "Removido de favoritos" : "Agregado a favoritos", fav ? "info" : "success");
        }}
        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${
          fav ? "bg-red-500 text-white shadow-md" : "bg-white/80 dark:bg-stone-700/80 text-stone-400 hover:text-red-500"
        }`}
        aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
      >
        <svg className="w-4 h-4" fill={fav ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      {/* Compare button */}
      <button
        onClick={handleCompareToggle}
        className={`absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${
          compared ? "bg-amber-500 text-stone-900 shadow-md" : "bg-white/80 dark:bg-stone-700/80 text-stone-400 hover:text-amber-500"
        }`}
        aria-label={compared ? "Quitar de comparación" : "Agregar a comparación"}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      </button>
    </div>
  );
}

export default memo(PaintingCard);

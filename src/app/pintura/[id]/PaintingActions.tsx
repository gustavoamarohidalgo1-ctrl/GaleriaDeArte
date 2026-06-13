"use client";

import { useState } from "react";
import { Painting } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { useFavorites } from "@/lib/favorites-context";
import { useToast } from "@/lib/toast-context";

interface PaintingActionsProps {
  painting: Painting;
  selectedSize?: string;
  selectedFrame?: string;
  sizeLabel?: string;
  frameLabel?: string;
  framePrice?: number;
}

export default function PaintingActions({ painting, selectedSize, selectedFrame, sizeLabel, frameLabel, framePrice }: PaintingActionsProps) {
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const outOfStock = painting.inStock === false;

  const fav = isFavorite(painting.id);

  const getSizePrice = () => {
    switch (selectedSize) {
      case "small": return Math.round(painting.price * 0.6);
      case "medium": return Math.round(painting.price * 0.8);
      case "large": return Math.round(painting.price * 1.3);
      default: return painting.price;
    }
  };

  const handleAdd = () => {
    if (outOfStock) return;
    const unitPrice = getSizePrice();
    for (let i = 0; i < quantity; i++) {
      addItem(painting, selectedSize, selectedFrame, sizeLabel, frameLabel, framePrice, unitPrice);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${painting.title} - Galer\u00eda Arte`,
          text: `Mira esta pintura: ${painting.title} por ${painting.artist}`,
          url: window.location.href,
        });
      } catch {}
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("Link copiado al portapapeles", "success");
    }
  };

  return (
    <div className="space-y-4">
      {/* Quantity */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">Cantidad:</span>
        <div className="flex items-center border border-stone-300 dark:border-stone-600 rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={outOfStock}
            className="w-10 h-10 flex items-center justify-center hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors rounded-l-lg disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Reducir cantidad"
          >
            -
          </button>
          <span className="w-12 text-center font-semibold">{quantity}</span>
          <button
            onClick={() => setQuantity(Math.min(10, quantity + 1))}
            disabled={outOfStock || quantity >= 10}
            className="w-10 h-10 flex items-center justify-center hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors rounded-r-lg disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>
        <span className="text-stone-500 dark:text-stone-400 text-sm">
          Total: <span className="font-bold text-amber-700 dark:text-amber-400">
            ${((painting.price + (framePrice || 0)) * quantity).toLocaleString("es-MX")} MXN
          </span>
        </span>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleAdd}
          disabled={outOfStock}
          className={`flex-1 py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
            outOfStock
              ? "bg-stone-300 dark:bg-stone-700 text-stone-500 cursor-not-allowed"
              : added
                ? "bg-green-500 text-white scale-[1.02]"
                : "bg-amber-500 hover:bg-amber-600 text-stone-900 hover:shadow-lg"
          }`}
        >
          {outOfStock ? (
            "Agotada"
          ) : added ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              \u00a1Agregado!
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              Agregar al Carrito
            </span>
          )}
        </button>

        <button
          onClick={() => toggleFavorite(painting.id)}
          className={`w-14 h-14 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
            fav
              ? "border-red-400 bg-red-50 dark:bg-red-900/20 text-red-500"
              : "border-stone-300 dark:border-stone-600 hover:border-red-300 text-stone-400 hover:text-red-400"
          }`}
          aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
        >
          <svg className="w-6 h-6" fill={fav ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <button
          onClick={handleShare}
          className="w-14 h-14 rounded-lg border-2 border-stone-300 dark:border-stone-600 hover:border-amber-400 flex items-center justify-center text-stone-400 hover:text-amber-500 transition-all duration-300"
          aria-label="Compartir"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

"use client";

import { useFavorites } from "@/lib/favorites-context";
import { paintings } from "@/lib/data";
import PaintingCard from "@/components/PaintingCard";
import Link from "next/link";

export default function FavoritosPage() {
  const { favorites } = useFavorites();
  const favPaintings = paintings.filter((p) => favorites.includes(p.id));

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Tus <span className="text-amber-600">Favoritos</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-12 max-w-xl mx-auto">
          Las pinturas que más te gustan, guardadas para ti.
        </p>

        {favPaintings.length === 0 ? (
          <div className="text-center py-16">
            <svg className="w-24 h-24 text-stone-300 dark:text-stone-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <h2 className="text-2xl font-bold mb-4">No tienes favoritos aún</h2>
            <p className="text-stone-500 dark:text-stone-400 mb-8">
              Explora nuestro catálogo y marca las pinturas que más te gusten.
            </p>
            <Link href="/catalogo" className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors">
              Ver Catálogo
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favPaintings.map((painting) => (
              <PaintingCard key={painting.id} painting={painting} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

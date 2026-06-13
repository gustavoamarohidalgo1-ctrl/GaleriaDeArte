"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function PaintingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="py-24 px-4 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <div className="max-w-md mx-auto animate-fade-in">
        <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold mb-4">Error al cargar la pintura</h1>
        <p className="text-stone-500 dark:text-stone-400 mb-8">
          No pudimos cargar los detalles de esta obra. Intenta de nuevo o explora nuestro catálogo.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Intentar de nuevo
          </button>
          <Link
            href="/catalogo"
            className="border-2 border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Ver Catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}

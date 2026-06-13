"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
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
        <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold mb-4">Algo salió mal</h1>
        <p className="text-stone-500 dark:text-stone-400 mb-8">
          Ocurrió un error inesperado. Por favor, intenta de nuevo.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Intentar de nuevo
          </button>
          <Link
            href="/"
            className="border-2 border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300 font-bold py-3 px-8 rounded-lg transition-colors inline-block"
          >
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";

export default function FaqError({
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
    <div className="py-24 px-4 text-center">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">Error al cargar las preguntas</h2>
        <p className="text-stone-500 dark:text-stone-400 mb-6">
          Ocurrió un error al cargar las preguntas frecuentes. Intenta de nuevo.
        </p>
        <button
          onClick={reset}
          className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}

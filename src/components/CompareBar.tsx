"use client";

import Link from "next/link";
import { useCompare } from "@/lib/compare-context";

export default function CompareBar() {
  const { compared, removeFromCompare, clearCompare } = useCompare();

  if (compared.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[80] bg-stone-900 dark:bg-stone-950 border-t border-stone-700 shadow-2xl animate-slide-up">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-x-auto">
          <span className="text-stone-400 text-sm whitespace-nowrap">
            Comparar ({compared.length}/3):
          </span>
          {compared.map((p) => (
            <div key={p.id} className="flex items-center gap-2 bg-stone-800 rounded-lg pl-2 pr-1 py-1">
              <div className="w-8 h-8 rounded" style={{ background: p.gradient }} />
              <span className="text-white text-sm whitespace-nowrap max-w-[100px] truncate">{p.title}</span>
              <button
                onClick={() => removeFromCompare(p.id)}
                className="text-stone-400 hover:text-red-400 p-1"
                aria-label="Quitar"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button onClick={clearCompare} className="text-stone-400 hover:text-white text-sm transition-colors">
            Limpiar
          </button>
          <Link
            href="/comparar"
            className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-2 px-4 rounded-lg text-sm transition-colors"
          >
            Comparar
          </Link>
        </div>
      </div>
    </div>
  );
}

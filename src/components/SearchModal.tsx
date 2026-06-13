"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { paintings } from "@/lib/data";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setQuery("");
      setTimeout(() => {
        document.getElementById("search-input")?.focus();
      }, 100);
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return paintings.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.artist.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/catalogo?q=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSearch}>
          <div className="flex items-center px-4 border-b border-stone-200 dark:border-stone-700">
            <svg className="w-5 h-5 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              id="search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar pinturas, artistas..."
              className="flex-1 px-4 py-4 bg-transparent focus:outline-none text-lg"
            />
            <kbd className="hidden sm:inline-block text-xs bg-stone-200 dark:bg-stone-700 text-stone-500 px-2 py-1 rounded">ESC</kbd>
          </div>
        </form>

        {/* Live results */}
        {query.trim() && results.length > 0 && (
          <div className="border-b border-stone-200 dark:border-stone-700">
            <p className="text-xs text-stone-400 px-4 pt-3 pb-1">{results.length} resultado{results.length !== 1 ? "s" : ""}</p>
            {results.map((painting) => (
              <Link
                key={painting.id}
                href={`/pintura/${painting.id}`}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: painting.gradient }}>
                  <span className="text-white/50 text-[8px] font-medium text-center px-0.5">{painting.title}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{painting.title}</p>
                  <p className="text-xs text-stone-500">{painting.artist} · ${painting.price.toLocaleString("es-MX")}</p>
                </div>
                <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full">
                  {painting.category}
                </span>
              </Link>
            ))}
            <Link
              href={`/catalogo?q=${encodeURIComponent(query.trim())}`}
              onClick={onClose}
              className="block text-center text-sm text-amber-600 hover:text-amber-700 font-medium py-3 border-t border-stone-100 dark:border-stone-700"
            >
              Ver todos los resultados →
            </Link>
          </div>
        )}

        {/* No results */}
        {query.trim() && results.length === 0 && (
          <div className="px-4 py-6 text-center border-b border-stone-200 dark:border-stone-700">
            <p className="text-stone-400 text-sm">No se encontraron resultados para &quot;{query}&quot;</p>
          </div>
        )}

        {/* Suggestions */}
        <div className="p-4">
          <p className="text-xs text-stone-400 mb-3">Sugerencias</p>
          <div className="flex flex-wrap gap-2">
            {["Paisajes", "Abstracto", "Flores", "Ciudad", "Retrato"].map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="text-sm bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300 px-3 py-1.5 rounded-full hover:bg-amber-100 hover:text-amber-700 dark:hover:bg-amber-900/30 dark:hover:text-amber-400 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

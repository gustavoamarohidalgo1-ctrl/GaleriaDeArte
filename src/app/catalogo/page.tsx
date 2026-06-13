"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { paintings, categories } from "@/lib/data";
import PaintingCard from "@/components/PaintingCard";

type SortOption = "default" | "price-asc" | "price-desc" | "name" | "year";
type GridLayout = "grid" | "masonry" | "list";

export default function CatalogoPage() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "Todos";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState<SortOption>("default");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [gridLayout, setGridLayout] = useState<GridLayout>("grid");

  const maxPrice = useMemo(() => Math.max(...paintings.map((p) => p.price)), []);

  const filtered = useMemo(() => {
    let result =
      selectedCategory === "Todos"
        ? [...paintings]
        : paintings.filter((p) => p.category === selectedCategory);

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.artist.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "year":
        result.sort((a, b) => b.year - a.year);
        break;
    }

    return result;
  }, [selectedCategory, search, sort, priceRange]);

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Nuestro <span className="text-amber-600">Catálogo</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-8 max-w-xl mx-auto">
          Explora nuestra colección de pinturas originales. Encuentra la obra perfecta para tu espacio.
        </p>

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Buscar por título, artista..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-stone-300 dark:border-stone-600 focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-800 transition-colors"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="px-4 py-3 rounded-lg border border-stone-300 dark:border-stone-600 focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-800 transition-colors"
          >
            <option value="default">Ordenar por</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
            <option value="name">Nombre A-Z</option>
            <option value="year">Más reciente</option>
          </select>
        </div>

        {/* Price range & Layout toggle */}
        <div className="max-w-2xl mx-auto mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 bg-white dark:bg-stone-800 rounded-lg p-4 border border-stone-200 dark:border-stone-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Rango de precio</span>
              <span className="text-sm text-stone-500 dark:text-stone-400">
                ${priceRange[0].toLocaleString("es-MX")} - ${priceRange[1].toLocaleString("es-MX")} MXN
              </span>
            </div>
            <div className="flex gap-4 items-center">
              <input type="range" min={0} max={maxPrice} value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="flex-1 accent-amber-500" />
              <input type="range" min={0} max={maxPrice} value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="flex-1 accent-amber-500" />
            </div>
          </div>

          {/* Grid layout toggle */}
          <div className="bg-white dark:bg-stone-800 rounded-lg p-2 border border-stone-200 dark:border-stone-700 flex items-center gap-2">
            <button
              onClick={() => setGridLayout("grid")}
              className={`p-2 rounded-lg transition-colors ${gridLayout === "grid" ? "bg-amber-500 text-stone-900" : "text-stone-400 hover:text-stone-600"}`}
              aria-label="Vista cuadrícula"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setGridLayout("masonry")}
              className={`p-2 rounded-lg transition-colors ${gridLayout === "masonry" ? "bg-amber-500 text-stone-900" : "text-stone-400 hover:text-stone-600"}`}
              aria-label="Vista mosaico"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10-1a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1h-4a1 1 0 01-1-1v-5z" />
              </svg>
            </button>
            <button
              onClick={() => setGridLayout("list")}
              className={`p-2 rounded-lg transition-colors ${gridLayout === "list" ? "bg-amber-500 text-stone-900" : "text-stone-400 hover:text-stone-600"}`}
              aria-label="Vista lista"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-amber-500 text-stone-900 shadow-md"
                  : "bg-stone-200 dark:bg-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-stone-400 text-sm mb-6" aria-live="polite">
          {filtered.length} pintura{filtered.length !== 1 ? "s" : ""} encontrada{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid */}
        {gridLayout === "grid" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((painting, i) => (
              <div key={painting.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                <PaintingCard painting={painting} />
              </div>
            ))}
          </div>
        )}

        {gridLayout === "masonry" && (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {filtered.map((painting, i) => (
              <div key={painting.id} className="break-inside-avoid animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                <PaintingCard painting={painting} />
              </div>
            ))}
          </div>
        )}

        {gridLayout === "list" && (
          <div className="space-y-4">
            {filtered.map((painting, i) => (
              <Link
                key={painting.id}
                href={`/pintura/${painting.id}`}
                className="flex gap-4 bg-white dark:bg-stone-800 rounded-xl p-4 hover:shadow-lg transition-all animate-fade-in group"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="w-32 h-24 rounded-lg flex-shrink-0 overflow-hidden" style={{ background: painting.gradient }}>
                  <div className="w-full h-full flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-all">
                    <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold group-hover:text-amber-600 transition-colors">{painting.title}</h3>
                      <p className="text-sm text-stone-500">{painting.artist} · {painting.year}</p>
                    </div>
                    <p className="text-lg font-bold text-amber-700 dark:text-amber-400 whitespace-nowrap">
                      ${painting.price.toLocaleString("es-MX")}
                    </p>
                  </div>
                  <p className="text-sm text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">{painting.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full">
                      {painting.category}
                    </span>
                    <span className="text-xs text-stone-400">{painting.medium}</span>
                    {painting.originalPrice && painting.originalPrice > painting.price && (
                      <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full font-medium">
                        -{Math.round(((painting.originalPrice - painting.price) / painting.originalPrice) * 100)}%
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <svg className="w-16 h-16 text-stone-300 dark:text-stone-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-stone-400 text-lg">No se encontraron pinturas con esos criterios.</p>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { paintings } from "@/lib/data";
import { useCompare } from "@/lib/compare-context";
import PaintingImage from "@/components/PaintingImage";
import CompareSlider from "@/components/CompareSlider";

export default function CompararPage() {
  const { compared, addToCompare, removeFromCompare, isInCompare } = useCompare();
  const [viewMode, setViewMode] = useState<"table" | "slider">("table");

  const toggleSelection = (id: string) => {
    const painting = paintings.find((p) => p.id === id);
    if (!painting) return;
    if (isInCompare(id)) {
      removeFromCompare(id);
    } else {
      addToCompare(painting);
    }
  };

  const avgPrice = compared.length
    ? compared.reduce((sum, p) => sum + p.price, 0) / compared.length
    : 0;

  const cheapest = compared.length
    ? [...compared].sort((a, b) => a.price - b.price)[0]
    : null;

  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          <span className="text-amber-600">Comparar</span> Pinturas
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-8 max-w-xl mx-auto">
          Selecciona hasta 3 pinturas para comparar sus características lado a lado.
        </p>

        {/* Quick add buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <span className="text-sm text-stone-500 mr-2">Agregar rápido:</span>
          {paintings.slice(0, 6).map((p) => (
            <button
              key={p.id}
              onClick={() => toggleSelection(p.id)}
              disabled={!isInCompare(p.id) && compared.length >= 3}
              aria-pressed={isInCompare(p.id)}
              className={`text-xs px-3 py-1.5 rounded-full transition-all ${
                isInCompare(p.id)
                  ? "bg-amber-500 text-stone-900 font-bold"
                  : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isInCompare(p.id) ? "✓ " : ""}{p.title}
            </button>
          ))}
        </div>

        {/* Selection grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-12">
          {paintings.map((painting) => {
            const isSelected = isInCompare(painting.id);
            return (
              <button
                key={painting.id}
                onClick={() => toggleSelection(painting.id)}
                aria-pressed={isSelected}
                disabled={!isSelected && compared.length >= 3}
                className={`relative rounded-xl overflow-hidden transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                  isSelected
                    ? "ring-4 ring-amber-500 shadow-lg scale-[1.02]"
                    : "ring-1 ring-stone-200 dark:ring-stone-700 hover:ring-amber-300"
                }`}
              >
                <PaintingImage title={painting.title} gradient={painting.gradient} size="sm" />
                <div className="p-3 text-left">
                  <p className="font-semibold text-sm truncate">{painting.title}</p>
                  <p className="text-xs text-stone-500">{painting.artist}</p>
                  <p className="text-xs text-amber-600 font-medium mt-1">${painting.price.toLocaleString("es-MX")}</p>
                </div>
                {isSelected && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-stone-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {compared.length < 2 && (
          <p className="text-center text-stone-400 py-8">
            Selecciona al menos 2 pinturas para ver la comparación.
          </p>
        )}

        {/* View mode toggle */}
        {compared.length >= 2 && (
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setViewMode("table")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                viewMode === "table"
                  ? "bg-amber-500 text-stone-900"
                  : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
              }`}
            >
              <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Tabla
            </button>
            <button
              onClick={() => setViewMode("slider")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                viewMode === "slider"
                  ? "bg-amber-500 text-stone-900"
                  : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
              }`}
            >
              <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
              </svg>
              Slider Visual
            </button>
          </div>
        )}

        {/* Comparison stats */}
        {compared.length >= 2 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white dark:bg-stone-800 rounded-xl p-4 text-center shadow">
              <p className="text-xs text-stone-500 uppercase tracking-wide">Precio promedio</p>
              <p className="text-xl font-bold text-amber-700 dark:text-amber-400 mt-1">${avgPrice.toLocaleString("es-MX", { maximumFractionDigits: 0 })}</p>
            </div>
            <div className="bg-white dark:bg-stone-800 rounded-xl p-4 text-center shadow">
              <p className="text-xs text-stone-500 uppercase tracking-wide">Mejor precio</p>
              <p className="text-xl font-bold text-green-600 mt-1">{cheapest?.title}</p>
              <p className="text-xs text-stone-400">${cheapest?.price.toLocaleString("es-MX")}</p>
            </div>
            <div className="bg-white dark:bg-stone-800 rounded-xl p-4 text-center shadow">
              <p className="text-xs text-stone-500 uppercase tracking-wide">Diferencia</p>
              <p className="text-xl font-bold text-stone-700 dark:text-stone-300 mt-1">
                ${compared.length >= 2 ? (Math.max(...compared.map(p => p.price)) - Math.min(...compared.map(p => p.price))).toLocaleString("es-MX") : 0}
              </p>
            </div>
          </div>
        )}

        {/* Slider view */}
        {compared.length === 2 && viewMode === "slider" && (
          <CompareSlider left={compared[0]} right={compared[1]} />
        )}

        {/* Table view */}
        {compared.length >= 2 && viewMode === "table" && (
          <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-lg overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-700">
                    <th className="text-left p-4 text-stone-500 font-medium w-40">Característica</th>
                    {compared.map((p) => (
                      <th key={p.id} className="p-4 text-center">
                        <div className="w-16 h-12 mx-auto rounded-lg mb-2" style={{ background: p.gradient }} />
                        <p className="font-bold">{p.title}</p>
                        <p className="text-sm text-stone-500">{p.artist}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-stone-100 dark:border-stone-700">
                    <td className="p-4 text-stone-500 font-medium">Precio</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-center font-bold text-amber-700 dark:text-amber-400">
                        ${p.price.toLocaleString("es-MX")} MXN
                      </td>
                    ))}
                  </tr>
                  {compared.some(p => p.originalPrice) && (
                    <tr className="border-b border-stone-100 dark:border-stone-700">
                      <td className="p-4 text-stone-500 font-medium">Precio original</td>
                      {compared.map((p) => (
                        <td key={p.id} className="p-4 text-center text-sm text-stone-400">
                          {p.originalPrice ? `$${p.originalPrice.toLocaleString("es-MX")}` : "—"}
                        </td>
                      ))}
                    </tr>
                  )}
                  <tr className="border-b border-stone-100 dark:border-stone-700">
                    <td className="p-4 text-stone-500 font-medium">Categoría</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-center">
                        <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full text-sm">
                          {p.category}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-stone-100 dark:border-stone-700">
                    <td className="p-4 text-stone-500 font-medium">Medio</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-center text-sm">{p.medium}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-stone-100 dark:border-stone-700">
                    <td className="p-4 text-stone-500 font-medium">Dimensiones</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-center text-sm">{p.dimensions}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-stone-100 dark:border-stone-700">
                    <td className="p-4 text-stone-500 font-medium">Año</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-center text-sm">{p.year}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-stone-100 dark:border-stone-700">
                    <td className="p-4 text-stone-500 font-medium">Descripción</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-center text-sm text-stone-500 dark:text-stone-400 max-w-[200px]">
                        {p.description.substring(0, 100)}...
                      </td>
                    ))}
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="bg-stone-50 dark:bg-stone-700/50">
                    <td className="p-4 font-medium">Acción</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-center">
                        <Link href={`/pintura/${p.id}`} className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-2 px-4 rounded-lg text-sm transition-colors inline-block">
                          Ver Detalle
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

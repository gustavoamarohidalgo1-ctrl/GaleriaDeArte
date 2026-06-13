"use client";

import { useState } from "react";

interface PricePoint {
  date: string;
  price: number;
}

interface PriceHistoryProps {
  currentPrice: number;
  originalPrice?: number;
  history: PricePoint[];
}

export default function PriceHistory({ currentPrice, originalPrice, history }: PriceHistoryProps) {
  const [showChart, setShowChart] = useState(false);

  const prices = history.map((h) => h.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const range = maxPrice - minPrice || 1;

  const chartHeight = 80;
  const chartWidth = 280;
  const padding = 10;

  const points = history.map((h, i) => {
    const x = padding + (i / (history.length - 1)) * (chartWidth - 2 * padding);
    const y = padding + (1 - (h.price - minPrice) / range) * (chartHeight - 2 * padding);
    return { x, y, ...h };
  });

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight - padding} L ${points[0].x} ${chartHeight - padding} Z`;

  const lowestPrice = minPrice;
  const highestPrice = maxPrice;
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);

  return (
    <div className="bg-white dark:bg-stone-800 rounded-xl p-4 shadow">
      <button
        onClick={() => setShowChart(!showChart)}
        className="w-full flex items-center justify-between"
      >
        <h4 className="text-sm font-bold flex items-center gap-2">
          <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          Historial de precios
        </h4>
        <svg
          className={`w-4 h-4 text-stone-400 transition-transform ${showChart ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {showChart && (
        <div className="mt-4 animate-fade-in">
          {/* Chart */}
          <div className="bg-stone-50 dark:bg-stone-700/50 rounded-lg p-3 mb-3">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-20">
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                <line
                  key={ratio}
                  x1={padding}
                  y1={padding + ratio * (chartHeight - 2 * padding)}
                  x2={chartWidth - padding}
                  y2={padding + ratio * (chartHeight - 2 * padding)}
                  stroke="currentColor"
                  className="text-stone-200 dark:text-stone-600"
                  strokeWidth="0.5"
                  strokeDasharray="2,2"
                />
              ))}

              {/* Area fill */}
              <path d={areaD} fill="url(#priceGradient)" opacity="0.3" />

              {/* Line */}
              <path d={pathD} fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              {/* Points */}
              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="3" fill="#d97706" stroke="white" strokeWidth="1.5" />
              ))}

              {/* Gradient definition */}
              <defs>
                <linearGradient id="priceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#d97706" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Date labels */}
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-stone-400">{history[0]?.date}</span>
              <span className="text-[10px] text-stone-400">{history[history.length - 1]?.date}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[10px] text-stone-500">Más bajo</p>
              <p className="text-xs font-bold text-green-600">${lowestPrice.toLocaleString("es-MX")}</p>
            </div>
            <div>
              <p className="text-[10px] text-stone-500">Promedio</p>
              <p className="text-xs font-bold text-stone-600 dark:text-stone-300">${avgPrice.toLocaleString("es-MX")}</p>
            </div>
            <div>
              <p className="text-[10px] text-stone-500">Más alto</p>
              <p className="text-xs font-bold text-red-500">${highestPrice.toLocaleString("es-MX")}</p>
            </div>
          </div>

          {/* Current vs original */}
          {originalPrice && originalPrice > currentPrice && (
            <div className="mt-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-2 text-center">
              <p className="text-xs text-green-700 dark:text-green-400">
                Precio actual <strong>${currentPrice.toLocaleString("es-MX")}</strong> es{" "}
                <strong>{Math.round(((originalPrice - currentPrice) / originalPrice) * 100)}%</strong> menor al precio original
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

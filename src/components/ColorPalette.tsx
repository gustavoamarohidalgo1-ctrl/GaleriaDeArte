"use client";

import { useState } from "react";

interface ColorPaletteProps {
  colors: string[];
}

export default function ColorPalette({ colors }: ColorPaletteProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyColor = (color: string, index: number) => {
    navigator.clipboard.writeText(color);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="bg-white dark:bg-stone-800 rounded-xl p-4 shadow">
      <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
        <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
        Paleta de colores
      </h4>
      <div className="flex gap-2">
        {colors.map((color, i) => (
          <button
            key={i}
            onClick={() => copyColor(color, i)}
            className="relative group flex-1"
            title={`Copiar ${color}`}
          >
            <div
              className="w-full h-10 rounded-lg shadow-inner transition-transform group-hover:scale-110 group-hover:shadow-lg"
              style={{ backgroundColor: color }}
            />
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {copiedIndex === i ? "¡Copiado!" : color}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

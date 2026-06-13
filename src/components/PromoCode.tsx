"use client";

import { useState } from "react";
import { usePromo } from "@/lib/promo-context";

const VALID_CODES: Record<string, number> = {
  ARTE10: 10,
  BIENVENIDO: 15,
  GALERIA20: 20,
};

export default function PromoCode() {
  const { appliedCode, applyPromo, clearPromo } = usePromo();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    if (!code.trim()) return;
    setError("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 800));

    const discount = VALID_CODES[code.toUpperCase()];
    if (discount) {
      applyPromo(code.toUpperCase(), discount);
      setCode("");
    } else {
      setError("Código no válido");
    }
    setLoading(false);
  };

  if (appliedCode) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
          </svg>
          <span className="text-sm font-medium text-green-700 dark:text-green-400">
            Código <strong>{appliedCode}</strong> aplicado
          </span>
        </div>
        <button onClick={clearPromo} className="text-green-600 hover:text-green-800 text-sm font-medium">
          Quitar
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => { setCode(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleApply()}
          placeholder="Código de descuento"
          className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-stone-700 border border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:outline-none text-sm"
        />
        <button
          onClick={handleApply}
          disabled={loading || !code.trim()}
          className="bg-stone-800 dark:bg-stone-600 hover:bg-stone-900 dark:hover:bg-stone-500 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors disabled:opacity-50"
        >
          {loading ? "..." : "Aplicar"}
        </button>
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

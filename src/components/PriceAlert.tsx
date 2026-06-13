"use client";

import { useState } from "react";

interface PriceAlertProps {
  paintingTitle: string;
  currentPrice: number;
}

export default function PriceAlert({ paintingTitle, currentPrice }: PriceAlertProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [targetPrice, setTargetPrice] = useState(Math.round(currentPrice * 0.9));
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    setSending(false);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 text-center">
        <svg className="w-6 h-6 text-green-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-green-700 dark:text-green-400 text-sm">
          Te notificaremos cuando <strong>{paintingTitle}</strong> baje de <strong>${targetPrice.toLocaleString("es-MX")}</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-stone-100 dark:bg-stone-800 rounded-xl p-4">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-sm">Alerta de precio</p>
              <p className="text-xs text-stone-500">Recibe una notificación cuando baje de precio</p>
            </div>
          </div>
          <svg className="w-5 h-5 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-sm flex items-center gap-2">
              <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              Configurar alerta
            </h4>
            <button type="button" onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-stone-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="bg-white dark:bg-stone-700 rounded-lg p-3 mb-3">
            <label className="block text-xs text-stone-500 mb-1">Precio objetivo</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={Math.round(currentPrice * 0.5)}
                max={currentPrice}
                value={targetPrice}
                onChange={(e) => setTargetPrice(Number(e.target.value))}
                className="flex-1 accent-amber-500"
              />
              <span className="font-bold text-amber-700 dark:text-amber-400 text-sm min-w-[80px] text-right">
                ${targetPrice.toLocaleString("es-MX")}
              </span>
            </div>
            <p className="text-[10px] text-stone-400 mt-1">
              Descuento: {Math.round(((currentPrice - targetPrice) / currentPrice) * 100)}% · Ahorro: ${(currentPrice - targetPrice).toLocaleString("es-MX")}
            </p>
          </div>

          <div className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-stone-700 border border-stone-200 dark:border-stone-600 focus:border-amber-500 focus:outline-none text-sm"
            />
            <button
              type="submit"
              disabled={sending}
              className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-2 px-4 rounded-lg text-sm transition-colors disabled:opacity-50"
            >
              {sending ? "..." : "Activar"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

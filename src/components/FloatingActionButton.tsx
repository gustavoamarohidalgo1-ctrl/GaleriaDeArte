"use client";

import { useState } from "react";
import Link from "next/link";

export default function FloatingActionButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Menu items */}
      {open && (
        <div className="absolute bottom-16 left-0 space-y-2 animate-fade-in">
          <Link
            href="/catalogo"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 bg-white dark:bg-stone-800 shadow-lg rounded-full pl-4 pr-5 py-2.5 hover:shadow-xl transition-all text-sm font-medium"
          >
            <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Catálogo
          </Link>
          <Link
            href="/contacto"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 bg-white dark:bg-stone-800 shadow-lg rounded-full pl-4 pr-5 py-2.5 hover:shadow-xl transition-all text-sm font-medium"
          >
            <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Contacto
          </Link>
          <Link
            href="/faq"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 bg-white dark:bg-stone-800 shadow-lg rounded-full pl-4 pr-5 py-2.5 hover:shadow-xl transition-all text-sm font-medium"
          >
            <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            FAQ
          </Link>
        </div>
      )}

      {/* FAB button */}
      <button
        onClick={() => setOpen(!open)}
        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
          open
            ? "bg-stone-800 dark:bg-stone-700 text-white rotate-45"
            : "bg-amber-500 hover:bg-amber-600 text-stone-900 animate-pulse-glow"
        }`}
        aria-label="Accesos rápidos"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
    </div>
  );
}

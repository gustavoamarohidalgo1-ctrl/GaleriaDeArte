"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast-context";

interface MiniCartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MiniCart({ isOpen, onClose }: MiniCartProps) {
  const { items, removeItem, updateQuantity, total, itemCount } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-stone-900 shadow-2xl animate-slide-left flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-stone-200 dark:border-stone-700">
          <h2 className="font-bold text-lg">
            Tu Carrito {itemCount > 0 && <span className="text-stone-400 font-normal text-sm">({itemCount})</span>}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg transition-colors" aria-label="Cerrar carrito">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center py-12 text-stone-400">
              <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              <p className="mb-4">Tu carrito está vacío</p>
              <Link
                href="/catalogo"
                onClick={onClose}
                className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-2 px-6 rounded-lg transition-colors"
              >
                Ver Catálogo
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.cartKey} className="flex gap-3 bg-stone-50 dark:bg-stone-800 rounded-lg p-3">
                  <div className="w-16 h-16 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: item.painting.gradient }}>
                    <span className="text-white/50 text-[10px] font-medium text-center px-1">{item.painting.title}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{item.painting.title}</h3>
                    <p className="text-xs text-stone-500 truncate">{item.painting.artist}</p>
                    {item.sizeLabel && <p className="text-[10px] text-stone-400">{item.sizeLabel}{item.frameLabel && item.frameLabel !== "Sin marco" ? ` · ${item.frameLabel}` : ""}</p>}
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                          aria-label="Reducir cantidad"
                          className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 flex items-center justify-center text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                          disabled={item.quantity >= 10}
                          aria-label="Aumentar cantidad"
                          className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 flex items-center justify-center text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
                        ${((item.unitPrice + (item.framePrice || 0)) * item.quantity).toLocaleString("es-MX")}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      removeItem(item.cartKey);
                      showToast("Artículo eliminado", "info");
                    }}
                    className="text-stone-400 hover:text-red-500 p-1 self-start transition-colors"
                    aria-label="Eliminar"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone-200 dark:border-stone-700 p-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-stone-500">Subtotal</span>
              <span className="font-bold text-lg text-amber-700 dark:text-amber-400">${total.toLocaleString("es-MX")} MXN</span>
            </div>
            <div className="flex gap-3">
              <Link
                href="/carrito"
                onClick={onClose}
                className="flex-1 text-center border-2 border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300 font-bold py-2.5 px-4 rounded-lg transition-colors text-sm"
              >
                Ver carrito
              </Link>
              <Link
                href="/checkout"
                onClick={onClose}
                className="flex-1 text-center bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-2.5 px-4 rounded-lg transition-colors text-sm"
              >
                Pagar
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

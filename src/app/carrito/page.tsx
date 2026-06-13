"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast-context";
import { usePromo } from "@/lib/promo-context";
import PromoCode from "@/components/PromoCode";

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  if (timeLeft === 0) return null;

  return (
    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 mb-6 flex items-center gap-3">
      <svg className="w-5 h-5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p className="text-sm text-amber-700 dark:text-amber-400">
        <strong>Reserva temporal:</strong> Tus artículos están reservados por{" "}
        <span className="font-mono font-bold">
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </span>
      </p>
    </div>
  );
}

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, clearCart, saveForLater, savedItems, moveToCart, removeSaved, total, itemCount } = useCart();
  const { showToast } = useToast();
  const { discount, appliedCode } = usePromo();
  const [confirmingClear, setConfirmingClear] = useState(false);

  const discountAmount = Math.round(total * discount / 100);
  const finalTotal = total - discountAmount;

  if (items.length === 0) {
    return (
      <div className="py-24 px-4 text-center">
        <svg className="w-24 h-24 text-stone-300 dark:text-stone-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
        </svg>
        <h1 className="text-3xl font-bold mb-4">Tu carrito est\u00e1 vac\u00edo</h1>
        <p className="text-stone-500 dark:text-stone-400 mb-8">Explora nuestro cat\u00e1logo y encuentra la pintura perfecta.</p>
        <Link href="/catalogo" className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors">
          Ver Cat\u00e1logo
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Tu <span className="text-amber-600">Carrito</span>
        </h1>

        <CountdownTimer />

        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.cartKey} className="bg-white dark:bg-stone-800 rounded-lg shadow-md p-4 flex flex-col sm:flex-row gap-4 items-center transition-colors">
              <div className="w-20 h-20 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: item.painting.gradient }}>
                <span className="text-white/60 text-xs font-medium text-center px-1">{item.painting.title}</span>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-semibold text-lg">{item.painting.title}</h3>
                <p className="text-stone-500 dark:text-stone-400 text-sm">{item.painting.artist} &middot; {item.painting.medium}</p>
                {(item.sizeLabel || item.frameLabel) && (
                  <p className="text-xs text-stone-400 mt-0.5">
                    {item.sizeLabel}{item.frameLabel && item.frameLabel !== "Sin marco" ? ` · Marco ${item.frameLabel}` : ""}
                  </p>
                )}
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-3">
                <button onClick={() => updateQuantity(item.cartKey, item.quantity - 1)} className="w-8 h-8 rounded-full bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 flex items-center justify-center font-bold transition-colors" aria-label="Reducir cantidad">
                  -
                </button>
                <span className="font-semibold w-8 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.cartKey, item.quantity + 1)} disabled={item.quantity >= 10} className="w-8 h-8 rounded-full bg-stone-200 dark:bg-stone-700 hover:bg-stone-300 dark:hover:bg-stone-600 flex items-center justify-center font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Aumentar cantidad">
                  +
                </button>
              </div>

              <div className="text-center sm:text-right min-w-[100px]">
                <p className="font-bold text-amber-700 dark:text-amber-400">
                  ${((item.unitPrice + (item.framePrice || 0)) * item.quantity).toLocaleString("es-MX")} MXN
                </p>
                {item.quantity > 1 && (
                  <p className="text-stone-400 text-xs">${(item.unitPrice + (item.framePrice || 0)).toLocaleString("es-MX")} c/u</p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => saveForLater(item.cartKey)}
                  className="text-stone-400 hover:text-amber-600 p-2 transition-colors"
                  title="Guardar para después"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
                <button onClick={() => {
                  removeItem(item.cartKey);
                  showToast("Artículo eliminado del carrito", "info");
                }} className="text-red-400 hover:text-red-600 p-2 transition-colors" aria-label="Eliminar">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 bg-white dark:bg-stone-800 rounded-lg shadow-md p-6 transition-colors">
          <div className="flex justify-between items-center mb-2">
            <span className="text-stone-500 dark:text-stone-400">Subtotal ({itemCount} art\u00edculo{itemCount !== 1 ? "s" : ""})</span>
            <span className="text-stone-600 dark:text-stone-300">${total.toLocaleString("es-MX")} MXN</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between items-center mb-2 text-green-600">
              <span className="text-sm">Descuento ({discount}%)</span>
              <span className="text-sm">-${discountAmount.toLocaleString("es-MX")} MXN</span>
            </div>
          )}
          <div className="flex justify-between items-center mb-2">
            <span className="text-stone-500 dark:text-stone-400">Env\u00edo</span>
            <span className="text-green-600 font-medium">Gratis</span>
          </div>
          <div className="border-t border-stone-200 dark:border-stone-700 mt-3 pt-3 flex justify-between items-center">
            <span className="text-lg font-bold">Total</span>
            <span className="text-2xl font-bold text-amber-700 dark:text-amber-400">${finalTotal.toLocaleString("es-MX")} MXN</span>
          </div>

          {/* Promo code */}
          <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-700">
            <PromoCode />
          </div>

          {/* Payment methods */}
          <div className="mt-6 pt-4 border-t border-stone-200 dark:border-stone-700">
            <p className="text-xs text-stone-400 mb-3 text-center">Métodos de pago aceptados</p>
            <div className="flex justify-center gap-4">
              {["Visa", "Mastercard", "Amex", "OXXO", "PayPal"].map((m) => (
                <span key={m} className="text-xs bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-300 px-3 py-1.5 rounded font-medium">
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            {confirmingClear ? (
              <div className="flex-1 flex gap-2">
                <button onClick={() => { clearCart(); setConfirmingClear(false); showToast("Carrito vaciado", "info"); }} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                  Confirmar
                </button>
                <button onClick={() => setConfirmingClear(false)} className="flex-1 border-2 border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-300 font-bold py-3 px-6 rounded-lg transition-colors">
                  Cancelar
                </button>
              </div>
            ) : (
              <button onClick={() => setConfirmingClear(true)} className="flex-1 border-2 border-stone-300 dark:border-stone-600 hover:border-red-400 hover:text-red-600 text-stone-600 dark:text-stone-300 font-bold py-3 px-6 rounded-lg transition-colors">
                Vaciar Carrito
              </button>
            )}
            <Link href="/catalogo" className="flex-1 text-center border-2 border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300 font-bold py-3 px-6 rounded-lg transition-colors">
              Seguir Comprando
            </Link>
            <Link href="/checkout" className="flex-1 bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg text-center">
              Proceder al Pago
            </Link>
          </div>
        </div>

        {/* Saved for later */}
        {savedItems.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">
              Guardados <span className="text-amber-600">para después</span>
            </h2>
            <div className="space-y-3">
              {savedItems.map((item) => (
                <div key={item.cartKey} className="bg-white dark:bg-stone-800 rounded-lg shadow p-4 flex items-center gap-4 transition-colors">
                  <div className="w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: item.painting.gradient }}>
                    <span className="text-white/60 text-xs font-medium text-center px-1">{item.painting.title}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{item.painting.title}</h3>
                    <p className="text-stone-500 dark:text-stone-400 text-xs">{item.painting.artist}</p>
                    {(item.sizeLabel || item.frameLabel) && (
                      <p className="text-xs text-stone-400 mt-0.5">
                        {item.sizeLabel}{item.frameLabel && item.frameLabel !== "Sin marco" ? ` · ${item.frameLabel}` : ""}
                      </p>
                    )}
                    <p className="font-bold text-amber-700 dark:text-amber-400 text-sm mt-1">${item.unitPrice.toLocaleString("es-MX")} MXN</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => moveToCart(item.cartKey)}
                      className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-2 px-3 rounded-lg text-xs transition-colors"
                    >
                      Agregar al carrito
                    </button>
                    <button
                      onClick={() => removeSaved(item.cartKey)}
                      className="text-stone-400 hover:text-red-500 p-2 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

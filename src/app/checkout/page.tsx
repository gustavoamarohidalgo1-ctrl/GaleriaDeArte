"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { usePromo } from "@/lib/promo-context";
import PromoCode from "@/components/PromoCode";

type Step = 1 | 2 | 3;

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { discount } = usePromo();
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber] = useState(() => Math.floor(Math.random() * 9000) + 1000);
  const [redirecting, setRedirecting] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const discountAmount = Math.round(total * discount / 100);
  const finalTotal = total - discountAmount;

  useEffect(() => {
    if (items.length === 0 && !orderPlaced) {
      setRedirecting(true);
      const timer = setTimeout(() => router.push("/carrito"), 2000);
      return () => clearTimeout(timer);
    }
  }, [items.length, orderPlaced, router]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "El nombre es obligatorio";
    if (!formData.email.trim()) errs.email = "El correo es obligatorio";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = "Correo inválido";
    if (!formData.phone.trim()) errs.phone = "El teléfono es obligatorio";
    if (!formData.address.trim()) errs.address = "La dirección es obligatoria";
    if (!formData.city.trim()) errs.city = "La ciudad es obligatoria";
    if (!formData.state.trim()) errs.state = "El estado es obligatorio";
    if (!formData.zip.trim()) errs.zip = "El código postal es obligatorio";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.cardNumber.trim()) errs.cardNumber = "El número de tarjeta es obligatorio";
    else if (formData.cardNumber.replace(/\s/g, "").length < 16) errs.cardNumber = "Número de tarjeta inválido";
    if (!formData.cardName.trim()) errs.cardName = "El nombre en la tarjeta es obligatorio";
    if (!formData.expiry.trim()) errs.expiry = "La fecha de expiración es obligatoria";
    else if (!/^\d{2}\/\d{2}$/.test(formData.expiry)) errs.expiry = "Formato MM/AA";
    if (!formData.cvv.trim()) errs.cvv = "El CVV es obligatorio";
    else if (formData.cvv.length < 3) errs.cvv = "CVV inválido";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (validateStep1()) setStep(2);
    } else if (step === 2) {
      if (validateStep2()) setStep(3);
    } else {
      setConfirming(true);
      setTimeout(() => {
        setOrderPlaced(true);
        clearCart();
      }, 1500);
    }
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="py-24 px-4 text-center">
        {redirecting ? (
          <>
            <svg className="w-16 h-16 text-amber-500 mx-auto mb-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <h1 className="text-3xl font-bold mb-4">Tu carrito est\u00e1 vac\u00edo</h1>
            <p className="text-stone-500 dark:text-stone-400">Redirigiendo al carrito...</p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-4">Tu carrito est\u00e1 vac\u00edo</h1>
            <Link href="/catalogo" className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors">
              Ver Cat\u00e1logo
            </Link>
          </>
        )}
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="py-24 px-4 text-center">
        <div className="max-w-md mx-auto animate-scale-in">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-4">\u00a1Pedido Realizado!</h1>
          <p className="text-stone-500 dark:text-stone-400 mb-2">
            Tu pedido #GA-{orderNumber} ha sido confirmado.
          </p>
          <p className="text-stone-500 dark:text-stone-400 mb-8">
            Recibir\u00e1s un correo de confirmaci\u00f3n con los detalles de tu env\u00edo.
          </p>
          <Link href="/catalogo" className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors">
            Seguir Comprando
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          <span className="text-amber-600">Checkout</span>
        </h1>

        {/* Progress steps */}
        <div className="flex items-center justify-center mb-12 max-w-lg mx-auto">
          {[
            { num: 1, label: "Env\u00edo" },
            { num: 2, label: "Pago" },
            { num: 3, label: "Confirmar" },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                  step >= s.num
                    ? "bg-amber-500 text-stone-900"
                    : "bg-stone-200 dark:bg-stone-700 text-stone-500"
                }`}>
                  {step > s.num ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : s.num}
                </div>
                <span className="text-xs mt-1 text-stone-500">{s.label}</span>
              </div>
              {i < 2 && (
                <div className={`w-16 sm:w-24 h-0.5 mx-2 mb-5 transition-colors ${
                  step > s.num ? "bg-amber-500" : "bg-stone-200 dark:bg-stone-700"
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-6 animate-fade-in">
                  <h2 className="text-xl font-bold mb-6">Informaci\u00f3n de env\u00edo</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="name" className="block text-sm font-medium mb-1">Nombre completo</label>
                      <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} autoComplete="name"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.name ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                      <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.email ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-1">Tel\u00e9fono</label>
                      <input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.phone ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="block text-sm font-medium mb-1">Direcci\u00f3n</label>
                      <input id="address" type="text" name="address" value={formData.address} onChange={handleChange} autoComplete="street-address"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.address ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`} />
                      {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                    </div>
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium mb-1">Ciudad</label>
                      <input id="city" type="text" name="city" value={formData.city} onChange={handleChange} autoComplete="address-level2"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.city ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`} />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label htmlFor="state" className="block text-sm font-medium mb-1">Estado</label>
                      <select id="state" name="state" value={formData.state} onChange={handleChange} autoComplete="address-level1"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.state ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`}>
                        <option value="">Seleccionar</option>
                        <option value="AGU">Aguascalientes</option>
                        <option value="BCN">Baja California</option>
                        <option value="BCS">Baja California Sur</option>
                        <option value="CAM">Campeche</option>
                        <option value="CHP">Chiapas</option>
                        <option value="CHH">Chihuahua</option>
                        <option value="COA">Coahuila</option>
                        <option value="COL">Colima</option>
                        <option value="CMX">Ciudad de M\u00e9xico</option>
                        <option value="DUR">Durango</option>
                        <option value="GUA">Guanajuato</option>
                        <option value="GRO">Guerrero</option>
                        <option value="HID">Hidalgo</option>
                        <option value="JAL">Jalisco</option>
                        <option value="MEX">Estado de M\u00e9xico</option>
                        <option value="MIC">Michoac\u00e1n</option>
                        <option value="MOR">Morelos</option>
                        <option value="NAY">Nayarit</option>
                        <option value="NLE">Nuevo Le\u00f3n</option>
                        <option value="OAX">Oaxaca</option>
                        <option value="PUE">Puebla</option>
                        <option value="QUE">Quer\u00e9taro</option>
                        <option value="ROO">Quintana Roo</option>
                        <option value="SLP">San Luis Potos\u00ed</option>
                        <option value="SIN">Sinaloa</option>
                        <option value="SON">Sonora</option>
                        <option value="TAB">Tabasco</option>
                        <option value="TAM">Tamaulipas</option>
                        <option value="TLA">Tlaxcala</option>
                        <option value="VER">Veracruz</option>
                        <option value="YUC">Yucat\u00e1n</option>
                        <option value="ZAC">Zacatecas</option>
                        <option value="OTRO">Otro</option>
                      </select>
                      {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <label htmlFor="zip" className="block text-sm font-medium mb-1">C\u00f3digo Postal</label>
                      <input id="zip" type="text" name="zip" value={formData.zip} onChange={handleChange} autoComplete="postal-code"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.zip ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`} />
                      {errors.zip && <p className="text-red-500 text-xs mt-1">{errors.zip}</p>}
                    </div>
                  </div>
                  <button type="submit" className="mt-6 w-full bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-6 rounded-lg transition-colors">
                    Continuar al Pago
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-6 animate-fade-in">
                  <h2 className="text-xl font-bold mb-6">Informaci\u00f3n de Pago</h2>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="cardNumber" className="block text-sm font-medium mb-1">N\u00famero de Tarjeta</label>
                      <input id="cardNumber" type="text" name="cardNumber" value={formData.cardNumber} onChange={handleChange}
                        placeholder="1234 5678 9012 3456" maxLength={19} autoComplete="cc-number" inputMode="numeric" pattern="[0-9\s]*"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.cardNumber ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`} />
                      {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                    </div>
                    <div>
                      <label htmlFor="cardName" className="block text-sm font-medium mb-1">Nombre en la Tarjeta</label>
                      <input id="cardName" type="text" name="cardName" value={formData.cardName} onChange={handleChange} autoComplete="cc-name"
                        className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                          errors.cardName ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                        }`} />
                      {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiry" className="block text-sm font-medium mb-1">Vencimiento</label>
                        <input id="expiry" type="text" name="expiry" value={formData.expiry} onChange={handleChange}
                          placeholder="MM/AA" maxLength={5} autoComplete="cc-exp"
                          className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                            errors.expiry ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                          }`} />
                        {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                      </div>
                      <div>
                        <label htmlFor="cvv" className="block text-sm font-medium mb-1">CVV</label>
                        <input id="cvv" type="text" name="cvv" value={formData.cvv} onChange={handleChange}
                          placeholder="123" maxLength={4} autoComplete="cc-csc" inputMode="numeric" pattern="[0-9]*"
                          className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                            errors.cvv ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                          }`} />
                        {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button type="button" onClick={() => setStep(1)} className="flex-1 border-2 border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-300 font-bold py-3 px-6 rounded-lg transition-colors">
                      Atr\u00e1s
                    </button>
                    <button type="submit" className="flex-1 bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-6 rounded-lg transition-colors">
                      Revisar Pedido
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-6 animate-fade-in">
                  <h2 className="text-xl font-bold mb-6">Confirmar Pedido</h2>
                  <div className="space-y-4 mb-6">
                    <div className="bg-stone-50 dark:bg-stone-700 rounded-lg p-4">
                      <h3 className="font-semibold text-sm text-stone-500 mb-2">ENV\u00cdO A</h3>
                      <p>{formData.name}</p>
                      <p className="text-stone-500 text-sm">{formData.address}, {formData.city}, {formData.state} {formData.zip}</p>
                      <p className="text-stone-500 text-sm">{formData.email} &middot; {formData.phone}</p>
                    </div>
                    <div className="bg-stone-50 dark:bg-stone-700 rounded-lg p-4">
                      <h3 className="font-semibold text-sm text-stone-500 mb-2">PAGO CON</h3>
                      <p>Tarjeta **** **** **** {formData.cardNumber.slice(-4)}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="flex-1 border-2 border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-300 font-bold py-3 px-6 rounded-lg transition-colors">
                      Atr\u00e1s
                    </button>
                    <button type="submit" disabled={confirming} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                      {confirming ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                          Procesando...
                        </>
                      ) : (
                        "Confirmar Pedido"
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="font-bold text-lg mb-4">Resumen del Pedido</h2>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.painting.id} className="flex gap-3">
                    <div className="w-14 h-14 rounded-lg flex-shrink-0 overflow-hidden" style={{ background: item.painting.gradient }}>
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.painting.title}</p>
                      <p className="text-xs text-stone-500 truncate">{item.painting.artist}</p>
                      <p className="text-xs text-stone-400">Cant: {item.quantity}{item.sizeLabel ? ` · ${item.sizeLabel}` : ""}</p>
                    </div>
                    <p className="text-sm font-semibold whitespace-nowrap">${((item.unitPrice + (item.framePrice || 0)) * item.quantity).toLocaleString("es-MX")}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-stone-200 dark:border-stone-700 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-500">Subtotal</span>
                  <span>${total.toLocaleString("es-MX")}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Descuento ({discount}%)</span>
                    <span>-${discountAmount.toLocaleString("es-MX")}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-stone-500">Env\u00edo</span>
                  <span className="text-green-600">Gratis</span>
                </div>
                <div className="pt-2">
                  <PromoCode />
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-stone-200 dark:border-stone-700">
                  <span>Total</span>
                  <span className="text-amber-700 dark:text-amber-400">${finalTotal.toLocaleString("es-MX")} MXN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

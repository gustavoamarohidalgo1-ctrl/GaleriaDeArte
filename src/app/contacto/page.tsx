"use client";

import { useState } from "react";

export default function ContactoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!form.email.trim()) {
      newErrors.email = "El email es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email inv\u00e1lido";
    }
    if (form.phone && !/^[0-9+\s()-]{7,15}$/.test(form.phone)) {
      newErrors.phone = "Tel\u00e9fono inv\u00e1lido";
    }
    if (!form.message.trim()) {
      newErrors.message = "El mensaje es obligatorio";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "M\u00ednimo 10 caracteres";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setErrors({ submit: data.errors?.[0] || "Error al enviar" });
      }
    } catch {
      setErrors({ submit: "Error de conexión. Intenta de nuevo." });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          <span className="text-amber-600">Contacto</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-12 max-w-xl mx-auto">
          \u00bfTienes alguna pregunta o quieres hacer un pedido personalizado? Escr\u00edbenos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-8 relative">
            {submitted ? (
              <div className="text-center py-12 animate-scale-in">
                <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-2xl font-bold mb-2">\u00a1Mensaje Enviado!</h2>
                <p className="text-stone-500">Te responderemos lo antes posible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium mb-1">Nombre *</label>
                  <input id="contact-name" type="text" name="name" value={form.name} onChange={handleChange} autoComplete="name"
                    className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                      errors.name ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                    }`} placeholder="Tu nombre" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium mb-1">Email *</label>
                  <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email"
                    className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                      errors.email ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                    }`} placeholder="tu@email.com" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium mb-1">Tel\u00e9fono</label>
                  <input id="contact-phone" type="tel" name="phone" value={form.phone} onChange={handleChange} autoComplete="tel"
                    className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 transition-colors ${
                      errors.phone ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                    }`} placeholder="+52 55 1234 5678" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium mb-1">Asunto</label>
                  <select id="contact-subject" name="subject" value={form.subject} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-stone-300 dark:border-stone-600 focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700">
                    <option value="">Seleccionar asunto</option>
                    <option value="pedido">Pedido personalizado</option>
                    <option value="info">Informaci\u00f3n general</option>
                    <option value="envio">Consulta de env\u00edo</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium mb-1">Mensaje *</label>
                  <textarea id="contact-message" name="message" rows={5} value={form.message} onChange={handleChange} maxLength={500}
                    className={`w-full px-4 py-3 rounded-lg border focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700 resize-none transition-colors ${
                      errors.message ? "border-red-500" : "border-stone-300 dark:border-stone-600"
                    }`} placeholder="Cu\u00e9ntanos qu\u00e9 buscas..." />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  <p className="text-xs text-stone-400 mt-1">{form.message.length}/500</p>
                </div>
                {errors.submit && <p className="text-red-500 text-sm text-center">{errors.submit}</p>}
                <button type="submit" disabled={sending} className="w-full bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  {sending ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Enviando...
                    </span>
                  ) : "Enviar Mensaje"}
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-8">
              <h3 className="font-semibold text-lg mb-4">Informaci\u00f3n</h3>
              <ul className="space-y-4 text-stone-600 dark:text-stone-300">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +52 55 1234 5678
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  info@galeriaarte.com
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Coyoac\u00e1n, Ciudad de M\u00e9xico
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-8">
              <h3 className="font-semibold text-lg mb-4">Horario</h3>
              <ul className="space-y-2 text-stone-600 dark:text-stone-300">
                <li className="flex justify-between"><span>Lunes a Viernes</span><span>10:00 - 19:00</span></li>
                <li className="flex justify-between"><span>S\u00e1bados</span><span>10:00 - 15:00</span></li>
                <li className="flex justify-between"><span>Domingos</span><span className="text-red-500">Cerrado</span></li>
              </ul>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-6">
              <h3 className="font-semibold mb-2">Pedido Personalizado</h3>
              <p className="text-stone-600 dark:text-stone-400 text-sm">
                \u00bfTienes una idea en mente? Nuestros artistas pueden crear una obra \u00fanica para ti. Cu\u00e9ntanos tu visi\u00f3n y haremos realidad.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

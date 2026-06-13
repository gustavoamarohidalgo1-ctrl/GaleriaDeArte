"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    question: "\u00bfC\u00f3mo realizo un pedido?",
    answer: "Solo necesitas agregar las pinturas que te gusten al carrito y proceder al pago. Recibir\u00e1s un correo de confirmaci\u00f3n con los detalles de tu pedido.",
  },
  {
    question: "\u00bfCu\u00e1l es el tiempo de env\u00edo?",
    answer: "El env\u00edo est\u00e1ndar tarda de 3 a 5 d\u00edas h\u00e1biles dentro de la Rep\u00fablica Mexicana. Para env\u00edos internacionales cont\u00e1ctanos para cotizaci\u00f3n especial.",
  },
  {
    question: "\u00bfPuedo hacer pedidos personalizados?",
    answer: "\u00a1Por supuesto! Cont\u00e1ctanos a trav\u00e9s de nuestra p\u00e1gina de contacto y cu\u00e9ntanos tu idea. Nuestros artistas pueden crear una obra \u00fanica para ti.",
  },
  {
    question: "\u00bfLas pinturas incluyen marco?",
    answer: "Las pinturas se entregan sin marco a menos que se especifique lo contrario. Ofrecemos servicio de enmarcado premium por un costo adicional.",
  },
  {
    question: "\u00bfQu\u00e9 m\u00e9todos de pago aceptan?",
    answer: "Aceptamos tarjetas de cr\u00e9dito y d\u00e9bito (Visa, Mastercard, Amex), transferencia bancaria, PayPal y pago en OXXO.",
  },
  {
    question: "\u00bfPuedo devolver una pintura?",
    answer: "S\u00ed, tienes 30 d\u00edas para devoluciones. La pintura debe estar en perfectas condiciones. El costo de env\u00edo de devoluci\u00f3n corre por cuenta del cliente.",
  },
  {
    question: "\u00bfC\u00f3mo se empacan las pinturas?",
    answer: "Usamos empaque de alta protecci\u00f3n con burbujas, cart\u00f3n reforzado y esquinas protegidas. Cada pintura se entrega en perfectas condiciones.",
  },
  {
    question: "\u00bfOfrecen descuentos por volumen?",
    answer: "S\u00ed, para pedidos de 3 o m\u00e1s pinturas ofrecemos descuentos especiales. Cont\u00e1ctanos para recibir una cotizaci\u00f3n personalizada.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Preguntas <span className="text-amber-600">Frecuentes</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-12 max-w-xl mx-auto">
          Encuentra respuestas a las preguntas m\u00e1s comunes sobre nuestros productos y servicios.
        </p>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-stone-50 dark:hover:bg-stone-700/50 transition-colors"
              >
                <span className="font-semibold text-stone-800 dark:text-stone-100 pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-stone-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="px-5 pb-5 text-stone-600 dark:text-stone-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 bg-stone-50 dark:bg-stone-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-2">\u00bfNo encontraste tu respuesta?</h2>
          <p className="text-stone-500 dark:text-stone-400 mb-6">
            Nuestro equipo est\u00e1 listo para ayudarte.
          </p>
          <Link
            href="/contacto"
            className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Cont\u00e1ctanos
          </Link>
        </div>
      </div>
    </div>
  );
}

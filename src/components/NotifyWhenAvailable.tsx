"use client";

import { useState } from "react";

interface NotifyWhenAvailableProps {
  paintingTitle: string;
}

export default function NotifyWhenAvailable({ paintingTitle }: NotifyWhenAvailableProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    setSending(false);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 text-center">
        <svg className="w-8 h-8 text-green-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-green-700 dark:text-green-400 font-medium text-sm">
          Te notificaremos cuando <strong>{paintingTitle}</strong> esté disponible.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-stone-100 dark:bg-stone-800 rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
          <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-sm">Agotado temporalmente</h4>
          <p className="text-xs text-stone-500">Te avisamos cuando vuelva a estar disponible</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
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
          {sending ? "..." : "Avisarme"}
        </button>
      </form>
    </div>
  );
}

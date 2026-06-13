"use client";

import { useState } from "react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-2xl w-full max-w-md mx-4 p-8 animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">{mode === "login" ? "\u00a1Bienvenido!" : "\u00a1Cuenta Creada!"}</h3>
            <p className="text-stone-500 dark:text-stone-400">
              {mode === "login" ? "Has iniciado sesi\u00f3n correctamente." : "Tu cuenta ha sido creada exitosamente."}
            </p>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">{mode === "login" ? "Iniciar Sesi\u00f3n" : "Crear Cuenta"}</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <input type="text" required placeholder="Nombre completo"
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 dark:border-stone-600 focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700" />
              )}
              <input type="email" required placeholder="Email"
                className="w-full px-4 py-3 rounded-lg border border-stone-300 dark:border-stone-600 focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700" />
              <input type="password" required placeholder="Contrase\u00f1a"
                className="w-full px-4 py-3 rounded-lg border border-stone-300 dark:border-stone-600 focus:border-amber-500 focus:outline-none bg-white dark:bg-stone-700" />
              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 rounded-lg transition-colors">
                {mode === "login" ? "Iniciar Sesi\u00f3n" : "Crear Cuenta"}
              </button>
            </form>

            <p className="text-center mt-4 text-sm text-stone-500">
              {mode === "login" ? "\u00bfNo tienes cuenta? " : "\u00bfYa tienes cuenta? "}
              <button onClick={() => setMode(mode === "login" ? "register" : "login")} className="text-amber-600 hover:underline font-medium">
                {mode === "login" ? "Reg\u00edstrate" : "Inicia sesi\u00f3n"}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useCallback, useState } from "react";

export interface LightboxImage {
  id: string;
  title: string;
  gradient: string;
}

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: LightboxImage[];
  initialIndex?: number;
}

export default function Lightbox({ isOpen, onClose, images, initialIndex = 0 }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  const current = images[currentIndex];

  const goNext = useCallback(() => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === " ") { e.preventDefault(); setZoomed((z) => !z); }
    },
    [onClose, goNext, goPrev]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !current) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-20"
        aria-label="Cerrar"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Counter */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-sm font-medium z-20">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Prev arrow */}
      {images.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); goPrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all backdrop-blur-sm z-20"
          aria-label="Anterior"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Next arrow */}
      {images.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); goNext(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all backdrop-blur-sm z-20"
          aria-label="Siguiente"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Image container */}
      <div
        className="relative w-full max-w-4xl mx-4 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`w-full aspect-[4/3] rounded-2xl flex flex-col items-center justify-center relative overflow-hidden shadow-2xl cursor-pointer transition-transform duration-300 ${zoomed ? "scale-150" : "scale-100"}`}
          style={{ background: current.gradient }}
          onClick={() => setZoomed((z) => !z)}
        >
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" viewBox="0 0 400 300">
              <circle cx="80" cy="60" r="40" fill="white" opacity="0.3" />
              <circle cx="320" cy="80" r="25" fill="white" opacity="0.2" />
              <path d="M0 200 Q100 150 200 200 Q300 250 400 200 V300 H0 Z" fill="white" opacity="0.15" />
              <path d="M0 230 Q150 180 250 230 Q350 280 400 230 V300 H0 Z" fill="white" opacity="0.1" />
            </svg>
          </div>
          <svg className="w-24 h-24 text-white/30 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-white/60 text-xl font-medium relative z-10 mt-4">{current.title}</span>
          <span className="text-white/30 text-xs relative z-10 mt-2">
            {zoomed ? "Toca para reducir" : "Toca para ampliar"}
          </span>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex justify-center gap-2 mt-4">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => { setZoomed(false); setCurrentIndex(i); }}
                className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                  i === currentIndex ? "border-amber-400 scale-110" : "border-white/20 opacity-60 hover:opacity-100"
                }`}
                style={{ background: img.gradient }}
                aria-label={`Ver ${img.title}`}
              />
            ))}
          </div>
        )}

        {/* Bottom bar */}
        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={onClose}
            className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-lg transition-colors backdrop-blur-sm"
          >
            Cerrar
          </button>
        </div>

        {/* Keyboard hint */}
        <div className="text-center mt-3 text-white/30 text-xs">
          ← → navegar · Espacio ampliar · Esc cerrar
        </div>
      </div>
    </div>
  );
}

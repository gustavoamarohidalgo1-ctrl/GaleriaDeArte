"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface RestorationSliderProps {
  beforeGradient: string;
  afterGradient: string;
}

export default function RestorationSlider({ beforeGradient, afterGradient }: RestorationSliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percent);
  }, []);

  const handleMouseDown = useCallback(() => setIsDragging(true), []);
  const handleMouseUp = useCallback(() => setIsDragging(false), []);
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging) updatePosition(e.clientX);
    },
    [isDragging, updatePosition]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      updatePosition(e.touches[0].clientX);
    },
    [updatePosition]
  );

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div className="bg-white dark:bg-stone-800 rounded-xl p-4 shadow">
      <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
        <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Restauración
      </h4>

      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-lg overflow-hidden cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onTouchMove={handleTouchMove}
      >
        {/* Before (original) */}
        <div className="absolute inset-0" style={{ background: beforeGradient }}>
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" viewBox="0 0 400 300">
              <circle cx="80" cy="60" r="40" fill="white" opacity="0.3" />
              <path d="M0 200 Q100 150 200 200 Q300 250 400 200 V300 H0 Z" fill="white" opacity="0.15" />
            </svg>
          </div>
          {/* Aged effect */}
          <div className="absolute inset-0 bg-amber-900/20 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-amber-900/30" />
        </div>

        {/* After (restored) */}
        <div
          className="absolute inset-0"
          style={{
            background: afterGradient,
            clipPath: `inset(0 0 0 ${position}%)`,
          }}
        >
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" viewBox="0 0 400 300">
              <circle cx="80" cy="60" r="40" fill="white" opacity="0.3" />
              <circle cx="320" cy="80" r="25" fill="white" opacity="0.2" />
              <path d="M0 200 Q100 150 200 200 Q300 250 400 200 V300 H0 Z" fill="white" opacity="0.15" />
            </svg>
          </div>
        </div>

        {/* Divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
          Antes
        </div>
        <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
          Después
        </div>
      </div>

      <p className="text-center text-xs text-stone-400 mt-2">Arrastra para comparar restauración</p>
    </div>
  );
}

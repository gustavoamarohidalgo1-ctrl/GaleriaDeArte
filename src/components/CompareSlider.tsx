"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Painting } from "@/lib/types";

interface CompareSliderProps {
  left: Painting;
  right: Painting;
}

export default function CompareSlider({ left, right }: CompareSliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setPosition(percent);
    },
    []
  );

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
    <div className="mb-12">
      <h3 className="text-xl font-bold text-center mb-4">Comparación Visual</h3>
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] max-w-3xl mx-auto rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-lg"
        onMouseDown={handleMouseDown}
        onTouchMove={handleTouchMove}
      >
        {/* Left image (full width underneath) */}
        <div className="absolute inset-0" style={{ background: left.gradient }}>
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" viewBox="0 0 400 300">
              <circle cx="80" cy="60" r="40" fill="white" opacity="0.3" />
              <circle cx="320" cy="80" r="25" fill="white" opacity="0.2" />
            </svg>
          </div>
          <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-lg text-sm backdrop-blur-sm">
            {left.title}
          </div>
        </div>

        {/* Right image (clipped) */}
        <div
          className="absolute inset-0"
          style={{
            background: right.gradient,
            clipPath: `inset(0 0 0 ${position}%)`,
          }}
        >
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" viewBox="0 0 400 300">
              <circle cx="320" cy="80" r="25" fill="white" opacity="0.2" />
              <path d="M0 200 Q100 150 200 200 Q300 250 400 200 V300 H0 Z" fill="white" opacity="0.15" />
            </svg>
          </div>
          <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-lg text-sm backdrop-blur-sm">
            {right.title}
          </div>
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
          style={{ left: `${position}%` }}
        >
          {/* Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-lg text-xs backdrop-blur-sm">
          ← {left.title}
        </div>
        <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-lg text-xs backdrop-blur-sm">
          {right.title} →
        </div>
      </div>
      <p className="text-center text-sm text-stone-400 mt-3">Arrastra el slider para comparar</p>
    </div>
  );
}

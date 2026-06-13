"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface Painting360ViewProps {
  title: string;
  gradient: string;
}

export default function Painting360View({ title, gradient }: Painting360ViewProps) {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastX = useRef(0);
  const autoRotateRef = useRef<NodeJS.Timeout | null>(null);

  const handleStart = useCallback((clientX: number) => {
    setIsDragging(true);
    lastX.current = clientX;
    setIsAutoRotating(false);
    if (autoRotateRef.current) {
      clearInterval(autoRotateRef.current);
      autoRotateRef.current = null;
    }
  }, []);

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging) return;
    const delta = clientX - lastX.current;
    setRotation((prev) => (prev + delta * 0.5) % 360);
    lastX.current = clientX;
  }, [isDragging]);

  const handleEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", (e) => handleMove(e.clientX));
      document.addEventListener("mouseup", handleEnd);
      document.addEventListener("touchmove", (e) => handleMove(e.touches[0].clientX));
      document.addEventListener("touchend", handleEnd);
    }
    return () => {
      document.removeEventListener("mousemove", (e) => handleMove(e.clientX));
      document.removeEventListener("mouseup", handleEnd);
      document.removeEventListener("touchmove", (e) => handleMove(e.touches[0].clientX));
      document.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging, handleMove, handleEnd]);

  const toggleAutoRotate = () => {
    if (isAutoRotating) {
      setIsAutoRotating(false);
      if (autoRotateRef.current) {
        clearInterval(autoRotateRef.current);
        autoRotateRef.current = null;
      }
    } else {
      setIsAutoRotating(true);
      autoRotateRef.current = setInterval(() => {
        setRotation((prev) => (prev + 1) % 360);
      }, 30);
    }
  };

  useEffect(() => {
    return () => {
      if (autoRotateRef.current) {
        clearInterval(autoRotateRef.current);
      }
    };
  }, []);

  const depth = Math.abs(Math.sin((rotation * Math.PI) / 180)) * 20;
  const skew = Math.sin((rotation * Math.PI) / 180) * 5;

  return (
    <div className="bg-white dark:bg-stone-800 rounded-xl p-4 shadow">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-bold flex items-center gap-2">
          <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Vista 360°
        </h4>
        <button
          onClick={toggleAutoRotate}
          className={`text-xs px-3 py-1 rounded-full transition-all ${
            isAutoRotating
              ? "bg-amber-500 text-stone-900 font-bold"
              : "bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-400"
          }`}
        >
          {isAutoRotating ? "Detener" : "Auto-rotar"}
        </button>
      </div>

      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-lg overflow-hidden cursor-grab active:cursor-grabbing"
        style={{ background: gradient }}
        onMouseDown={(e) => handleStart(e.clientX)}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
      >
        {/* 3D effect layers */}
        <div
          className="absolute inset-0 transition-transform"
          style={{
            transform: `perspective(800px) rotateY(${rotation}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" viewBox="0 0 400 300">
              <circle cx="80" cy="60" r="40" fill="white" opacity="0.3" />
              <circle cx="320" cy="80" r="25" fill="white" opacity="0.2" />
              <path d="M0 200 Q100 150 200 200 Q300 250 400 200 V300 H0 Z" fill="white" opacity="0.15" />
            </svg>
          </div>
          <svg className="absolute inset-0 w-full h-full text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>

        {/* Rotation indicator */}
        <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
          {Math.round(rotation)}°
        </div>

        {/* Drag hint */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm flex items-center gap-1">
          <svg className="w-3 h-3 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
          </svg>
          Arrastra para girar
        </div>
      </div>

      {/* Rotation dial */}
      <div className="mt-3 flex items-center gap-2">
        <span className="text-xs text-stone-400">0°</span>
        <div className="flex-1 h-2 bg-stone-200 dark:bg-stone-700 rounded-full relative">
          <div
            className="absolute top-0 left-0 h-full bg-amber-500 rounded-full transition-all"
            style={{ width: `${((rotation % 360 + 360) % 360) / 360 * 100}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-amber-500 rounded-full shadow transition-all"
            style={{ left: `calc(${((rotation % 360 + 360) % 360) / 360 * 100}% - 8px)` }}
          />
        </div>
        <span className="text-xs text-stone-400">360°</span>
      </div>
    </div>
  );
}

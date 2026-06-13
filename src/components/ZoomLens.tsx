"use client";

import { useState, useRef, useCallback } from "react";

interface ZoomLensProps {
  title: string;
  gradient: string;
}

export default function ZoomLens({ title, gradient }: ZoomLensProps) {
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden cursor-crosshair group"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsZooming(true)}
      onMouseLeave={() => setIsZooming(false)}
    >
      {/* Base image */}
      <div
        className="w-full h-full flex flex-col items-center justify-center relative"
        style={{ background: gradient }}
      >
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" viewBox="0 0 400 300">
            <circle cx="80" cy="60" r="40" fill="white" opacity="0.3" />
            <circle cx="320" cy="80" r="25" fill="white" opacity="0.2" />
            <path d="M0 200 Q100 150 200 200 Q300 250 400 200 V300 H0 Z" fill="white" opacity="0.15" />
            <path d="M0 230 Q150 180 250 230 Q350 280 400 230 V300 H0 Z" fill="white" opacity="0.1" />
          </svg>
        </div>
        <svg className="w-20 h-20 text-white/30 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="text-white/60 text-lg font-medium relative z-10 mt-3">{title}</span>
      </div>

      {/* Zoom lens circle */}
      {isZooming && (
        <div
          className="absolute w-32 h-32 rounded-full border-4 border-white shadow-2xl pointer-events-none z-20 overflow-hidden"
          style={{
            left: `calc(${zoomPosition.x}% - 64px)`,
            top: `calc(${zoomPosition.y}% - 64px)`,
          }}
        >
          <div
            className="w-[300%] h-[300%] absolute flex flex-col items-center justify-center"
            style={{
              background: gradient,
              transform: `translate(-${zoomPosition.x * 2}%, -${zoomPosition.y * 2}%)`,
            }}
          >
            <div className="absolute inset-0 opacity-15">
              <svg width="100%" height="100%" viewBox="0 0 400 300">
                <circle cx="80" cy="60" r="40" fill="white" opacity="0.3" />
                <circle cx="320" cy="80" r="25" fill="white" opacity="0.2" />
                <path d="M0 200 Q100 150 200 200 Q300 250 400 200 V300 H0 Z" fill="white" opacity="0.15" />
              </svg>
            </div>
            <svg className="w-32 h-32 text-white/30 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          {/* Lens border glow */}
          <div className="absolute inset-0 rounded-full border-2 border-white/50" />
        </div>
      )}

      {/* Hover hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 text-white px-3 py-1.5 rounded-lg text-xs backdrop-blur-sm z-10">
        <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
        </svg>
        Hover para ampliar
      </div>
    </div>
  );
}

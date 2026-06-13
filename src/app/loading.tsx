"use client";

export default function Loading() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-amber-200 border-t-amber-500 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-stone-400">Cargando...</p>
      </div>
    </div>
  );
}

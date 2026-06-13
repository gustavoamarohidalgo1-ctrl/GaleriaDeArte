"use client";

interface SizeGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

const sizes = [
  { name: "Peque\u00f1o", dimensions: "40 x 30 cm", best: "Escritorios, rincones" },
  { name: "Mediano", dimensions: "60 x 45 cm", best: "Salas, dormitorios" },
  { name: "Original", dimensions: "Dimensiones originales", best: "Espacios vers\u00e1tiles" },
  { name: "Grande", dimensions: "90 x 60 cm", best: "Salas grandes, oficinas" },
];

export default function SizeGuide({ isOpen, onClose }: SizeGuideProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-8 animate-scale-in relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-xl font-bold mb-2">Gu\u00eda de Tama\u00f1os</h2>
        <p className="text-stone-500 dark:text-stone-400 text-sm mb-6">
          Encuentra el tama\u00f1o perfecto para tu espacio.
        </p>

        <div className="space-y-3">
          {sizes.map((size) => (
            <div key={size.name} className="flex items-center gap-4 p-3 bg-stone-50 dark:bg-stone-700 rounded-lg">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-semibold">{size.name}</p>
                <p className="text-sm text-stone-500 dark:text-stone-400">{size.dimensions}</p>
              </div>
              <p className="text-xs text-stone-400">{size.best}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
          <p className="text-sm text-stone-600 dark:text-stone-300">
            <strong>Tip:</strong> Mide el espacio donde colocar\u00e1s la pintura antes de comprar. Deja al menos 10 cm de margen a cada lado para un mejor resultado visual.
          </p>
        </div>
      </div>
    </div>
  );
}

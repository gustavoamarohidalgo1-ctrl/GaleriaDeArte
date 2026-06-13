import Link from "next/link";
import { paintings } from "@/lib/data";

export default function NotFound() {
  const randomPaintings = paintings.slice(0, 3);

  return (
    <div className="py-24 px-4 text-center">
      <div className="max-w-2xl mx-auto animate-fade-in">
        <h1 className="text-8xl font-bold text-stone-200 dark:text-stone-700 mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-4">Página no encontrada</h2>
        <p className="text-stone-500 dark:text-stone-400 mb-12">
          Lo sentimos, la página que buscas no existe o fue movida a otra ubicación.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/" className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors">
            Volver al Inicio
          </Link>
          <Link href="/catalogo" className="border-2 border-stone-300 dark:border-stone-600 hover:border-amber-500 text-stone-600 dark:text-stone-300 font-bold py-3 px-8 rounded-lg transition-colors">
            Ver Catálogo
          </Link>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Mientras tanto, explora estas obras:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {randomPaintings.map((painting) => (
              <Link
                key={painting.id}
                href={`/pintura/${painting.id}`}
                className="group bg-white dark:bg-stone-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="h-32" style={{ background: painting.gradient }} />
                <div className="p-3">
                  <p className="font-semibold text-sm group-hover:text-amber-600 transition-colors">{painting.title}</p>
                  <p className="text-xs text-stone-500">{painting.artist}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

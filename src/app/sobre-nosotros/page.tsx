import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nosotros",
  description:
    "Conoce m\u00e1s sobre Galer\u00eda Arte. Arte mexicano original para hogares y espacios \u00fanicos.",
};

export default function SobreNosotrosPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Sobre <span className="text-amber-600">Nosotros</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-12 max-w-xl mx-auto">
          Conoce nuestra historia y pasi\u00f3n por el arte mexicano.
        </p>

        {/* Story */}
        <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-md p-8 md:p-12 mb-12 transition-colors">
          <h2 className="text-2xl font-bold mb-6">Nuestra Historia</h2>
          <div className="prose prose-stone max-w-none space-y-4 text-stone-600 dark:text-stone-300 leading-relaxed">
            <p>
              Galer\u00eda Arte naci\u00f3 en 2020 con un sue\u00f1o: conectar a los
              artistas mexicanos con personas que valoran el arte original. Lo
              que comenz\u00f3 como un pequeño taller en Coyoac\u00e1n, se ha
              convertido en una plataforma que representa a 5 artistas
              de todo el pa\u00eds.
            </p>
            <p>
              Creemos que el arte tiene el poder de transformar espacios y
              emociones. Cada pintura en nuestra colecci\u00f3n es cuidadosamente
              seleccionada por su calidad, originalidad y capacidad de contar
              historias \u00fanicas.
            </p>
            <p>
              Nuestro compromiso es con los artistas y con nuestros clientes.
              Trabajamos directamente con cada artista, asegur\u00e1ndonos de que
              reciban una justa compensaci\u00f3n por su talento y dedicaci\u00f3n.
            </p>
          </div>
        </div>

        {/* Mission */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-6 text-center transition-colors">
            <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-7 h-7 text-amber-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Visi\u00f3n</h3>
            <p className="text-stone-500 dark:text-stone-400 text-sm">
              Ser la galer\u00eda en l\u00ednea l\u00edder en arte original mexicano,
              reconocida por la calidad y autenticidad de nuestras obras.
            </p>
          </div>
          <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-6 text-center transition-colors">
            <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-7 h-7 text-amber-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Misi\u00f3n</h3>
            <p className="text-stone-500 dark:text-stone-400 text-sm">
              Democratizar el acceso al arte original, conectando artistas con
              coleccionistas y amantes del arte.
            </p>
          </div>
          <div className="bg-white dark:bg-stone-800 rounded-xl shadow-md p-6 text-center transition-colors">
            <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-7 h-7 text-amber-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Valores</h3>
            <p className="text-stone-500 dark:text-stone-400 text-sm">
              Autenticidad, calidad y pasi\u00f3n por el arte. Cada obra cuenta una
              historia que merece ser escuchada.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/catalogo"
            className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Explorar Nuestras Obras
          </Link>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { paintings, artists } from "@/lib/data";

export const metadata = {
  title: "Nuestros Artistas",
  description: "Conoce a los talentosos artistas detr\u00e1s de las obras de Galer\u00eda Arte.",
};

export default function ArtistasPage() {
  const artistsData = artists.map((artist) => ({
    ...artist,
    works: paintings.filter((p) => p.artist === artist.name),
  }));
  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Nuestros <span className="text-amber-600">Artistas</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 text-center mb-16 max-w-xl mx-auto">
          Conoce a los creadores detr\u00e1s de cada obra. Artistas mexicanos con pasi\u00f3n y talento.
        </p>

        <div className="space-y-16">
          {artistsData.map((artist, i) => (
            <div
              key={artist.name}
              className={`flex flex-col ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-8 items-center`}
            >
              {/* Artist Image */}
              <div className="w-full md:w-1/3">
                <div
                  className="aspect-square rounded-2xl flex flex-col items-center justify-center relative overflow-hidden"
                  style={{ background: artist.gradient }}
                >
                  <div className="absolute inset-0 opacity-10">
                    <svg width="100%" height="100%" viewBox="0 0 200 200">
                      <circle cx="100" cy="80" r="40" fill="white" opacity="0.3" />
                      <circle cx="100" cy="180" r="60" fill="white" opacity="0.15" />
                    </svg>
                  </div>
                  <svg className="w-20 h-20 text-white/40 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-white/60 text-lg font-medium relative z-10 mt-3">{artist.name}</span>
                </div>
              </div>

              {/* Artist Info */}
              <div className="w-full md:w-2/3">
                <span className="text-sm bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full">
                  {artist.specialty}
                </span>
                <h2 className="text-3xl font-bold mt-3 mb-4">{artist.name}</h2>
                <p className="text-stone-600 dark:text-stone-300 leading-relaxed mb-6">{artist.bio}</p>

                {/* Works */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Obras destacadas</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {artist.works.map((work) => (
                      <Link
                        key={work.id}
                        href={`/pintura/${work.id}`}
                        className="group"
                      >
                        <div
                          className="h-24 rounded-lg flex items-center justify-center group-hover:ring-2 ring-amber-500 transition-all"
                          style={{ background: work.gradient }}
                        >
                          <span className="text-white/50 text-xs font-medium text-center px-2 group-hover:text-white/80 transition-colors">
                            {work.title}
                          </span>
                        </div>
                        <p className="text-xs mt-1 text-stone-500 dark:text-stone-400 truncate">{work.title}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 bg-stone-50 dark:bg-stone-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-2">\u00bfEres artista?</h2>
          <p className="text-stone-500 dark:text-stone-400 mb-6">
            \u00a1Nos encantar\u00eda conocer tu trabajo! Cont\u00e1ctanos para unirte a nuestra galer\u00eda.
          </p>
          <Link
            href="/contacto"
            className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Enviar Portafolio
          </Link>
        </div>
      </div>
    </div>
  );
}

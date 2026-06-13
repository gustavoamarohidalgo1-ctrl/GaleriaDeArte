"use client";

import { Painting } from "@/lib/types";
import PaintingImage from "@/components/PaintingImage";

interface CertificateProps {
  painting: Painting;
}

export default function Certificate({ painting }: CertificateProps) {
  const printCertificate = () => {
    window.print();
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Print button */}
        <div className="flex justify-end mb-6 print:hidden">
          <button
            onClick={printCertificate}
            className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Imprimir Certificado
          </button>
        </div>

        {/* Certificate */}
        <div className="bg-white border-8 border-double border-amber-700 rounded-lg p-12 shadow-2xl print:shadow-none print:border-4">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              <h1 className="text-3xl font-bold text-amber-800 tracking-wide">GALERÍA ARTE</h1>
              <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <p className="text-amber-600 text-sm tracking-widest uppercase">Certificado de Autenticidad</p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-amber-300" />
            <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5zm4.707 3.707a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L8.414 9H10a3 3 0 013 3v1a1 1 0 102 0v-1a5 5 0 00-5-5H8.414l1.293-1.293z" clipRule="evenodd" />
            </svg>
            <div className="flex-1 h-px bg-amber-300" />
          </div>

          {/* Painting info */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4 border border-stone-200" style={{ background: painting.gradient }}>
                <div className="w-full h-full flex items-center justify-center">
                  <svg className="w-16 h-16 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-sm text-stone-500 mb-1">Obra de Arte Original</p>
              <h2 className="text-2xl font-bold text-stone-900 mb-2">{painting.title}</h2>
              <p className="text-lg text-stone-600 mb-4">por {painting.artist}</p>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">Medio:</span>
                  <span className="font-medium text-stone-900">{painting.medium}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Dimensiones:</span>
                  <span className="font-medium text-stone-900">{painting.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Año:</span>
                  <span className="font-medium text-stone-900">{painting.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Categoría:</span>
                  <span className="font-medium text-stone-900">{painting.category}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Statement */}
          <div className="bg-stone-50 rounded-lg p-6 mb-8 border border-stone-200">
            <p className="text-stone-700 leading-relaxed text-center italic">
              &quot;La obra <strong>{painting.title}</strong> es una pieza original creada por <strong>{painting.artist}</strong> en el año <strong>{painting.year}</strong>.
              Esta obra es auténtica y ha sido verificada por Galería Arte. El certificado garantiza la autenticidad
              y el valor artístico de esta pieza.&quot;
            </p>
          </div>

          {/* Signature */}
          <div className="grid grid-cols-2 gap-12 mt-12">
            <div className="text-center">
              <div className="h-12 border-b border-stone-400 mb-2" />
              <p className="text-sm font-medium text-stone-700">{painting.artist}</p>
              <p className="text-xs text-stone-500">Artista</p>
            </div>
            <div className="text-center">
              <div className="h-12 border-b border-stone-400 mb-2" />
              <p className="text-sm font-medium text-stone-700">Galería Arte</p>
              <p className="text-xs text-stone-500">Representante Autorizado</p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-6 border-t border-stone-200 text-center">
            <p className="text-xs text-stone-400">
              Certificado emitido por Galería Arte · GaleríadePinturas.com · {new Date().toLocaleDateString("es-MX")}
            </p>
            <p className="text-xs text-stone-400 mt-1">
              No. de serie: GA-{painting.year}-{painting.id.toUpperCase().slice(0, 8)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

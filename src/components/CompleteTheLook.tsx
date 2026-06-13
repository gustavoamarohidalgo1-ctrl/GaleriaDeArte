"use client";

const accessories = [
  {
    id: "marco-madera",
    name: "Marco de Madera Premium",
    description: "Marco artesanal de madera de pino, acabado natural",
    price: 450,
    icon: "🪵",
    color: "bg-amber-100 dark:bg-amber-900/30",
  },
  {
    id: "iluminacion",
    name: "Kit de Iluminación LED",
    description: "Luces LED regulables para resaltar tu obra",
    price: 320,
    icon: "💡",
    color: "bg-yellow-100 dark:bg-yellow-900/30",
  },
  {
    id: "clavos",
    name: "Kit de Colgado Profesional",
    description: "Clavos, tornillos y nivel para instalación segura",
    price: 85,
    icon: "🔨",
    color: "bg-stone-100 dark:bg-stone-700",
  },
  {
    id: "limpieza",
    name: "Kit de Limpieza para Arte",
    description: "Paños microfibra y solución limpiadora especial",
    price: 120,
    icon: "🧹",
    color: "bg-blue-100 dark:bg-blue-900/30",
  },
];

export default function CompleteTheLook() {
  return (
    <div className="bg-stone-50 dark:bg-stone-800/50 rounded-xl p-5 mt-6">
      <h4 className="font-bold mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
        </svg>
        Completa tu compra
      </h4>
      <div className="grid grid-cols-2 gap-3">
        {accessories.map((item) => (
          <button
            key={item.id}
            className={`${item.color} rounded-lg p-3 text-left hover:ring-2 hover:ring-amber-500 transition-all group`}
          >
            <div className="flex items-start gap-2">
              <span className="text-xl">{item.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate group-hover:text-amber-600 transition-colors">{item.name}</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5 line-clamp-1">{item.description}</p>
                <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mt-1">${item.price.toLocaleString("es-MX")}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

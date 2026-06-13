"use client";

import { useState } from "react";
import Link from "next/link";
import { paintings, categories } from "@/lib/data";

type Tab = "inventory" | "orders" | "stats";

const mockOrders = [
  { id: "ORD-001", customer: "María García", date: "2026-06-10", total: 12500, status: "entregado" },
  { id: "ORD-002", customer: "Carlos Ruiz", date: "2026-06-11", total: 8900, status: "enviado" },
  { id: "ORD-003", customer: "Ana López", date: "2026-06-12", total: 15000, status: "pendiente" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("stats");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPaintings = paintings.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalValue = paintings.reduce((sum, p) => sum + p.price, 0);
  const discountedPaintings = paintings.filter((p) => p.originalPrice);
  const avgPrice = totalValue / paintings.length;

  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold">
              <span className="text-amber-600">Panel</span> de Administración
            </h1>
            <p className="text-stone-500 dark:text-stone-400 mt-1">Gestiona tu inventario y pedidos</p>
          </div>
          <Link href="/" className="text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 text-sm">
            ← Volver al sitio
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-stone-200 dark:border-stone-700 mb-8">
          {[
            { id: "stats" as Tab, label: "Estadísticas", icon: "📊" },
            { id: "inventory" as Tab, label: "Inventario", icon: "🎨" },
            { id: "orders" as Tab, label: "Pedidos", icon: "📦" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-6 font-medium text-sm border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-amber-500 text-amber-600 dark:text-amber-400"
                  : "border-transparent text-stone-500 hover:text-stone-700 dark:hover:text-stone-300"
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Stats tab */}
        {activeTab === "stats" && (
          <div className="animate-fade-in">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white dark:bg-stone-800 rounded-xl p-6 shadow">
                <p className="text-xs text-stone-500 uppercase tracking-wide">Total obras</p>
                <p className="text-3xl font-bold text-amber-700 dark:text-amber-400 mt-2">{paintings.length}</p>
              </div>
              <div className="bg-white dark:bg-stone-800 rounded-xl p-6 shadow">
                <p className="text-xs text-stone-500 uppercase tracking-wide">Valor inventario</p>
                <p className="text-3xl font-bold text-green-600 mt-2">${totalValue.toLocaleString("es-MX", { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-white dark:bg-stone-800 rounded-xl p-6 shadow">
                <p className="text-xs text-stone-500 uppercase tracking-wide">Precio promedio</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">${avgPrice.toLocaleString("es-MX", { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="bg-white dark:bg-stone-800 rounded-xl p-6 shadow">
                <p className="text-xs text-stone-500 uppercase tracking-wide">En oferta</p>
                <p className="text-3xl font-bold text-red-500 mt-2">{discountedPaintings.length}</p>
              </div>
            </div>

            {/* Categories breakdown */}
            <div className="bg-white dark:bg-stone-800 rounded-xl p-6 shadow mb-8">
              <h3 className="font-bold mb-4">Obras por categoría</h3>
              <div className="space-y-3">
                {categories.filter(c => c !== "Todos").map((cat) => {
                  const count = paintings.filter((p) => p.category === cat).length;
                  const percent = (count / paintings.length) * 100;
                  return (
                    <div key={cat}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{cat}</span>
                        <span className="text-stone-500">{count} obras ({percent.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-stone-200 dark:bg-stone-700 rounded-full h-2">
                        <div
                          className="bg-amber-500 h-2 rounded-full transition-all"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent orders */}
            <div className="bg-white dark:bg-stone-800 rounded-xl p-6 shadow">
              <h3 className="font-bold mb-4">Pedidos recientes</h3>
              <div className="space-y-3">
                {mockOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-stone-50 dark:bg-stone-700/50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{order.id}</p>
                      <p className="text-xs text-stone-500">{order.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">${order.total.toLocaleString("es-MX")}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        order.status === "entregado" ? "bg-green-100 text-green-700" :
                        order.status === "enviado" ? "bg-blue-100 text-blue-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Inventory tab */}
        {activeTab === "inventory" && (
          <div className="animate-fade-in">
            <div className="mb-6">
              <input
                type="text"
                placeholder="Buscar por título o artista..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="bg-white dark:bg-stone-800 rounded-xl shadow overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-700">
                    <th className="text-left p-4 text-sm text-stone-500 font-medium">Obra</th>
                    <th className="text-left p-4 text-sm text-stone-500 font-medium">Artista</th>
                    <th className="text-left p-4 text-sm text-stone-500 font-medium">Categoría</th>
                    <th className="text-right p-4 text-sm text-stone-500 font-medium">Precio</th>
                    <th className="text-center p-4 text-sm text-stone-500 font-medium">Estado</th>
                    <th className="text-center p-4 text-sm text-stone-500 font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPaintings.map((painting) => (
                    <tr key={painting.id} className="border-b border-stone-100 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg flex-shrink-0" style={{ background: painting.gradient }} />
                          <div>
                            <p className="font-medium text-sm">{painting.title}</p>
                            <p className="text-xs text-stone-400">{painting.year}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-sm">{painting.artist}</td>
                      <td className="p-4">
                        <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded-full text-xs">
                          {painting.category}
                        </span>
                      </td>
                      <td className="p-4 text-right font-bold text-sm">${painting.price.toLocaleString("es-MX")}</td>
                      <td className="p-4 text-center">
                        {painting.inStock === false ? (
                          <span className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-2 py-0.5 rounded-full text-xs">
                            Agotada
                          </span>
                        ) : (
                          <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full text-xs">
                            Disponible
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <Link href={`/pintura/${painting.id}`} className="text-amber-600 hover:text-amber-700 text-sm font-medium">
                          Ver
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders tab */}
        {activeTab === "orders" && (
          <div className="animate-fade-in">
            <div className="bg-white dark:bg-stone-800 rounded-xl shadow overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-700">
                    <th className="text-left p-4 text-sm text-stone-500 font-medium">Pedido</th>
                    <th className="text-left p-4 text-sm text-stone-500 font-medium">Cliente</th>
                    <th className="text-left p-4 text-sm text-stone-500 font-medium">Fecha</th>
                    <th className="text-right p-4 text-sm text-stone-500 font-medium">Total</th>
                    <th className="text-center p-4 text-sm text-stone-500 font-medium">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {mockOrders.map((order) => (
                    <tr key={order.id} className="border-b border-stone-100 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700/50 transition-colors">
                      <td className="p-4 font-medium text-sm">{order.id}</td>
                      <td className="p-4 text-sm">{order.customer}</td>
                      <td className="p-4 text-sm text-stone-500">{order.date}</td>
                      <td className="p-4 text-right font-bold text-sm">${order.total.toLocaleString("es-MX")}</td>
                      <td className="p-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === "entregado" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                          order.status === "enviado" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                          "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

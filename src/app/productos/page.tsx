"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/lib/mock-data";
import { ProductCard } from "@/components/products/product-card";
import type { Metadata } from "next";

type SortOption = "name-asc" | "price-asc" | "price-desc" | "newest";

export default function ProductosPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("name-asc");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = PRODUCTS.filter((p) => p.isActive);

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (categoryFilter) {
      result = result.filter((p) => p.categoryId === categoryFilter);
    }

    switch (sortBy) {
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.reverse();
        break;
    }

    return result;
  }, [search, categoryFilter, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-brand-black">
          Nuestros Productos
        </h1>
        <p className="text-cement-500 mt-1">
          {filtered.length} producto{filtered.length !== 1 && "s"} disponible{filtered.length !== 1 && "s"}
        </p>
      </div>

      {/* Search + controls */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cement-400" />
          <input
            type="text"
            placeholder="Buscar cemento, fierro, herramientas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-cement-200 rounded-lg bg-cement-50 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red text-sm"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-cement-400 hover:text-brand-black"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="border border-cement-200 rounded-lg px-3 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-red/20"
          >
            <option value="name-asc">Nombre A-Z</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
            <option value="newest">Más nuevos</option>
          </select>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 border rounded-lg text-sm font-medium transition-colors ${
              showFilters || categoryFilter
                ? "border-brand-red bg-brand-red/5 text-brand-red"
                : "border-cement-200 text-cement-500 hover:text-brand-black"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filtrar</span>
          </button>
        </div>
      </div>

      {/* Category filter pills */}
      {showFilters && (
        <div className="flex flex-wrap gap-2 mb-6 p-4 bg-cement-50 rounded-lg border border-cement-200">
          <button
            onClick={() => setCategoryFilter(null)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              !categoryFilter
                ? "bg-brand-red text-white"
                : "bg-white border border-cement-200 text-cement-500 hover:text-brand-black"
            }`}
          >
            Todos
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id === categoryFilter ? null : cat.id)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                categoryFilter === cat.id
                  ? "bg-brand-red text-white"
                  : "bg-white border border-cement-200 text-cement-500 hover:text-brand-black"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {/* Products grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Search className="w-12 h-12 mx-auto text-cement-300 mb-3" />
          <h3 className="font-bold text-brand-black mb-1">No se encontraron productos</h3>
          <p className="text-cement-500 text-sm">
            Intenta con otro término de búsqueda o cambia los filtros
          </p>
        </div>
      )}
    </div>
  );
}

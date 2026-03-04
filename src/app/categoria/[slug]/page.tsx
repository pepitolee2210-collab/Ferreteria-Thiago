"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/lib/mock-data";
import { ProductCard } from "@/components/products/product-card";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-brand-black mb-4">Categoría no encontrada</h1>
        <Link href="/productos" className="text-brand-red hover:underline font-medium">
          Ver todos los productos
        </Link>
      </div>
    );
  }

  const products = PRODUCTS.filter((p) => p.categoryId === category.id && p.isActive);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-cement-500 mb-6">
        <Link href="/" className="hover:text-brand-black">Inicio</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/productos" className="hover:text-brand-black">Productos</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-brand-black font-medium">{category.name}</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-brand-black">
          {category.name}
        </h1>
        <p className="text-cement-500 mt-1">{category.description}</p>
        <p className="text-sm text-cement-400 mt-1">
          {products.length} producto{products.length !== 1 && "s"}
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-cement-500">
          <p>No hay productos en esta categoría aún.</p>
        </div>
      )}
    </div>
  );
}

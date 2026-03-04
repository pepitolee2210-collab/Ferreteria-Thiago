"use client";

import { PRODUCTS } from "@/lib/mock-data";
import { ProductCard } from "@/components/products/product-card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

export function BestSellers() {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);

  return (
    <section ref={ref} className="py-20 bg-cement-50 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-brand-red/[0.03] rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <div className={`flex items-end justify-between mb-10 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-[3px] bg-brand-red rounded-full" />
              <span className="text-sm font-bold text-brand-red uppercase tracking-wider">
                Top ventas
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-black">
              Los más vendidos
            </h2>
          </div>
          <Link
            href="/productos"
            className="hidden md:flex items-center gap-2 text-brand-black font-bold text-sm group"
          >
            Ver catálogo
            <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </Link>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
          {featured.map((product, index) => (
            <div
              key={product.id}
              className={inView ? 'animate-fade-up' : 'opacity-0'}
              style={{ animationDelay: `${(index + 1) * 60}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className={`text-center mt-10 md:hidden ${inView ? 'animate-fade-up delay-500' : 'opacity-0'}`}>
          <Link
            href="/productos"
            className="btn-primary inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-brand-red/20"
          >
            Ver todos los productos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

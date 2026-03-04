"use client";

import Link from "next/link";
import { Package, Wrench, Layers, Hammer, Paintbrush, Zap, ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/lib/mock-data";
import { useInView } from "@/hooks/use-in-view";

const ICON_MAP: Record<string, React.ElementType> = {
  Package,
  Wrench,
  Layers,
  Hammer,
  Paintbrush,
  Zap,
};

export function CategoriesGrid() {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section ref={ref} className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className={`mb-12 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-[3px] bg-brand-red rounded-full" />
            <span className="text-sm font-bold text-brand-red uppercase tracking-wider">
              Categorías
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-black">
            ¿Qué estás buscando?
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {CATEGORIES.map((cat, index) => {
            const Icon = ICON_MAP[cat.icon] ?? Package;
            return (
              <Link
                key={cat.id}
                href={`/categoria/${cat.slug}`}
                className={`card-hover group relative overflow-hidden rounded-2xl border border-cement-200 bg-cement-50 p-5 md:p-6 ${
                  inView ? 'animate-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${(index + 1) * 80}ms` }}
              >
                {/* Hover background fill */}
                <div className="absolute inset-0 bg-brand-black origin-bottom-left scale-0 group-hover:scale-100 transition-transform duration-500 ease-out rounded-2xl" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-brand-red group-hover:shadow-lg group-hover:shadow-brand-red/20 transition-all duration-300">
                      <Icon className="w-6 h-6 text-brand-red group-hover:text-white transition-colors duration-300" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-cement-300 group-hover:text-brand-red transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <h3 className="font-bold text-sm md:text-base text-brand-black group-hover:text-white transition-colors duration-300 mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-cement-500 group-hover:text-white/60 transition-colors duration-300">
                    {cat.productCount} productos
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/mock-data";
import { useInView } from "@/hooks/use-in-view";

export function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/[0.02] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <div className={`text-center mb-12 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-[3px] bg-brand-red rounded-full" />
            <span className="text-sm font-bold text-brand-red uppercase tracking-wider">
              Testimonios
            </span>
            <div className="w-10 h-[3px] bg-brand-red rounded-full" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-3">
            La confianza de Casma
          </h2>
          <p className="text-cement-500 max-w-md mx-auto">
            Cientos de clientes confían en nosotros para sus proyectos de construcción
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {TESTIMONIALS.map((t, index) => (
            <div
              key={t.id}
              className={`card-hover group relative bg-cement-50 rounded-2xl p-6 border border-cement-100 ${
                inView ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Quote icon */}
              <div className="absolute -top-3 right-6">
                <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center shadow-lg shadow-brand-red/20 group-hover:scale-110 transition-transform">
                  <Quote className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4 pt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < t.rating ? "text-yellow-400 fill-yellow-400" : "text-cement-300"
                    }`}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-cement-500 mb-5 leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-cement-200">
                <div className="w-10 h-10 bg-brand-black rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-bold text-sm text-brand-black">{t.name}</p>
                  <p className="text-xs text-cement-400">Cliente verificado</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Truck, Clock, Shield, Phone } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const FEATURES = [
  {
    icon: Truck,
    title: "Delivery gratis*",
    description: "Compras mayores a S/ 200",
    accent: "bg-brand-red",
  },
  {
    icon: Clock,
    title: "Entrega rápida",
    description: "Mismo día en Casma",
    accent: "bg-orange-500",
  },
  {
    icon: Shield,
    title: "Calidad garantizada",
    description: "Marcas certificadas",
    accent: "bg-emerald-500",
  },
  {
    icon: Phone,
    title: "Asesoría gratis",
    description: "Calculamos tus materiales",
    accent: "bg-blue-500",
  },
];

export function DeliveryBanner() {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="relative py-20 bg-brand-black overflow-hidden noise-bg">
      {/* Diagonal accent */}
      <div className="absolute -left-10 -top-10 w-40 h-40 bg-brand-red/10 rotate-45 rounded-2xl" />
      <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-brand-red/5 rotate-12 rounded-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className={`text-center mb-12 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            ¿Por qué <span className="text-gradient">elegirnos</span>?
          </h2>
          <p className="text-cement-400 max-w-md mx-auto">
            Más que una ferretería, somos tu socio en construcción
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.title}
              className={`card-hover group glass rounded-2xl p-5 md:p-6 text-center ${
                inView ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className={`w-14 h-14 ${feature.accent} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                style={{ boxShadow: `0 8px 20px -4px color-mix(in srgb, currentColor 30%, transparent)` }}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-white text-sm md:text-base mb-1">{feature.title}</h3>
              <p className="text-xs text-white/50">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

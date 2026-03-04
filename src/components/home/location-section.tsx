"use client";

import { MapPin, Clock, Phone, Navigation, ExternalLink } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { useInView } from "@/hooks/use-in-view";

const STORE_INFO = [
  {
    icon: MapPin,
    label: "Dirección",
    value: BUSINESS.address,
    accent: "bg-brand-red",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: BUSINESS.phone,
    accent: "bg-emerald-500",
  },
  {
    icon: Clock,
    label: "Horario",
    value: BUSINESS.schedule.weekdays,
    extra: BUSINESS.schedule.weekends,
    accent: "bg-orange-500",
  },
];

export function LocationSection() {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section ref={ref} className="relative py-20 bg-brand-black overflow-hidden noise-bg">
      {/* Decorative geometry */}
      <div className="absolute -right-20 -top-20 w-72 h-72 bg-brand-red/[0.06] rotate-45 rounded-3xl" />
      <div className="absolute -left-16 bottom-20 w-48 h-48 bg-brand-red/[0.04] rotate-12 rounded-2xl" />
      <div className="absolute left-1/3 top-0 w-px h-full bg-white/[0.03]" />
      <div className="absolute right-1/4 top-0 w-px h-full bg-white/[0.03]" />

      {/* Floating dots */}
      <div className="hidden md:block absolute top-16 right-[15%] w-2 h-2 bg-brand-red/40 rounded-full animate-float" />
      <div className="hidden md:block absolute bottom-24 left-[10%] w-3 h-3 border-2 border-brand-red/20 rotate-45" style={{ animationDelay: "1s" }} />

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Section header */}
        <div className={`text-center mb-12 ${inView ? "animate-fade-up" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/10 rounded-full px-4 py-1.5 mb-4">
            <Navigation className="w-3.5 h-3.5 text-brand-red" />
            <span className="text-xs font-bold text-white/70 tracking-wider uppercase">
              Ubicación
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Visítanos en <span className="text-gradient">Casma</span>
          </h2>
          <p className="text-cement-400 max-w-lg mx-auto">
            Estamos en el corazón de Casma, listos para atenderte con los
            mejores materiales de construcción
          </p>
        </div>

        {/* Main content: Map + Info */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          {/* Map container - takes 3 of 5 columns on desktop */}
          <div
            className={`lg:col-span-3 relative group ${inView ? "animate-fade-up delay-100" : "opacity-0"}`}
          >
            {/* Map glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-br from-brand-red/20 via-transparent to-brand-red/10 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
              {/* Red accent bar at top */}
              <div className="h-1 bg-gradient-to-r from-brand-red via-brand-red/80 to-transparent" />

              {/* Map iframe */}
              <div className="relative aspect-[4/3] md:aspect-[16/10]">
                <iframe
                  src="https://maps.google.com/maps?q=Ferreteria+Thiago+Av+Principal+123+Casma+Ancash+Peru&z=17&hl=es&output=embed"
                  className="absolute inset-0 w-full h-full"
                  style={{ border: 0, filter: "saturate(0.8) contrast(1.1)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Ferretería Thiago en Casma"
                />

                {/* Subtle overlay gradient for brand integration */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-brand-black/40 via-transparent to-transparent" />

                {/* Store marker label */}
                <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                  <div className="inline-flex items-center gap-2 glass rounded-xl px-4 py-2.5 pointer-events-auto">
                    <div className="relative">
                      <div className="w-3 h-3 bg-brand-red rounded-full" />
                      <div className="absolute inset-0 w-3 h-3 bg-brand-red rounded-full animate-ping opacity-75" />
                    </div>
                    <span className="text-sm font-bold text-white">
                      Ferretería Thiago
                    </span>
                    <span className="text-xs text-white/50 hidden sm:inline">
                      — Casma, Áncash
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom actions bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-t border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{BUSINESS.city}, {BUSINESS.region}</span>
                </div>
                <a
                  href={BUSINESS.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-white transition-colors group/link"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Info cards - 2 of 5 columns on desktop */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Store info cards */}
            {STORE_INFO.map((item, index) => (
              <div
                key={item.label}
                className={`card-hover glass rounded-2xl p-5 flex items-start gap-4 ${
                  inView ? "animate-fade-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                <div
                  className={`${item.accent} w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-lg`}
                  style={{
                    boxShadow: `0 8px 20px -4px color-mix(in srgb, currentColor 30%, transparent)`,
                  }}
                >
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-white/40 font-medium mb-0.5 uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-sm font-bold text-white leading-snug">
                    {item.value}
                  </p>
                  {item.extra && (
                    <p className="text-xs text-white/50 mt-0.5">{item.extra}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Delivery zone card */}
            <div
              className={`flex-1 relative glass rounded-2xl p-5 overflow-hidden ${
                inView ? "animate-fade-up delay-500" : "opacity-0"
              }`}
            >
              {/* Corner accent */}
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-brand-red/10 rotate-45 rounded-xl" />

              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-6 bg-brand-red rounded-full" />
                  <h3 className="text-sm font-bold text-white">
                    Zonas de Delivery
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Casma", "Yaután", "Buena Vista Alta", "Comandante Noel"].map(
                    (zone) => (
                      <span
                        key={zone}
                        className="px-3 py-1.5 text-xs font-medium bg-white/[0.06] text-white/70 rounded-lg border border-white/[0.08] hover:bg-brand-red/20 hover:text-white hover:border-brand-red/30 transition-all cursor-default"
                      >
                        {zone}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* CTA button */}
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hola, ¿cómo llego a su tienda?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-primary block bg-brand-red text-white text-center px-6 py-4 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-brand-red/20 transition-all ${
                inView ? "animate-fade-up delay-700" : "opacity-0"
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Navigation className="w-4 h-4" />
                ¿Cómo llegar? Escríbenos
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

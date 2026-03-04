"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Truck, Star, ChevronDown } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS.whatsapp,
    "Hola, quiero información sobre sus materiales de construcción."
  );

  return (
    <section className="relative bg-brand-black text-white overflow-hidden min-h-[92vh] md:min-h-[85vh] flex items-center noise-bg">
      {/* Geometric background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large red diagonal accent */}
        <div className="absolute -right-20 -top-20 w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-brand-red/[0.07] rotate-45 rounded-3xl" />
        <div className="absolute -left-32 -bottom-32 w-[400px] h-[400px] bg-brand-red/[0.04] rotate-12 rounded-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating decorative elements */}
        <div className="absolute top-1/4 right-[15%] w-3 h-3 bg-brand-red rounded-full animate-float opacity-60 hidden md:block" />
        <div className="absolute top-1/3 right-[25%] w-2 h-2 bg-brand-red/40 rounded-full animate-float delay-300 hidden md:block" />
        <div className="absolute bottom-1/3 right-[10%] w-4 h-4 border-2 border-brand-red/30 rotate-45 animate-float delay-500 hidden md:block" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-0 relative w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Content */}
          <div>
            {/* Badge */}
            <div className="animate-fade-up inline-flex items-center gap-2 bg-brand-red/10 text-brand-red border border-brand-red/20 rounded-full px-4 py-2 text-sm font-semibold mb-6 backdrop-blur-sm">
              <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
              Delivery en Casma y alrededores
            </div>

            <h1 className="animate-fade-up delay-100 text-[2.5rem] leading-[1.1] md:text-6xl lg:text-7xl font-bold tracking-tight mb-5">
              Todo para tu
              <br />
              <span className="text-gradient">obra</span> en un
              <br />
              solo lugar
            </h1>

            <p className="animate-fade-up delay-200 text-base md:text-lg text-cement-400 mb-8 max-w-md leading-relaxed">
              Cemento, fierro, ladrillos y herramientas. Los mejores precios de
              Casma con delivery directo a tu obra.
            </p>

            {/* CTAs */}
            <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-3 mb-10">
              <Link
                href="/productos"
                className="btn-primary group inline-flex items-center justify-center gap-2 bg-brand-red text-white px-7 py-4 rounded-xl font-bold text-base shadow-lg shadow-brand-red/25"
              >
                Ver productos
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-7 py-4 rounded-xl font-bold text-base"
              >
                <MessageCircle className="w-5 h-5" />
                Pedir por WhatsApp
              </a>
            </div>

            {/* Trust row */}
            <div className="animate-fade-up delay-400 flex flex-wrap gap-x-6 gap-y-3">
              {[
                { icon: "package", label: "+200 productos" },
                { icon: "tag", label: "Precios de fábrica" },
                { icon: "headset", label: "Asesoría gratis" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-cement-400">
                  <div className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats/Social proof card */}
          <div className="hidden md:flex justify-end">
            <div className="animate-scale-in delay-400 relative">
              {/* Main stat card */}
              <div className="glass rounded-2xl p-8 max-w-sm">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  &ldquo;Siempre compro mi cemento y fierro aquí. Excelente atención y el delivery llega
                  puntual a la obra.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white font-bold text-sm">
                    CM
                  </div>
                  <div>
                    <p className="font-bold text-sm text-white">Carlos Mendoza</p>
                    <p className="text-xs text-white/50">Cliente frecuente</p>
                  </div>
                </div>
              </div>

              {/* Floating mini card */}
              <div className="animate-float absolute -bottom-6 -left-8 glass rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-red/20 rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <p className="font-bold text-sm text-white">Delivery hoy</p>
                  <p className="text-xs text-white/50">Casma y alrededores</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-fade-in delay-700 hidden md:block">
        <div className="flex flex-col items-center gap-1 text-white/30">
          <span className="text-xs">Descubre más</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>

      {/* Bottom diagonal cut */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-white" style={{
        clipPath: 'polygon(0 100%, 100% 0, 100% 100%)',
      }} />
    </section>
  );
}

"use client";

import { MessageCircle, ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import Link from "next/link";

export function CtaSection() {
  const { ref, inView } = useInView({ threshold: 0.2 });

  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS.whatsapp,
    "Hola, necesito una cotización para mi proyecto de construcción."
  );

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className={`relative bg-brand-black rounded-3xl overflow-hidden noise-bg ${inView ? 'animate-scale-in' : 'opacity-0'}`}>
          {/* Decorative elements */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-brand-red/10 rounded-full" />
          <div className="absolute -left-8 -bottom-8 w-48 h-48 bg-brand-red/5 rounded-full" />
          <div className="absolute right-1/4 top-0 w-px h-full bg-white/5" />

          <div className="relative px-6 py-12 md:px-16 md:py-16 flex flex-col md:flex-row items-center gap-8 md:gap-16">
            {/* Text */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
                ¿Tienes un proyecto en mente?
                <br />
                <span className="text-gradient">Te ayudamos</span>
              </h2>
              <p className="text-cement-400 max-w-md mb-8 mx-auto md:mx-0">
                Solicita tu cotización personalizada. Te asesoramos con las cantidades
                exactas de materiales que necesitas.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-7 py-4 rounded-xl font-bold text-base"
                >
                  <MessageCircle className="w-5 h-5" />
                  Solicitar cotización
                </a>
                <Link
                  href="/contacto"
                  className="btn-primary inline-flex items-center justify-center gap-2 bg-white/10 text-white px-7 py-4 rounded-xl font-bold text-base border border-white/10 hover:bg-white/20"
                >
                  <Phone className="w-5 h-5" />
                  Contactar
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 shrink-0">
              {[
                { value: "+200", label: "Productos" },
                { value: "+500", label: "Clientes" },
                { value: "24h", label: "Delivery" },
                { value: "100%", label: "Garantía" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="glass rounded-2xl p-5 text-center min-w-[110px]"
                >
                  <p className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-xs text-white/50">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

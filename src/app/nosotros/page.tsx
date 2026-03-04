import { MapPin, Clock, Phone, Mail, Award, Users, Truck, Heart } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce la historia de Ferretería Thiago, tu ferretería de confianza en Casma, Áncash.",
};

const VALUES = [
  { icon: Award, title: "Calidad", description: "Solo trabajamos con las mejores marcas del mercado" },
  { icon: Users, title: "Servicio", description: "Atención personalizada y asesoría para tu proyecto" },
  { icon: Truck, title: "Delivery", description: "Entrega directa a tu obra en Casma y alrededores" },
  { icon: Heart, title: "Compromiso", description: "Tu satisfacción es nuestra prioridad" },
];

export default function NosotrosPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Sobre Nosotros</h1>
          <p className="text-cement-400 max-w-2xl text-lg">
            Somos tu ferretería de confianza en Casma. Con años de experiencia abasteciendo obras
            y hogares con materiales de primera calidad.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-brand-black mb-4">
              Nuestra Historia
            </h2>
            <div className="space-y-4 text-cement-500 leading-relaxed">
              <p>
                <strong className="text-brand-black">Ferretería Thiago</strong> nació con la misión de
                ofrecer a Casma y sus alrededores los mejores materiales de construcción a precios
                accesibles.
              </p>
              <p>
                Comenzamos como un pequeño local y hoy somos una de las ferreterías más reconocidas
                de la zona, ofreciendo más de 200 productos para construcción, remodelación y
                mantenimiento del hogar.
              </p>
              <p>
                Nuestro compromiso es brindar asesoría personalizada a cada cliente, porque entendemos
                que cada proyecto es único y merece los materiales adecuados.
              </p>
            </div>
          </div>
          <div className="aspect-video bg-cement-100 rounded-xl flex items-center justify-center text-cement-400">
            Foto de la tienda
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-cement-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-brand-black text-center mb-10">
            ¿Por qué elegirnos?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="text-center">
                <div className="w-14 h-14 bg-brand-red rounded-xl flex items-center justify-center mx-auto mb-3">
                  <v.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-brand-black mb-1">{v.title}</h3>
                <p className="text-sm text-cement-500">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact info + Map */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-brand-black mb-6">Encuéntranos</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red mt-0.5 shrink-0" />
                <span className="text-cement-500">{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-red shrink-0" />
                <span className="text-cement-500">{BUSINESS.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-red shrink-0" />
                <span className="text-cement-500">{BUSINESS.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-red mt-0.5 shrink-0" />
                <div className="text-cement-500">
                  <p>{BUSINESS.schedule.weekdays}</p>
                  <p>{BUSINESS.schedule.weekends}</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="aspect-video bg-cement-100 rounded-xl flex items-center justify-center text-cement-400 border border-cement-200">
            Google Maps Embed
          </div>
        </div>
      </section>
    </div>
  );
}

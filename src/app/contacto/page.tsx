"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

export default function ContactoPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS.whatsapp,
    "Hola, necesito una cotización para mi proyecto."
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Contacto</h1>
          <p className="text-cement-400 max-w-2xl text-lg">
            ¿Necesitas una cotización o tienes alguna consulta? Estamos para ayudarte.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-xl font-bold text-brand-black mb-6">
              Solicita una cotización
            </h2>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-bold text-green-800 mb-2">¡Mensaje enviado!</h3>
                <p className="text-green-700 text-sm">
                  Te responderemos a la brevedad. También puedes contactarnos por WhatsApp para
                  una respuesta más rápida.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-bold mt-4 hover:brightness-110 transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  Escribir por WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="w-full px-3 py-2.5 border border-cement-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-black mb-1">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="w-full px-3 py-2.5 border border-cement-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
                      placeholder="943 000 000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-black mb-1">
                      Email (opcional)
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="w-full px-3 py-2.5 border border-cement-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
                      placeholder="correo@ejemplo.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1">
                    ¿Qué necesitas? *
                  </label>
                  <textarea
                    required
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    className="w-full px-3 py-2.5 border border-cement-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red resize-none"
                    rows={5}
                    placeholder="Describe los materiales que necesitas, cantidades aproximadas, y cualquier detalle relevante..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-red text-white py-3.5 rounded-lg font-bold hover:bg-brand-red-dark transition-colors"
                >
                  Enviar solicitud
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div>
            <h2 className="text-xl font-bold text-brand-black mb-6">
              Información de contacto
            </h2>

            <div className="space-y-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl hover:bg-[#25D366]/20 transition-colors"
              >
                <div className="w-12 h-12 bg-[#25D366] rounded-lg flex items-center justify-center text-white shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-brand-black">WhatsApp</p>
                  <p className="text-sm text-cement-500">Respuesta inmediata</p>
                </div>
              </a>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-red" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-brand-black">Teléfono</p>
                    <p className="text-sm text-cement-500">{BUSINESS.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-red" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-brand-black">Email</p>
                    <p className="text-sm text-cement-500">{BUSINESS.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-red" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-brand-black">Dirección</p>
                    <p className="text-sm text-cement-500">{BUSINESS.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-brand-red" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-brand-black">Horarios</p>
                    <p className="text-sm text-cement-500">{BUSINESS.schedule.weekdays}</p>
                    <p className="text-sm text-cement-500">{BUSINESS.schedule.weekends}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

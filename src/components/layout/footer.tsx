import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="mb-4">
            <Image
              src="/logo.png"
              alt="Ferretería Thiago"
              width={200}
              height={56}
              className="h-14 w-auto brightness-0 invert"
            />
          </div>
          <p className="text-cement-400 text-sm mb-4">{BUSINESS.slogan}</p>
          <div className="flex gap-3">
            <a
              href={BUSINESS.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-brand-red transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={BUSINESS.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-brand-red transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-bold mb-4">Enlaces rápidos</h3>
          <ul className="space-y-2 text-sm text-cement-400">
            <li>
              <Link href="/productos" className="hover:text-white transition-colors">
                Productos
              </Link>
            </li>
            <li>
              <Link href="/nosotros" className="hover:text-white transition-colors">
                Nosotros
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="hover:text-white transition-colors">
                Contacto / Cotización
              </Link>
            </li>
            <li>
              <Link href="/carrito" className="hover:text-white transition-colors">
                Mi Carrito
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold mb-4">Contacto</h3>
          <ul className="space-y-3 text-sm text-cement-400">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-red" />
              {BUSINESS.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0 text-brand-red" />
              {BUSINESS.phone}
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0 text-brand-red" />
              {BUSINESS.email}
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 mt-0.5 shrink-0 text-brand-red" />
              <div>
                <div>{BUSINESS.schedule.weekdays}</div>
                <div>{BUSINESS.schedule.weekends}</div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-cement-500">
          <p>&copy; {new Date().getFullYear()} {BUSINESS.legalName}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

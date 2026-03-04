"use client";

import Link from "next/link";
import { X, Home, Package, Users, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

const NAV_LINKS = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/productos", label: "Productos", icon: Package },
  { href: "/nosotros", label: "Nosotros", icon: Users },
  { href: "/contacto", label: "Contacto", icon: MessageCircle },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Drawer */}
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-cement-200">
          <div>
            <div className="font-bold text-brand-black leading-tight">Ferretería Thiago</div>
            <div className="text-xs text-cement-400">{BUSINESS.slogan}</div>
          </div>
          <button onClick={onClose} className="p-1 text-cement-400 hover:text-brand-black">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-brand-black hover:bg-cement-100 transition-colors font-medium"
                >
                  <link.icon className="w-5 h-5 text-cement-500" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-cement-200 space-y-2 text-sm text-cement-500">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            {BUSINESS.phone}
          </div>
          <div>{BUSINESS.schedule.weekdays}</div>
          <div>{BUSINESS.schedule.weekends}</div>
        </div>
      </div>
    </div>
  );
}

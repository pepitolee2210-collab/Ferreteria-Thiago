"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Search, ShoppingCart, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { useCartStore } from "@/store/cart-store";
import { MobileNav } from "./mobile-nav";
import { CartSidebar } from "@/components/cart/cart-sidebar";

export function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-brand-black text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-brand-red" />
              {BUSINESS.phone}
            </span>
            <span className="text-white/50">|</span>
            <span className="text-white/70">{BUSINESS.schedule.weekdays}</span>
          </div>
          <span className="font-medium text-brand-red">{BUSINESS.slogan}</span>
        </div>
      </div>

      {/* Main header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-cement-100"
          : "bg-white border-b border-cement-200"
      }`}>
        <div className="max-w-7xl mx-auto px-4 h-18 md:h-28 flex items-center justify-between gap-2 md:gap-4">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileNavOpen(true)}
            className="md:hidden p-1.5 -ml-1.5 text-brand-black active:scale-90 transition-transform"
            aria-label="Abrir menú"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex-1 md:flex-none md:shrink-0 min-w-0 group">
            <Image
              src="/logo.png"
              alt="Ferretería Thiago"
              width={714}
              height={213}
              unoptimized
              className="w-full max-w-[260px] h-auto md:max-w-none md:h-[100px] md:w-auto group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            {[
              { href: "/", label: "Inicio" },
              { href: "/productos", label: "Productos" },
              { href: "/nosotros", label: "Nosotros" },
              { href: "/contacto", label: "Contacto" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-brand-black hover:text-brand-red transition-colors rounded-lg hover:bg-brand-red/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Link
              href="/productos"
              className="p-2.5 text-cement-500 hover:text-brand-black hover:bg-cement-50 rounded-xl transition-all"
              aria-label="Buscar productos"
            >
              <Search className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setCartOpen(true)}
              className="p-2.5 text-cement-500 hover:text-brand-black hover:bg-cement-50 rounded-xl transition-all relative"
              aria-label="Ver carrito"
            >
              <ShoppingCart className="w-5 h-5" />
              {mounted && totalItems() > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-brand-red text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 shadow-sm shadow-brand-red/30 animate-scale-in">
                  {totalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, MessageCircle, Check } from "lucide-react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { buildProductMessage, getWhatsAppUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.images[0] ?? "",
      maxStock: product.stock,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const whatsappUrl = getWhatsAppUrl(buildProductMessage(product));

  return (
    <div className="card-hover group bg-white rounded-2xl border border-cement-100 overflow-hidden">
      {/* Image */}
      <Link href={`/productos/${product.slug}`}>
        <div className="aspect-square bg-gradient-to-br from-cement-100 to-cement-50 relative overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-cement-400 text-xs md:text-sm font-medium px-4 text-center">
            {product.name}
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/5 transition-colors duration-300" />

          {/* Badge */}
          {product.originalPrice && (
            <span className="absolute top-2.5 left-2.5 bg-brand-red text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-lg shadow-brand-red/20">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          )}
          {product.isFeatured && !product.originalPrice && (
            <span className="absolute top-2.5 left-2.5 bg-brand-black text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
              Destacado
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-3.5 md:p-4">
        <p className="text-[11px] text-cement-400 mb-1 uppercase tracking-wide font-medium">
          {product.categoryName}
        </p>
        <Link href={`/productos/${product.slug}`}>
          <h3 className="font-bold text-brand-black text-sm leading-snug mb-2 group-hover:text-brand-red transition-colors duration-200 line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-baseline gap-1.5 mb-3.5">
          <span className="text-lg font-bold text-brand-red">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-cement-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className="text-[11px] text-cement-400 ml-auto">/ {product.unit}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className={`btn-primary flex-1 flex items-center justify-center gap-1.5 text-white text-sm font-bold py-2.5 rounded-xl transition-all duration-300 ${
              added
                ? "bg-emerald-500 shadow-lg shadow-emerald-500/20"
                : "bg-brand-red shadow-sm hover:shadow-lg hover:shadow-brand-red/20"
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span className="text-xs">Agregado</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Agregar</span>
              </>
            )}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-11 h-[42px] bg-[#25D366] text-white rounded-xl flex items-center justify-center shrink-0"
            aria-label="Consultar por WhatsApp"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}

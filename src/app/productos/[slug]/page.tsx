"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, MessageCircle, Truck, Shield, ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { buildProductMessage, getWhatsAppUrl } from "@/lib/whatsapp";
import { ProductCard } from "@/components/products/product-card";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = PRODUCTS.find((p) => p.slug === slug);
  const addItem = useCartStore((s) => s.addItem);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-brand-black mb-4">Producto no encontrado</h1>
        <Link href="/productos" className="text-brand-red hover:underline font-medium">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      image: product.images[0] ?? "",
      maxStock: product.stock,
    });
  };

  const whatsappUrl = getWhatsAppUrl(buildProductMessage(product));

  const related = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-cement-500 mb-6">
        <Link href="/" className="hover:text-brand-black">Inicio</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/productos" className="hover:text-brand-black">Productos</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-brand-black font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Image */}
        <div className="aspect-square bg-cement-100 rounded-xl flex items-center justify-center text-cement-400 text-lg font-medium">
          {product.name}
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-cement-500 mb-2">{product.categoryName}</p>
          <h1 className="text-2xl md:text-3xl font-bold text-brand-black mb-4">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-3xl font-bold text-brand-red">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-cement-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-cement-500">/ {product.unit}</span>
          </div>

          {product.originalPrice && (
            <span className="inline-block bg-brand-red/10 text-brand-red text-sm font-bold px-3 py-1 rounded-full mb-4">
              Ahorra {formatPrice(product.originalPrice - product.price)}
            </span>
          )}

          <p className="text-cement-500 leading-relaxed mb-6">{product.description}</p>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6">
            <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? "bg-green-500" : "bg-red-500"}`} />
            <span className="text-sm font-medium">
              {product.stock > 0 ? "En stock" : "Agotado"}
            </span>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 flex items-center justify-center gap-2 bg-brand-red text-white py-3.5 rounded-lg font-bold hover:bg-brand-red-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" />
              Agregar al carrito
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3.5 rounded-lg font-bold hover:brightness-110 transition"
            >
              <MessageCircle className="w-5 h-5" />
              Consultar por WhatsApp
            </a>
          </div>

          {/* Trust */}
          <div className="space-y-3 bg-cement-50 rounded-lg p-4 border border-cement-200">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="w-5 h-5 text-brand-red shrink-0" />
              <span>Delivery disponible en Casma y alrededores</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="w-5 h-5 text-brand-red shrink-0" />
              <span>Producto original garantizado</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-brand-black mb-6">
            Productos relacionados
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

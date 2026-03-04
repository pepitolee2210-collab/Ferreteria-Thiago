"use client";

import Link from "next/link";
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, MessageCircle } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { buildCartMessage, getWhatsAppUrl } from "@/lib/whatsapp";

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCartStore();

  const whatsappUrl =
    items.length > 0 ? getWhatsAppUrl(buildCartMessage(items, totalPrice())) : "#";

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <ShoppingCart className="w-16 h-16 mx-auto text-cement-300 mb-4" />
        <h1 className="text-2xl font-bold text-brand-black mb-2">Tu carrito está vacío</h1>
        <p className="text-cement-500 mb-6">Agrega productos para empezar tu compra</p>
        <Link
          href="/productos"
          className="inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-red-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-brand-black mb-8">Mi Carrito</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 bg-white border border-cement-200 rounded-xl p-4"
            >
              <div className="w-20 h-20 bg-cement-100 rounded-lg shrink-0 flex items-center justify-center text-cement-400 text-xs">
                IMG
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-brand-black truncate">{item.name}</h3>
                <p className="text-sm text-cement-500">
                  {formatPrice(item.price)} / {item.unit}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-lg bg-cement-100 flex items-center justify-center hover:bg-cement-200"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-cement-100 flex items-center justify-center hover:bg-cement-200"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-brand-black">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-cement-400 hover:text-brand-red transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-sm text-cement-400 hover:text-brand-red transition-colors"
          >
            Vaciar carrito
          </button>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-cement-50 rounded-xl border border-cement-200 p-6 sticky top-24">
            <h2 className="font-bold text-lg text-brand-black mb-4">Resumen</h2>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-cement-500">Subtotal ({items.length} productos)</span>
                <span className="font-medium">{formatPrice(totalPrice())}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cement-500">Delivery</span>
                <span className="text-sm text-cement-400">Por confirmar</span>
              </div>
            </div>
            <div className="border-t border-cement-200 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-bold text-brand-black">Total</span>
                <span className="text-2xl font-bold text-brand-red">{formatPrice(totalPrice())}</span>
              </div>
            </div>

            <div className="space-y-3">
              <Link
                href="/checkout"
                className="block w-full bg-brand-red text-white text-center py-3.5 rounded-lg font-bold hover:bg-brand-red-dark transition-colors"
              >
                Ir al Checkout
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-3.5 rounded-lg font-bold hover:brightness-110 transition"
              >
                <MessageCircle className="w-5 h-5" />
                Pedir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

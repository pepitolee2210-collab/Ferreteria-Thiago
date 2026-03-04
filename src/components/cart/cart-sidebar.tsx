"use client";

import { X, ShoppingCart, Trash2, Plus, Minus, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { buildCartMessage, getWhatsAppUrl } from "@/lib/whatsapp";

interface CartSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function CartSidebar({ open, onClose }: CartSidebarProps) {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCartStore();

  if (!open) return null;

  const whatsappUrl = items.length > 0
    ? getWhatsAppUrl(buildCartMessage(items, totalPrice()))
    : "#";

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-cement-200">
          <div className="flex items-center gap-2 font-bold text-brand-black">
            <ShoppingCart className="w-5 h-5" />
            Mi Carrito ({items.length})
          </div>
          <button onClick={onClose} className="p-1 text-cement-400 hover:text-brand-black">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center py-12 text-cement-500">
              <ShoppingCart className="w-12 h-12 mx-auto mb-3 text-cement-300" />
              <p className="font-medium">Tu carrito está vacío</p>
              <p className="text-sm mt-1">Agrega productos para empezar</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 bg-cement-50 rounded-lg p-3">
                  <div className="w-16 h-16 bg-cement-200 rounded-lg shrink-0 flex items-center justify-center text-cement-400 text-xs">
                    IMG
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-brand-black truncate">
                      {item.name}
                    </h4>
                    <p className="text-sm text-cement-500">
                      {formatPrice(item.price)} / {item.unit}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded bg-cement-200 flex items-center justify-center hover:bg-cement-300"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded bg-cement-200 flex items-center justify-center hover:bg-cement-300"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <span className="ml-auto font-bold text-sm">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-cement-400 hover:text-brand-red"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-cement-200 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium text-cement-500">Subtotal</span>
              <span className="text-xl font-bold text-brand-black">{formatPrice(totalPrice())}</span>
            </div>
            <Link
              href="/checkout"
              onClick={onClose}
              className="block w-full bg-brand-red text-white text-center py-3 rounded-lg font-bold hover:bg-brand-red-dark transition-colors"
            >
              Ir al Checkout
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-3 rounded-lg font-bold hover:brightness-110 transition"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir por WhatsApp
            </a>
            <button
              onClick={clearCart}
              className="w-full text-center text-sm text-cement-400 hover:text-brand-red transition-colors"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

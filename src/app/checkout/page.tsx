"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, CreditCard, Truck, MapPin } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { PAYMENT_METHODS, DELIVERY_ZONES } from "@/lib/constants";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    dni: "",
    deliveryMethod: "delivery" as "delivery" | "pickup",
    address: "",
    district: DELIVERY_ZONES[0],
    paymentMethod: "yape" as "yape" | "plin" | "transfer",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <ShoppingCart className="w-16 h-16 mx-auto text-cement-300 mb-4" />
        <h1 className="text-2xl font-bold text-brand-black mb-2">No hay productos en tu carrito</h1>
        <Link
          href="/productos"
          className="inline-flex items-center gap-2 text-brand-red font-bold hover:underline mt-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Ir a la tienda
        </Link>
      </div>
    );
  }

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.customerName.trim()) e.customerName = "Ingresa tu nombre";
    if (!form.phone.trim() || form.phone.length < 9) e.phone = "Ingresa un teléfono válido";
    if (form.deliveryMethod === "delivery" && !form.address.trim()) e.address = "Ingresa tu dirección";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const orderNumber = `FT-${Date.now().toString(36).toUpperCase()}`;
    clearCart();
    router.push(`/checkout/confirmacion?orden=${orderNumber}`);
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link
        href="/carrito"
        className="inline-flex items-center gap-1 text-cement-500 hover:text-brand-black text-sm mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al carrito
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-brand-black mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Datos personales */}
            <section className="bg-white border border-cement-200 rounded-xl p-6">
              <h2 className="font-bold text-brand-black mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-brand-red" />
                Datos del cliente
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    value={form.customerName}
                    onChange={(e) => updateField("customerName", e.target.value)}
                    className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 ${
                      errors.customerName ? "border-brand-red" : "border-cement-200"
                    }`}
                    placeholder="Juan Pérez"
                  />
                  {errors.customerName && (
                    <p className="text-brand-red text-xs mt-1">{errors.customerName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 ${
                      errors.phone ? "border-brand-red" : "border-cement-200"
                    }`}
                    placeholder="943 000 000"
                  />
                  {errors.phone && (
                    <p className="text-brand-red text-xs mt-1">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1">
                    Email (opcional)
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full px-3 py-2.5 border border-cement-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                    placeholder="correo@ejemplo.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1">
                    DNI (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.dni}
                    onChange={(e) => updateField("dni", e.target.value)}
                    className="w-full px-3 py-2.5 border border-cement-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                    placeholder="12345678"
                    maxLength={8}
                  />
                </div>
              </div>
            </section>

            {/* Delivery */}
            <section className="bg-white border border-cement-200 rounded-xl p-6">
              <h2 className="font-bold text-brand-black mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-brand-red" />
                Método de entrega
              </h2>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => updateField("deliveryMethod", "delivery")}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    form.deliveryMethod === "delivery"
                      ? "border-brand-red bg-brand-red/5"
                      : "border-cement-200 hover:border-cement-300"
                  }`}
                >
                  <Truck className="w-5 h-5 text-brand-red mb-1" />
                  <span className="font-bold text-sm block">Delivery</span>
                  <span className="text-xs text-cement-500">Te lo llevamos</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateField("deliveryMethod", "pickup")}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    form.deliveryMethod === "pickup"
                      ? "border-brand-red bg-brand-red/5"
                      : "border-cement-200 hover:border-cement-300"
                  }`}
                >
                  <MapPin className="w-5 h-5 text-brand-red mb-1" />
                  <span className="font-bold text-sm block">Recojo en tienda</span>
                  <span className="text-xs text-cement-500">Ven a recogerlo</span>
                </button>
              </div>

              {form.deliveryMethod === "delivery" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-brand-black mb-1">
                      Dirección *
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 ${
                        errors.address ? "border-brand-red" : "border-cement-200"
                      }`}
                      placeholder="Av. Principal 123"
                    />
                    {errors.address && (
                      <p className="text-brand-red text-xs mt-1">{errors.address}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-black mb-1">
                      Distrito
                    </label>
                    <select
                      value={form.district}
                      onChange={(e) => updateField("district", e.target.value)}
                      className="w-full px-3 py-2.5 border border-cement-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                    >
                      {DELIVERY_ZONES.map((zone) => (
                        <option key={zone} value={zone}>{zone}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </section>

            {/* Payment */}
            <section className="bg-white border border-cement-200 rounded-xl p-6">
              <h2 className="font-bold text-brand-black mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-brand-red" />
                Método de pago
              </h2>
              <div className="space-y-3">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => updateField("paymentMethod", method.id)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-colors flex items-center justify-between ${
                      form.paymentMethod === method.id
                        ? "border-brand-red bg-brand-red/5"
                        : "border-cement-200 hover:border-cement-300"
                    }`}
                  >
                    <span className="font-bold text-sm">{method.label}</span>
                    <span className="text-xs text-cement-500">
                      {"phone" in method ? method.phone : "account" in method ? method.account : ""}
                    </span>
                  </button>
                ))}
              </div>

              {form.paymentMethod && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm">
                  <p className="font-bold text-yellow-800 mb-1">Instrucciones de pago:</p>
                  <p className="text-yellow-700">
                    Realiza tu {form.paymentMethod === "transfer" ? "transferencia" : `pago por ${form.paymentMethod === "yape" ? "Yape" : "Plin"}`} al número/cuenta indicado. Te confirmaremos
                    por WhatsApp una vez verificado el pago.
                  </p>
                </div>
              )}
            </section>

            {/* Notes */}
            <section className="bg-white border border-cement-200 rounded-xl p-6">
              <label className="block font-bold text-brand-black mb-2">
                Notas adicionales (opcional)
              </label>
              <textarea
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className="w-full px-3 py-2.5 border border-cement-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20 resize-none"
                rows={3}
                placeholder="Indicaciones especiales para la entrega..."
              />
            </section>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-cement-50 rounded-xl border border-cement-200 p-6 sticky top-24">
              <h2 className="font-bold text-lg text-brand-black mb-4">Resumen del pedido</h2>
              <ul className="space-y-3 mb-4">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between text-sm">
                    <span className="text-cement-500 truncate mr-2">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="font-medium shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-cement-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-cement-500">Subtotal</span>
                  <span className="font-medium">{formatPrice(totalPrice())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-cement-500">Delivery</span>
                  <span className="text-cement-400">
                    {form.deliveryMethod === "pickup" ? "Gratis" : "Por confirmar"}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-cement-200">
                  <span className="font-bold text-brand-black">Total</span>
                  <span className="text-2xl font-bold text-brand-red">
                    {formatPrice(totalPrice())}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                onClick={handleSubmit}
                className="w-full bg-brand-red text-white py-3.5 rounded-lg font-bold hover:bg-brand-red-dark transition-colors mt-6"
              >
                Confirmar pedido
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

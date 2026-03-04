import { BUSINESS } from "./constants";
import { formatPrice } from "./utils";
import type { CartItem } from "@/types/cart";
import type { Product } from "@/types/product";

export function buildProductMessage(product: Product): string {
  return [
    `Hola, me interesa este producto:`,
    ``,
    `*${product.name}*`,
    `Precio: ${formatPrice(product.price)} / ${product.unit}`,
    ``,
    `¿Tienen disponible? ¿Hacen delivery a mi zona?`,
  ].join("\n");
}

export function buildCartMessage(items: CartItem[], total: number): string {
  const lines = items.map(
    (item) =>
      `- ${item.name} x${item.quantity} ${item.unit} = ${formatPrice(item.price * item.quantity)}`
  );

  return [
    `Hola, quiero hacer un pedido:`,
    ``,
    ...lines,
    ``,
    `*Total: ${formatPrice(total)}*`,
    ``,
    `¿Pueden confirmarme disponibilidad y costo de delivery?`,
  ].join("\n");
}

export function buildQuoteMessage(description: string): string {
  return [
    `Hola, necesito una cotización:`,
    ``,
    description,
    ``,
    `¿Me pueden ayudar con precios y disponibilidad?`,
  ].join("\n");
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

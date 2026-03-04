export interface OrderFormData {
  customerName: string;
  phone: string;
  email: string;
  dni: string;
  deliveryMethod: "delivery" | "pickup";
  address?: string;
  district?: string;
  paymentMethod: "yape" | "plin" | "transfer";
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string;
  dni: string;
  deliveryMethod: "delivery" | "pickup";
  address?: string;
  paymentMethod: "yape" | "plin" | "transfer";
  status: "pending" | "confirmed" | "preparing" | "delivering" | "delivered" | "cancelled";
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: OrderItem[];
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
}

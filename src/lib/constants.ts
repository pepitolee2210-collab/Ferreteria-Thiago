export const BUSINESS = {
  name: "Ferretería Thiago",
  slogan: "¡Construyendo contigo desde la base!",
  legalName: "Inversiones el socio constructor E.I.R.L.",
  ruc: "20000000001",
  phone: "+51 917 829 041",
  whatsapp: "51917829041",
  email: "ventas@ferreteriathiago.pe",
  address: "Av. Principal 123, Casma, Áncash",
  city: "Casma",
  region: "Áncash",
  country: "Perú",
  mapUrl: "https://maps.google.com/?q=Ferreteria+Thiago+Av+Principal+123+Casma+Ancash+Peru",
  schedule: {
    weekdays: "Lun - Sáb: 7:00 AM - 7:00 PM",
    weekends: "Dom: 8:00 AM - 1:00 PM",
  },
  social: {
    facebook: "https://facebook.com/ferreteriathiago",
    instagram: "https://instagram.com/ferreteriathiago",
    tiktok: "https://tiktok.com/@ferreteriathiago",
  },
} as const;

export const DELIVERY_ZONES = [
  "Casma",
  "Yaután",
  "Buena Vista Alta",
  "Comandante Noel",
] as const;

export const PAYMENT_METHODS = [
  { id: "yape", label: "Yape", phone: "917 829 041" },
  { id: "plin", label: "Plin", phone: "917 829 041" },
  { id: "transfer", label: "Transferencia bancaria", account: "BCP 123-456789-0-12" },
] as const;

export const ORDER_STATUS = {
  pending: "Pendiente",
  confirmed: "Confirmado",
  preparing: "Preparando",
  delivering: "En camino",
  delivered: "Entregado",
  cancelled: "Cancelado",
} as const;

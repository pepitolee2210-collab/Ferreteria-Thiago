import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { CartProvider } from "@/components/cart/cart-provider";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Ferretería Thiago | Materiales de Construcción en Casma",
    template: "%s | Ferretería Thiago",
  },
  description:
    "Tu ferretería de confianza en Casma, Áncash. Arena, cemento, fierro, ladrillos, herramientas y más. Delivery disponible. ¡Construyendo contigo desde la base!",
  keywords: [
    "ferretería",
    "Casma",
    "materiales de construcción",
    "cemento",
    "fierro",
    "arena",
    "ladrillos",
    "herramientas",
    "Áncash",
  ],
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Ferretería Thiago",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppFab />
        </CartProvider>
      </body>
    </html>
  );
}

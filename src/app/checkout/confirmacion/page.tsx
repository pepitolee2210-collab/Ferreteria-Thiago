"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Home, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/utils";

function ConfirmacionContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orden") ?? "---";

  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS.whatsapp,
    `Hola, acabo de realizar el pedido ${orderNumber} en su tienda online. ¿Me pueden confirmar?`
  );

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-green-600" />
      </div>

      <h1 className="text-2xl font-bold text-brand-black mb-2">
        ¡Pedido recibido!
      </h1>
      <p className="text-cement-500 mb-6">
        Tu pedido ha sido registrado exitosamente. Te contactaremos por WhatsApp para confirmar.
      </p>

      <div className="bg-cement-50 border border-cement-200 rounded-xl p-6 mb-8">
        <p className="text-sm text-cement-500 mb-1">Número de orden</p>
        <p className="text-2xl font-bold text-brand-black">{orderNumber}</p>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8 text-sm text-left">
        <p className="font-bold text-yellow-800 mb-2">Próximos pasos:</p>
        <ol className="list-decimal list-inside space-y-1 text-yellow-700">
          <li>Realiza tu pago al medio seleccionado</li>
          <li>Envíanos el comprobante por WhatsApp</li>
          <li>Confirmaremos tu pedido y coordinaremos la entrega</li>
        </ol>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3.5 rounded-lg font-bold hover:brightness-110 transition"
        >
          <MessageCircle className="w-5 h-5" />
          Enviar comprobante
        </a>
        <Link
          href="/"
          className="flex-1 flex items-center justify-center gap-2 bg-cement-100 text-brand-black py-3.5 rounded-lg font-bold hover:bg-cement-200 transition-colors"
        >
          <Home className="w-5 h-5" />
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmacionPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-lg mx-auto px-4 py-16 text-center">
          <div className="animate-pulse space-y-4">
            <div className="w-20 h-20 bg-cement-200 rounded-full mx-auto" />
            <div className="h-8 bg-cement-200 rounded w-48 mx-auto" />
            <div className="h-4 bg-cement-200 rounded w-64 mx-auto" />
          </div>
        </div>
      }
    >
      <ConfirmacionContent />
    </Suspense>
  );
}

"use client";

import { AlertTriangle } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <AlertTriangle className="w-16 h-16 text-brand-red mx-auto mb-4" />
      <h1 className="text-2xl font-bold text-brand-black mb-2">Algo salió mal</h1>
      <p className="text-cement-500 mb-8">
        Ocurrió un error inesperado. Por favor, intenta de nuevo.
      </p>
      <button
        onClick={reset}
        className="bg-brand-red text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-red-dark transition-colors"
      >
        Intentar de nuevo
      </button>
    </div>
  );
}

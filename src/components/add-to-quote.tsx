"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./cart-provider";

export function AddToQuote({ product }: { product: { id: number; slug: string; name: string; image: string } }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const [added, setAdded] = useState(false);

  return (
    <div className="mt-8 rounded-3xl bg-white p-5 ring-1 ring-rose-100">
      <label className="label">Preferencias (color, tamaño, cantidad de rosas...)</label>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={2}
        placeholder="Ej: 24 rosas rojas, papel negro, listón dorado"
        className="input"
      />
      <div className="mt-4 flex items-center gap-3">
        <div className="flex items-center rounded-full ring-1 ring-rose-200">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2.5 text-lg text-rose-900">
            −
          </button>
          <span className="w-8 text-center font-semibold">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2.5 text-lg text-rose-900">
            +
          </button>
        </div>
        <button
          onClick={() => {
            add({ productId: product.id, slug: product.slug, name: product.name, image: product.image, quantity: qty, notes });
            setAdded(true);
          }}
          className="btn-primary flex-1"
        >
          Agregar a mi cotización
        </button>
      </div>
      {added && (
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <span>✓ Agregado a tu cotización</span>
          <Link href="/cotizacion" className="font-semibold underline">
            Ver cotización →
          </Link>
        </div>
      )}
    </div>
  );
}

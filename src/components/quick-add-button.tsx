"use client";

import { useState } from "react";
import { useCart } from "./cart-provider";

export function QuickAddButton({ product }: { product: { id: number; slug: string; name: string; image: string } }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [burst, setBurst] = useState(0);
  return (
    <button
      onClick={() => {
        add({ productId: product.id, slug: product.slug, name: product.name, image: product.image });
        setAdded(true);
        setBurst((b) => b + 1);
        setTimeout(() => setAdded(false), 1400);
      }}
      className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition duration-300 hover:scale-105 active:scale-95 ${
        added ? "animate-pop bg-emerald-600 text-white" : "bg-rose-900 text-white hover:bg-rose-800"
      }`}
    >
      {added ? "✓ Agregado" : "+ Cotizar"}
      {burst > 0 && added && (
        <span key={burst} aria-hidden className="pointer-events-none absolute inset-0">
          {[
            ["-18px", "-22px"],
            ["18px", "-24px"],
            ["0px", "-32px"],
            ["-28px", "-6px"],
            ["28px", "-8px"],
          ].map(([tx, ty], i) => (
            <span
              key={i}
              className="burst-petal absolute left-1/2 top-1/2 text-[11px]"
              style={{ "--tx": tx, "--ty": ty } as React.CSSProperties}
            >
              🌸
            </span>
          ))}
        </span>
      )}
    </button>
  );
}

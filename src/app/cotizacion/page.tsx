"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { SmartImage } from "@/components/smart-image";

export default function CotizacionPage() {
  const { items, ready, update, remove, clear } = useCart();
  const router = useRouter();
  const [deliveryType, setDeliveryType] = useState<"domicilio" | "recoger">("domicilio");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      ...Object.fromEntries(fd.entries()),
      deliveryType,
      items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, notes: i.notes })),
    };
    setSending(true);
    try {
      const res = await fetch("/api/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string; code?: string };
      if (!res.ok) throw new Error(data.error || "Error");
      clear();
      router.push(`/pedido/${data.code}?nuevo=1`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocurrió un error");
      setSending(false);
    }
  }

  if (!ready) {
    return <div className="mx-auto max-w-6xl px-4 py-24 text-center text-stone-400">Cargando…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="animate-float text-7xl">💐</p>
        <h1 className="font-display mt-4 text-4xl text-rose-950">Tu cotización está vacía</h1>
        <p className="mt-3 text-stone-500">Explora nuestro catálogo y agrega los arreglos que te gustaría cotizar.</p>
        <Link href="/catalogo" className="btn-primary mt-8">
          Ir al catálogo
        </Link>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-rose-700">Solicitud de pedido</p>
        <h1 className="font-display text-4xl text-rose-950">Mi cotización</h1>
        <p className="mt-2 text-stone-500">
          Revisa tus productos, completa tus datos y te enviaremos el precio total a la brevedad.
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-5">
        {/* Productos */}
        <div className="space-y-4 lg:col-span-3">
          {items.map((item, i) => (
            <div
              key={item.productId}
              style={{ animationDelay: `${i * 80}ms` }}
              className="animate-fade-up flex gap-4 rounded-3xl bg-white p-4 ring-1 ring-rose-100 transition duration-300 hover:shadow-lg hover:shadow-rose-900/5"
            >
              <Link href={`/producto/${item.slug}`} className="group flex-none">
                <SmartImage
                  src={item.image}
                  alt={item.name}
                  ratio={1.2}
                  sizes="120px"
                  className="h-28 w-24 rounded-2xl"
                  imgClassName="transition duration-700 group-hover:scale-110"
                />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/producto/${item.slug}`} className="font-display text-lg text-stone-900 hover:text-rose-900">
                    {item.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => remove(item.productId)}
                    className="text-sm text-stone-400 hover:text-rose-700"
                    aria-label="Eliminar"
                  >
                    ✕
                  </button>
                </div>
                <span className="mt-1 w-fit rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                  A cotizar
                </span>
                <input
                  value={item.notes}
                  onChange={(e) => update(item.productId, { notes: e.target.value })}
                  placeholder="Preferencias: colores, tamaño, extras..."
                  className="input mt-2 py-2"
                />
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <span className="text-stone-500">Cantidad:</span>
                  <div className="flex items-center rounded-full ring-1 ring-rose-200">
                    <button
                      type="button"
                      onClick={() => update(item.productId, { quantity: Math.max(1, item.quantity - 1) })}
                      className="px-3 py-1 text-rose-900"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => update(item.productId, { quantity: item.quantity + 1 })}
                      className="px-3 py-1 text-rose-900"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <Link href="/catalogo" className="inline-block text-sm font-medium text-rose-800 hover:underline">
            + Agregar más productos
          </Link>
        </div>

        {/* Datos */}
        <div className="lg:col-span-2">
          <div className="animate-fade-up delay-2 sticky top-24 space-y-4 rounded-3xl bg-white p-6 shadow-xl shadow-rose-900/5 ring-1 ring-rose-100">
            <h2 className="font-display text-2xl text-rose-950">Tus datos</h2>
            <div>
              <label className="label">Nombre completo *</label>
              <input name="customerName" required className="input" placeholder="Tu nombre" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Teléfono / WhatsApp *</label>
                <input name="phone" required className="input" placeholder="5555-5555" />
              </div>
              <div>
                <label className="label">Correo</label>
                <input name="email" type="email" className="input" placeholder="opcional" />
              </div>
            </div>

            <div>
              <label className="label">Tipo de entrega</label>
              <div className="grid grid-cols-2 gap-2">
                {(["domicilio", "recoger"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setDeliveryType(t)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium ring-1 transition ${
                      deliveryType === t ? "bg-rose-900 text-white ring-rose-900" : "bg-white text-stone-700 ring-rose-200"
                    }`}
                  >
                    {t === "domicilio" ? "🚚 A domicilio" : "🏪 Recoger"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Fecha de entrega</label>
              <input name="deliveryDate" type="date" min={today} className="input" />
            </div>

            {deliveryType === "domicilio" && (
              <>
                <div>
                  <label className="label">Dirección de entrega</label>
                  <textarea name="address" rows={2} className="input" placeholder="Dirección, zona, municipio" />
                </div>
                <div>
                  <label className="label">¿Quién recibe?</label>
                  <input name="recipientName" className="input" placeholder="Nombre de quien recibe" />
                </div>
              </>
            )}

            <div>
              <label className="label">Mensaje para la tarjeta 💌</label>
              <textarea name="cardMessage" rows={2} className="input" placeholder="Feliz cumpleaños, mi amor..." />
            </div>
            <div>
              <label className="label">Notas adicionales</label>
              <textarea name="notes" rows={2} className="input" placeholder="Horario, referencias, ideas..." />
            </div>

            {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}

            <button type="submit" disabled={sending} className="btn-primary w-full">
              {sending ? "Enviando…" : "Enviar solicitud de cotización"}
            </button>
            <p className="text-center text-xs text-stone-400">
              Sin compromiso. Te contactaremos con el precio final.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

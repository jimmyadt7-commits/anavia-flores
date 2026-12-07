import Link from "next/link";
import { notFound } from "next/navigation";
import { SmartImage } from "@/components/smart-image";
import { ORDER_STATUSES, formatQ, whatsappLink } from "@/lib/config";
import { getOrderByCode } from "@/lib/queries";

export const dynamic = "force-dynamic";

const FLOW = ["nuevo", "cotizado", "confirmado", "entregado"];

export default async function PedidoPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ nuevo?: string }>;
}) {
  const { code } = await params;
  const { nuevo } = await searchParams;
  const data = await getOrderByCode(code.toUpperCase());
  if (!data) notFound();
  const { order, items } = data;
  const st = ORDER_STATUSES[order.status] ?? ORDER_STATUSES.nuevo;
  const stepIndex = FLOW.indexOf(order.status);

  const waMsg =
    order.status === "cotizado"
      ? `¡Hola Anavia Flores! Quiero confirmar mi pedido ${order.code} por ${formatQ(order.quotedTotal)}.`
      : `¡Hola Anavia Flores! Les escribo por mi pedido ${order.code}.`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {nuevo && (
        <div className="animate-zoom-in mb-8 rounded-3xl bg-emerald-50 p-6 text-center ring-1 ring-emerald-200">
          <p className="animate-float text-5xl">🌸</p>
          <h1 className="font-display mt-2 text-3xl text-emerald-900">¡Solicitud enviada!</h1>
          <p className="mt-2 text-emerald-800">
            Guarda tu código <strong>{order.code}</strong> para dar seguimiento. Pronto te enviaremos tu cotización.
          </p>
        </div>
      )}

      <div className="animate-fade-up delay-1 rounded-3xl bg-white p-6 shadow-xl shadow-rose-900/5 ring-1 ring-rose-100 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-400">Pedido</p>
            <p className="font-display text-3xl text-rose-950">{order.code}</p>
            <p className="text-sm text-stone-500">
              {order.createdAt.toLocaleDateString("es-GT", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${st.color}`}>{st.label}</span>
        </div>

        {order.status !== "cancelado" && (
          <div className="mt-8 flex items-center">
            {FLOW.map((s, i) => (
              <div key={s} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`grid h-9 w-9 place-items-center rounded-full text-sm font-bold transition duration-500 ${i === stepIndex ? "ring-4 ring-rose-200 animate-pulse" : ""} ${
                      i <= stepIndex ? "bg-rose-900 text-white" : "bg-rose-100 text-rose-300"
                    }`}
                  >
                    {i < stepIndex ? "✓" : i + 1}
                  </div>
                  <span className="mt-1 text-[11px] text-stone-500">{ORDER_STATUSES[s].label}</span>
                </div>
                {i < FLOW.length - 1 && (
                  <div className={`mx-1 mb-5 h-0.5 flex-1 ${i < stepIndex ? "bg-rose-900" : "bg-rose-100"}`} />
                )}
              </div>
            ))}
          </div>
        )}
        <p className="mt-6 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-900">{st.description}</p>

        <h2 className="font-display mt-8 text-xl text-rose-950">Productos</h2>
        <div className="mt-3 divide-y divide-rose-50">
          {items.map((it) => (
            <div key={it.id} className="flex items-center gap-4 py-3">
              {it.productImage && (
                <SmartImage src={it.productImage} alt={it.productName} ratio={1.2} sizes="80px" className="h-20 w-16 flex-none rounded-xl" />
              )}
              <div className="flex-1">
                <p className="font-medium text-stone-800">
                  {it.quantity} × {it.productName}
                </p>
                {it.notes && <p className="text-sm text-stone-500">{it.notes}</p>}
              </div>
              <p className="text-right text-sm font-semibold">
                {it.unitPrice ? (
                  <>
                    {formatQ(parseFloat(it.unitPrice) * it.quantity)}
                    <span className="block text-xs font-normal text-stone-400">{formatQ(it.unitPrice)} c/u</span>
                  </>
                ) : (
                  <span className="text-amber-700">A cotizar</span>
                )}
              </p>
            </div>
          ))}
        </div>

        {order.quotedTotal && (
          <div className="mt-4 space-y-1 border-t border-rose-100 pt-4 text-sm">
            {order.deliveryType === "domicilio" && (
              <div className="flex justify-between text-stone-600">
                <span>Envío</span>
                <span>{order.deliveryFee ? formatQ(order.deliveryFee) : "Incluido"}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-rose-950">
              <span>Total cotizado</span>
              <span>{formatQ(order.quotedTotal)}</span>
            </div>
          </div>
        )}

        {order.adminNotes && (
          <div className="mt-6 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <p className="font-semibold">Nota de Anavia Flores:</p>
            <p className="whitespace-pre-line">{order.adminNotes}</p>
          </div>
        )}

        <div className="mt-8 grid gap-3 text-sm text-stone-600 sm:grid-cols-2">
          <div className="rounded-2xl bg-stone-50 p-4">
            <p className="text-xs uppercase tracking-widest text-stone-400">Entrega</p>
            <p className="mt-1">{order.deliveryType === "domicilio" ? "🚚 A domicilio" : "🏪 Recoger en tienda"}</p>
            {order.deliveryDate && <p>📅 {order.deliveryDate}</p>}
            {order.address && <p>📍 {order.address}</p>}
            {order.recipientName && <p>👤 Recibe: {order.recipientName}</p>}
          </div>
          <div className="rounded-2xl bg-stone-50 p-4">
            <p className="text-xs uppercase tracking-widest text-stone-400">Tarjeta</p>
            <p className="mt-1 italic">{order.cardMessage || "Sin mensaje"}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink(waMsg)} target="_blank" rel="noreferrer" className="btn-primary bg-emerald-600 hover:bg-emerald-500">
            💬 {order.status === "cotizado" ? "Confirmar por WhatsApp" : "Escribir por WhatsApp"}
          </a>
          <Link href="/catalogo" className="btn-outline">
            Seguir viendo flores
          </Link>
        </div>
      </div>
    </div>
  );
}

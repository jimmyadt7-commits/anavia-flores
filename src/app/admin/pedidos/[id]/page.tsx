import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { SmartImage } from "@/components/smart-image";
import { isAdmin } from "@/lib/auth";
import { ORDER_STATUSES, formatQ, whatsappLink } from "@/lib/config";
import { getOrderById } from "@/lib/queries";
import { deleteOrderAction, updateOrderAction } from "../../actions";

export const dynamic = "force-dynamic";

function waToCustomer(phone: string, msg: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 8) digits = `502${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}

export default async function AdminOrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin/login");
  const { id } = await params;
  const { ok } = await searchParams;
  const data = await getOrderById(Number(id));
  if (!data) notFound();
  const { order, items } = data;

  const quoteLines = items
    .map((i) => `• ${i.quantity} × ${i.productName}${i.unitPrice ? ` — ${formatQ(parseFloat(i.unitPrice) * i.quantity)}` : ""}`)
    .join("\n");
  const customerMsg = order.quotedTotal
    ? `¡Hola ${order.customerName}! 🌸 Te compartimos la cotización de tu pedido ${order.code} en Anavia Flores:\n\n${quoteLines}${
        order.deliveryFee ? `\n• Envío — ${formatQ(order.deliveryFee)}` : ""
      }\n\nTotal: ${formatQ(order.quotedTotal)}\n\n¿Deseas confirmar tu pedido?`
    : `¡Hola ${order.customerName}! 🌸 Recibimos tu solicitud ${order.code} en Anavia Flores. En breve te enviamos la cotización.`;

  return (
    <AdminShell active="pedidos">
      <Link href="/admin" className="text-sm text-stone-500 hover:text-rose-800">← Volver a pedidos</Link>
      <div className="mt-3 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-rose-950">Pedido {order.code}</h1>
          <p className="text-sm text-stone-500">Recibido el {order.createdAt.toLocaleString("es-GT")}</p>
        </div>
        <div className="flex gap-2">
          <a href={waToCustomer(order.phone, customerMsg)} target="_blank" rel="noreferrer" className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500">
            💬 Enviar cotización por WhatsApp
          </a>
          <Link href={`/pedido/${order.code}`} target="_blank" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-rose-900 ring-1 ring-rose-200">
            Vista cliente ↗
          </Link>
        </div>
      </div>

      {ok && <p className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">✓ Cambios guardados</p>}

      <div className="grid gap-6 lg:grid-cols-3">
        <form action={updateOrderAction} className="space-y-6 lg:col-span-2">
          <input type="hidden" name="orderId" value={order.id} />
          <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
            <h2 className="mb-4 font-semibold text-stone-900">Productos y precios (Q por unidad)</h2>
            <div className="divide-y divide-stone-100">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-4 py-3">
                  {it.productImage && (
                    <SmartImage src={it.productImage} alt={it.productName} ratio={1.2} sizes="80px" className="h-16 w-14 flex-none rounded-lg" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium">{it.quantity} × {it.productName}</p>
                    {it.notes && <p className="text-sm text-stone-500">“{it.notes}”</p>}
                  </div>
                  <div className="w-36">
                    <div className="flex items-center rounded-xl ring-1 ring-stone-300 focus-within:ring-2 focus-within:ring-rose-400">
                      <span className="pl-3 text-sm text-stone-400">Q</span>
                      <input
                        name={`price_${it.id}`}
                        defaultValue={it.unitPrice ?? ""}
                        inputMode="decimal"
                        placeholder="0.00"
                        className="w-full bg-transparent px-2 py-2 text-right text-sm outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-end gap-4 border-t border-stone-100 pt-4">
              <label className="text-sm text-stone-600">Costo de envío</label>
              <div className="flex w-36 items-center rounded-xl ring-1 ring-stone-300">
                <span className="pl-3 text-sm text-stone-400">Q</span>
                <input
                  name="deliveryFee"
                  defaultValue={order.deliveryFee ?? ""}
                  inputMode="decimal"
                  placeholder="0.00"
                  className="w-full bg-transparent px-2 py-2 text-right text-sm outline-none"
                />
              </div>
            </div>
            <div className="mt-3 flex justify-end text-lg font-bold text-rose-950">
              Total: {formatQ(order.quotedTotal) ?? <span className="ml-2 text-amber-700">pendiente</span>}
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Estado</label>
                <select name="status" defaultValue={order.status} className="input">
                  {Object.entries(ORDER_STATUSES).map(([k, s]) => (
                    <option key={k} value={k}>{s.label}</option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-stone-400">Al poner todos los precios, pasa a “Cotizado” automáticamente.</p>
              </div>
              <div>
                <label className="label">Nota visible para el cliente</label>
                <textarea name="adminNotes" defaultValue={order.adminNotes} rows={3} className="input" placeholder="Ej: Precio válido por 3 días. Anticipo del 50%." />
              </div>
            </div>
            <button className="btn-primary mt-4">Guardar cotización</button>
          </div>
        </form>

        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-5 text-sm ring-1 ring-stone-200">
            <h2 className="mb-3 font-semibold text-stone-900">Cliente</h2>
            <p className="font-medium">{order.customerName}</p>
            <p>📞 {order.phone}</p>
            {order.email && <p>✉️ {order.email}</p>}
          </div>
          <div className="rounded-2xl bg-white p-5 text-sm ring-1 ring-stone-200">
            <h2 className="mb-3 font-semibold text-stone-900">Entrega</h2>
            <p>{order.deliveryType === "domicilio" ? "🚚 A domicilio" : "🏪 Recoger en tienda"}</p>
            <p>📅 {order.deliveryDate || "Sin fecha"}</p>
            {order.address && <p>📍 {order.address}</p>}
            {order.recipientName && <p>👤 {order.recipientName}</p>}
          </div>
          <div className="rounded-2xl bg-white p-5 text-sm ring-1 ring-stone-200">
            <h2 className="mb-3 font-semibold text-stone-900">Tarjeta y notas</h2>
            <p className="italic">💌 {order.cardMessage || "Sin mensaje"}</p>
            {order.notes && <p className="mt-2 text-stone-600">📝 {order.notes}</p>}
          </div>
          <form action={deleteOrderAction}>
            <input type="hidden" name="orderId" value={order.id} />
            <button className="w-full rounded-full px-4 py-2 text-sm text-rose-700 ring-1 ring-rose-200 hover:bg-rose-50">
              Eliminar pedido
            </button>
          </form>
        </div>
      </div>
    </AdminShell>
  );
}

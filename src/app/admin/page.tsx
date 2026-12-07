import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { isAdmin } from "@/lib/auth";
import { ORDER_STATUSES, formatQ } from "@/lib/config";
import { getOrders } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const { estado } = await searchParams;
  const all = await getOrders();
  const orders = estado ? all.filter((o) => o.status === estado) : all;
  const counts = Object.fromEntries(Object.keys(ORDER_STATUSES).map((s) => [s, all.filter((o) => o.status === s).length]));

  return (
    <AdminShell active="pedidos">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-rose-950">Pedidos y cotizaciones</h1>
          <p className="text-sm text-stone-500">{all.length} solicitudes en total</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {Object.entries(ORDER_STATUSES).map(([key, s]) => (
          <Link
            key={key}
            href={estado === key ? "/admin" : `/admin?estado=${key}`}
            className={`rounded-2xl bg-white p-4 ring-1 transition ${
              estado === key ? "ring-2 ring-rose-900" : "ring-stone-200 hover:ring-rose-300"
            }`}
          >
            <p className="text-2xl font-bold text-stone-900">{counts[key]}</p>
            <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${s.color}`}>{s.label}</span>
          </Link>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200">
        {orders.length === 0 ? (
          <p className="p-10 text-center text-stone-500">No hay pedidos {estado ? "con este estado" : "todavía"}.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 text-left text-xs uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="px-4 py-3">Código</th>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Entrega</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3 text-right">Total</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {orders.map((o) => {
                  const s = ORDER_STATUSES[o.status] ?? ORDER_STATUSES.nuevo;
                  return (
                    <tr key={o.id} className="hover:bg-rose-50/40">
                      <td className="px-4 py-3">
                        <p className="font-mono font-semibold text-rose-900">{o.code}</p>
                        <p className="text-xs text-stone-400">{o.createdAt.toLocaleString("es-GT")}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium">{o.customerName}</p>
                        <p className="text-xs text-stone-500">{o.phone}</p>
                      </td>
                      <td className="px-4 py-3 text-stone-600">
                        {o.deliveryType === "domicilio" ? "🚚" : "🏪"} {o.deliveryDate || "Sin fecha"}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${s.color}`}>{s.label}</span>
                      </td>
                      <td className="px-4 py-3 text-right font-semibold">
                        {formatQ(o.quotedTotal) ?? <span className="text-amber-700">Por cotizar</span>}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link href={`/admin/pedidos/${o.id}`} className="rounded-full bg-rose-900 px-3 py-1.5 text-xs font-semibold text-white">
                          Gestionar
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { SmartImage } from "@/components/smart-image";
import { isAdmin } from "@/lib/auth";
import { CATEGORIES, categoryName } from "@/lib/config";
import { getProducts } from "@/lib/queries";
import type { Product } from "@/db/schema";
import { deleteProductAction, saveProductAction, toggleProductAction } from "../actions";

export const dynamic = "force-dynamic";

function ProductForm({ product }: { product?: Product }) {
  return (
    <form action={saveProductAction} className="grid gap-3 sm:grid-cols-2">
      {product && <input type="hidden" name="id" value={product.id} />}
      <div>
        <label className="label">Nombre *</label>
        <input name="name" required defaultValue={product?.name} className="input" />
      </div>
      <div>
        <label className="label">Categoría</label>
        <select name="category" defaultValue={product?.category ?? "ramos"} className="input">
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label">URL de imagen *</label>
        <input name="image" required defaultValue={product?.image} className="input" placeholder="https://..." />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Descripción</label>
        <textarea name="description" rows={2} defaultValue={product?.description} className="input" />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Detalles (separados por ·)</label>
        <input name="details" defaultValue={product?.details} className="input" placeholder="12 rosas · Papel a elegir" />
      </div>
      <div>
        <label className="label">Orden</label>
        <input name="sortOrder" type="number" defaultValue={product?.sortOrder ?? 0} className="input" />
      </div>
      <div className="flex items-end gap-5 pb-2 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="featured" defaultChecked={product?.featured} /> Destacado
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="active" defaultChecked={product?.active ?? true} /> Visible
        </label>
      </div>
      <div className="sm:col-span-2">
        <button className="btn-primary">{product ? "Guardar cambios" : "Agregar producto"}</button>
      </div>
    </form>
  );
}

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ editar?: string; ok?: string; error?: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin/login");
  const { editar, ok, error } = await searchParams;
  const products = await getProducts({ includeInactive: true });
  const editing = editar ? products.find((p) => p.id === Number(editar)) : undefined;

  return (
    <AdminShell active="productos">
      <h1 className="font-display mb-6 text-3xl text-rose-950">Catálogo de productos</h1>
      {ok && <p className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">✓ Producto guardado</p>}
      {error && <p className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">Nombre e imagen son obligatorios</p>}

      <details open={!!editing} className="mb-8 rounded-2xl bg-white p-5 ring-1 ring-stone-200">
        <summary className="cursor-pointer font-semibold text-rose-900">
          {editing ? `✏️ Editando: ${editing.name}` : "➕ Agregar nuevo producto"}
        </summary>
        <div className="mt-4">
          <ProductForm key={editing?.id ?? "new"} product={editing} />
          {editing && (
            <Link href="/admin/productos" className="mt-3 inline-block text-sm text-stone-500 hover:underline">
              Cancelar edición
            </Link>
          )}
        </div>
      </details>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className={`flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-stone-200 ${!p.active ? "opacity-50" : ""}`}>
            <SmartImage src={p.image} alt={p.name} ratio={1.2} sizes="100px" className="h-24 w-20 flex-none rounded-xl" />
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="truncate font-medium">{p.name}</p>
              <p className="text-xs text-stone-500">
                {categoryName(p.category)} {p.featured && "· ⭐ Destacado"} {!p.active && "· Oculto"}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                <Link href={`/admin/productos?editar=${p.id}`} className="rounded-full bg-stone-100 px-3 py-1 text-xs hover:bg-stone-200">
                  Editar
                </Link>
                <form action={toggleProductAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <button className="rounded-full bg-stone-100 px-3 py-1 text-xs hover:bg-stone-200">
                    {p.active ? "Ocultar" : "Mostrar"}
                  </button>
                </form>
                <form action={deleteProductAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <button className="rounded-full px-3 py-1 text-xs text-rose-700 hover:bg-rose-50">Eliminar</button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}

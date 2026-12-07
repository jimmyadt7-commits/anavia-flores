"use server";

import { getDb } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { ADMIN_COOKIE, adminPassword, adminToken, isAdmin } from "@/lib/auth";
import { ensureDb } from "@/lib/ensure-db";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
  await ensureDb();
  return getDb();
}

export async function loginAction(_prev: { error?: string } | undefined, formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (password !== adminPassword()) {
    return { error: "Contraseña incorrecta" };
  }
  const store = await cookies();
  store.set(ADMIN_COOKIE, adminToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

function parseMoney(v: FormDataEntryValue | null): string | null {
  const s = String(v ?? "").trim().replace(",", ".");
  if (!s) return null;
  const n = parseFloat(s);
  if (Number.isNaN(n) || n < 0) return null;
  return n.toFixed(2);
}

export async function updateOrderAction(formData: FormData) {
  const db = await requireAdmin();
  const id = Number(formData.get("orderId"));
  if (!id) return;

  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, id));
  let subtotal = 0;
  let allPriced = items.length > 0;
  for (const item of items) {
    const price = parseMoney(formData.get(`price_${item.id}`));
    await db.update(orderItems).set({ unitPrice: price }).where(eq(orderItems.id, item.id));
    if (price === null) allPriced = false;
    else subtotal += parseFloat(price) * item.quantity;
  }
  const deliveryFee = parseMoney(formData.get("deliveryFee"));
  const total = allPriced ? (subtotal + (deliveryFee ? parseFloat(deliveryFee) : 0)).toFixed(2) : null;

  let status = String(formData.get("status") ?? "nuevo");
  if (status === "nuevo" && total !== null) status = "cotizado";

  await db
    .update(orders)
    .set({
      status,
      deliveryFee,
      quotedTotal: total,
      adminNotes: String(formData.get("adminNotes") ?? ""),
      updatedAt: new Date(),
    })
    .where(eq(orders.id, id));

  revalidatePath("/admin");
  revalidatePath(`/admin/pedidos/${id}`);
  redirect(`/admin/pedidos/${id}?ok=1`);
}

export async function deleteOrderAction(formData: FormData) {
  const db = await requireAdmin();
  const id = Number(formData.get("orderId"));
  if (id) await db.delete(orders).where(eq(orders.id, id));
  revalidatePath("/admin");
  redirect("/admin");
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function saveProductAction(formData: FormData) {
  const db = await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const name = String(formData.get("name") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const category = String(formData.get("category") ?? "ramos");
  if (!name || !image) redirect(`/admin/productos?error=1`);

  const data = {
    name,
    image,
    category,
    description: String(formData.get("description") ?? ""),
    details: String(formData.get("details") ?? ""),
    featured: formData.get("featured") === "on",
    active: formData.get("active") === "on",
    sortOrder: Number(formData.get("sortOrder") || 0),
  };

  if (id) {
    await db.update(products).set(data).where(eq(products.id, id));
  } else {
    let slug = slugify(name) || `producto-${Date.now()}`;
    const [exists] = await db.select({ id: products.id }).from(products).where(eq(products.slug, slug));
    if (exists) slug = `${slug}-${Date.now().toString(36)}`;
    await db.insert(products).values({ ...data, slug });
  }
  revalidatePath("/", "layout");
  redirect("/admin/productos?ok=1");
}

export async function toggleProductAction(formData: FormData) {
  const db = await requireAdmin();
  const id = Number(formData.get("id"));
  const [p] = await db.select().from(products).where(eq(products.id, id));
  if (p) await db.update(products).set({ active: !p.active }).where(eq(products.id, id));
  revalidatePath("/", "layout");
  redirect("/admin/productos");
}

export async function deleteProductAction(formData: FormData) {
  const db = await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await db.delete(products).where(eq(products.id, id));
  revalidatePath("/", "layout");
  redirect("/admin/productos");
}

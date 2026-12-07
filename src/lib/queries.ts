import { getDb } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { and, asc, desc, eq, like, or } from "drizzle-orm";
import { ensureDb } from "./ensure-db";

export async function getProducts(opts: { category?: string; q?: string; includeInactive?: boolean } = {}) {
  await ensureDb();
  const db = getDb();
  const conds = [];
  if (!opts.includeInactive) conds.push(eq(products.active, true));
  if (opts.category) conds.push(eq(products.category, opts.category));
  if (opts.q) {
    const term = `%${opts.q}%`;
    conds.push(or(like(products.name, term), like(products.description, term))!);
  }
  return db
    .select()
    .from(products)
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(asc(products.sortOrder), asc(products.id));
}

export async function getFeaturedProducts() {
  await ensureDb();
  const db = getDb();
  return db
    .select()
    .from(products)
    .where(and(eq(products.active, true), eq(products.featured, true)))
    .orderBy(asc(products.sortOrder))
    .limit(8);
}

export async function getProductBySlug(slug: string) {
  await ensureDb();
  const db = getDb();
  const [p] = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return p ?? null;
}

export async function getOrderByCode(code: string) {
  await ensureDb();
  const db = getDb();
  const [order] = await db.select().from(orders).where(eq(orders.code, code)).limit(1);
  if (!order) return null;
  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id))
    .orderBy(asc(orderItems.id));
  return { order, items };
}

export async function getOrders(status?: string) {
  await ensureDb();
  const db = getDb();
  return db
    .select()
    .from(orders)
    .where(status ? eq(orders.status, status) : undefined)
    .orderBy(desc(orders.createdAt));
}

export async function getOrderById(id: number) {
  await ensureDb();
  const db = getDb();
  const [order] = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  if (!order) return null;
  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id))
    .orderBy(asc(orderItems.id));
  return { order, items };
}

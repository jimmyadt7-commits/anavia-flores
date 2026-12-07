import { getDb } from "@/db";
import { products } from "@/db/schema";
import { SEED_PRODUCTS } from "./seed-data";

export async function ensureDb() {
  const db = getDb();
  const [firstProduct] = await db.select({ id: products.id }).from(products).limit(1);
  if (firstProduct) return;

  await db
    .insert(products)
    .values(SEED_PRODUCTS.map((product, sortOrder) => ({ ...product, sortOrder })))
    .onConflictDoNothing();
}

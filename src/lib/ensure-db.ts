import { getDb } from "@/db";
import { products } from "@/db/schema";
import { SEED_PRODUCTS } from "./seed-data";

export async function ensureDb() {
  const db = getDb();
  const [firstProduct] = await db.select({ id: products.id }).from(products).limit(1);
  if (firstProduct) return;

  for (let offset = 0; offset < SEED_PRODUCTS.length; offset += 8) {
    const batch = SEED_PRODUCTS.slice(offset, offset + 8);
    await db
      .insert(products)
      .values(batch.map((product, index) => ({ ...product, sortOrder: offset + index })))
      .onConflictDoNothing();
  }
}

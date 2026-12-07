import { pool } from "@/db";
import { SEED_PRODUCTS } from "./seed-data";

const g = globalThis as typeof globalThis & { __anaviaEnsure?: Promise<void> };

async function run() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id serial PRIMARY KEY,
      slug text NOT NULL UNIQUE,
      name text NOT NULL,
      description text NOT NULL DEFAULT '',
      category text NOT NULL,
      image text NOT NULL,
      details text NOT NULL DEFAULT '',
      featured boolean NOT NULL DEFAULT false,
      active boolean NOT NULL DEFAULT true,
      sort_order integer NOT NULL DEFAULT 0,
      created_at timestamp NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS orders (
      id serial PRIMARY KEY,
      code text NOT NULL UNIQUE,
      customer_name text NOT NULL,
      phone text NOT NULL,
      email text NOT NULL DEFAULT '',
      delivery_type text NOT NULL DEFAULT 'domicilio',
      delivery_date text NOT NULL DEFAULT '',
      address text NOT NULL DEFAULT '',
      recipient_name text NOT NULL DEFAULT '',
      card_message text NOT NULL DEFAULT '',
      notes text NOT NULL DEFAULT '',
      status text NOT NULL DEFAULT 'nuevo',
      delivery_fee numeric(10,2),
      quoted_total numeric(10,2),
      admin_notes text NOT NULL DEFAULT '',
      created_at timestamp NOT NULL DEFAULT now(),
      updated_at timestamp NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS order_items (
      id serial PRIMARY KEY,
      order_id integer NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id integer,
      product_name text NOT NULL,
      product_image text NOT NULL DEFAULT '',
      quantity integer NOT NULL DEFAULT 1,
      notes text NOT NULL DEFAULT '',
      unit_price numeric(10,2)
    );
  `);

  const { rows } = await pool.query<{ c: string }>("SELECT count(*)::text AS c FROM products");
  if (rows[0]?.c === "0") {
    let i = 0;
    for (const p of SEED_PRODUCTS) {
      await pool.query(
        `INSERT INTO products (slug, name, description, category, image, details, featured, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (slug) DO NOTHING`,
        [p.slug, p.name, p.description, p.category, p.image, p.details, p.featured, i++],
      );
    }
  }
}

export function ensureDb() {
  if (!g.__anaviaEnsure) {
    g.__anaviaEnsure = run().catch((e) => {
      g.__anaviaEnsure = undefined;
      throw e;
    });
  }
  return g.__anaviaEnsure;
}

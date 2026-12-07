import {
  boolean,
  integer,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  category: text("category").notNull(),
  image: text("image").notNull(),
  details: text("details").notNull().default(""),
  featured: boolean("featured").notNull().default(false),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  deliveryType: text("delivery_type").notNull().default("domicilio"),
  deliveryDate: text("delivery_date").notNull().default(""),
  address: text("address").notNull().default(""),
  recipientName: text("recipient_name").notNull().default(""),
  cardMessage: text("card_message").notNull().default(""),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("nuevo"),
  deliveryFee: numeric("delivery_fee", { precision: 10, scale: 2 }),
  quotedTotal: numeric("quoted_total", { precision: 10, scale: 2 }),
  adminNotes: text("admin_notes").notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: integer("product_id"),
  productName: text("product_name").notNull(),
  productImage: text("product_image").notNull().default(""),
  quantity: integer("quantity").notNull().default(1),
  notes: text("notes").notNull().default(""),
  unitPrice: numeric("unit_price", { precision: 10, scale: 2 }),
});

export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;

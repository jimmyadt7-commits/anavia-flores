import { getDb } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { ensureDb } from "@/lib/ensure-db";
import { inArray } from "drizzle-orm";

export const dynamic = "force-dynamic";

type IncomingItem = { productId: number; quantity: number; notes?: string };
type RequestBody = {
  customerName?: unknown;
  phone?: unknown;
  items?: unknown;
  deliveryType?: unknown;
  deliveryDate?: unknown;
  address?: unknown;
  recipientName?: unknown;
  cardMessage?: unknown;
  email?: unknown;
  notes?: unknown;
};

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `AF-${s}`;
}

const str = (v: unknown, max = 1000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  try {
    await ensureDb();
    const db = getDb();
    const body = (await req.json()) as RequestBody;

    const customerName = str(body.customerName, 120);
    const phone = str(body.phone, 40);
    if (!customerName || !phone) {
      return Response.json({ error: "Nombre y teléfono son obligatorios." }, { status: 400 });
    }

    const rawItems: IncomingItem[] = Array.isArray(body.items) ? (body.items as IncomingItem[]) : [];
    const items = rawItems
      .map((i) => ({
        productId: Number(i.productId),
        quantity: Math.max(1, Math.min(999, Math.floor(Number(i.quantity) || 1))),
        notes: str(i.notes, 300),
      }))
      .filter((i) => Number.isInteger(i.productId) && i.productId > 0);

    if (items.length === 0) {
      return Response.json({ error: "Agrega al menos un producto a tu cotización." }, { status: 400 });
    }

    const found = await db
      .select()
      .from(products)
      .where(inArray(products.id, items.map((i) => i.productId)));
    const byId = new Map(found.map((p) => [p.id, p]));
    const valid = items.filter((i) => byId.has(i.productId));
    if (valid.length === 0) {
      return Response.json({ error: "Los productos seleccionados ya no están disponibles." }, { status: 400 });
    }

    const deliveryType = body.deliveryType === "recoger" ? "recoger" : "domicilio";

    const code = makeCode();
    const [order] = await db
      .insert(orders)
      .values({
        code,
        customerName,
        phone,
        email: str(body.email, 160),
        deliveryType,
        deliveryDate: str(body.deliveryDate, 40),
        address: deliveryType === "domicilio" ? str(body.address, 400) : "",
        recipientName: str(body.recipientName, 120),
        cardMessage: str(body.cardMessage, 500),
        notes: str(body.notes, 1000),
      })
      .returning();

    await db.insert(orderItems).values(
      valid.map((i) => {
        const p = byId.get(i.productId)!;
        return {
          orderId: order.id,
          productId: p.id,
          productName: p.name,
          productImage: p.image,
          quantity: i.quantity,
          notes: i.notes,
        };
      }),
    );

    return Response.json({ code: order.code });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "No pudimos registrar tu pedido. Intenta de nuevo." }, { status: 500 });
  }
}

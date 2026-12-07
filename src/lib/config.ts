export const BUSINESS = {
  name: "Anavia Flores",
  tagline: "Floristería en Guatemala",
  instagram: "https://www.instagram.com/anaviafloresgt/",
  instagramHandle: "@anaviafloresgt",
  // Cambia este número por el WhatsApp real del negocio (formato internacional sin +)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "50232777319",
  city: "Ciudad de Guatemala",
  currency: "Q",
};

export const CATEGORIES = [
  { slug: "ramos", name: "Ramos", emoji: "💐" },
  { slug: "cajas", name: "Cajas de Flores", emoji: "🎁" },
  { slug: "girasoles", name: "Girasoles", emoji: "🌻" },
  { slug: "tulipanes", name: "Tulipanes", emoji: "🌷" },
  { slug: "arreglos", name: "Arreglos", emoji: "🏺" },
  { slug: "bodas-eventos", name: "Bodas y Eventos", emoji: "💍" },
  { slug: "condolencias", name: "Condolencias", emoji: "🕊️" },
] as const;

export function categoryName(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export const ORDER_STATUSES: Record<
  string,
  { label: string; color: string; description: string }
> = {
  nuevo: {
    label: "Recibido",
    color: "bg-sky-100 text-sky-800",
    description: "Recibimos tu solicitud. Pronto te enviaremos la cotización.",
  },
  cotizado: {
    label: "Cotizado",
    color: "bg-amber-100 text-amber-800",
    description: "Tu cotización está lista. Revisa el detalle y confírmanos por WhatsApp.",
  },
  confirmado: {
    label: "Confirmado",
    color: "bg-emerald-100 text-emerald-800",
    description: "¡Pedido confirmado! Estamos preparando tus flores.",
  },
  entregado: {
    label: "Entregado",
    color: "bg-violet-100 text-violet-800",
    description: "Tu pedido fue entregado. ¡Gracias por elegirnos!",
  },
  cancelado: {
    label: "Cancelado",
    color: "bg-rose-100 text-rose-800",
    description: "Este pedido fue cancelado.",
  },
};

export function formatQ(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : parseFloat(value);
  if (Number.isNaN(n)) return null;
  return `Q${n.toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function whatsappLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

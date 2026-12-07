"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BUSINESS, CATEGORIES, whatsappLink } from "@/lib/config";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <footer className="mt-24 bg-rose-950 text-rose-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl">{BUSINESS.name}</p>
          <p className="mt-3 max-w-sm text-sm text-rose-200/80">
            Flores frescas, ramos, cajas y decoración floral para cada momento especial. Entregas en {BUSINESS.city} y
            alrededores.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-rose-300/30 px-4 py-2 text-sm hover:bg-rose-900"
            >
              Instagram {BUSINESS.instagramHandle}
            </a>
            <a
              href={whatsappLink("¡Hola Anavia Flores! Quiero información sobre sus arreglos.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-emerald-600 px-4 py-2 text-sm text-white hover:bg-emerald-500"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-rose-300">Catálogo</p>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/catalogo?categoria=${c.slug}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest text-rose-300">Ayuda</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cotizacion" className="hover:text-white">Solicitar cotización</Link></li>
            <li><Link href="/seguimiento" className="hover:text-white">Seguimiento de pedido</Link></li>
            <li><Link href="/admin" className="hover:text-white">Panel administrativo</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-rose-900 py-5 text-center text-xs text-rose-300/70">
        © {new Date().getFullYear()} {BUSINESS.name} · Precios sujetos a cotización según temporada y disponibilidad
      </div>
    </footer>
  );
}

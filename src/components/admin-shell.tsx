import Link from "next/link";
import type { ReactNode } from "react";
import { logoutAction } from "@/app/admin/actions";

export function AdminShell({ children, active }: { children: ReactNode; active: "pedidos" | "productos" }) {
  const tab = (key: string, href: string, label: string) => (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-medium ${
        active === key ? "bg-rose-900 text-white" : "text-stone-600 hover:bg-rose-50"
      }`}
    >
      {label}
    </Link>
  );
  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-rose-900 text-white">✿</span>
            <span className="font-display text-lg text-rose-950">Anavia · Admin</span>
          </Link>
          <nav className="flex items-center gap-1">
            {tab("pedidos", "/admin", "📋 Pedidos")}
            {tab("productos", "/admin/productos", "🌹 Productos")}
            <Link href="/" className="rounded-full px-4 py-2 text-sm text-stone-600 hover:bg-rose-50">
              Ver tienda ↗
            </Link>
            <form action={logoutAction}>
              <button className="rounded-full px-4 py-2 text-sm text-stone-500 hover:text-rose-700">Salir</button>
            </form>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./cart-provider";
import { BUSINESS } from "@/lib/config";

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/catalogo?categoria=bodas-eventos", label: "Eventos" },
  { href: "/seguimiento", label: "Mi pedido" },
];

export function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const prevCount = useRef(count);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (count > prevCount.current) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setBump(true);
      const t = setTimeout(() => setBump(false), 500);
      prevCount.current = count;
      return () => clearTimeout(t);
    }
    prevCount.current = count;
  }, [count]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-500 ${
        scrolled ? "border-rose-100 bg-[#fffaf7]/85 shadow-lg shadow-rose-900/5" : "border-transparent bg-[#fffaf7]/60"
      }`}
    >
      <div className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-500 ${scrolled ? "h-14" : "h-20"}`}>
        <Link href="/" className="group flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-rose-900 text-lg text-rose-50 transition duration-700 group-hover:rotate-[360deg]">✿</span>
          <span className="leading-tight">
            <span className="font-display block text-xl font-semibold tracking-wide text-rose-950">{BUSINESS.name}</span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-rose-700/70">Guatemala</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-stone-700 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="group relative py-1 transition hover:text-rose-800">
              {n.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-px bg-rose-700 transition-all duration-300 group-hover:w-full ${
                  pathname === n.href ? "w-full" : "w-0"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cotizacion"
            className={`relative flex items-center gap-2 rounded-full bg-rose-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-rose-800 hover:shadow-lg ${bump ? "animate-pop" : ""}`}
          >
            <span aria-hidden>🛍️</span>
            <span className="hidden sm:inline">Mi cotización</span>
            {count > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-bold text-rose-900">
                {count}
              </span>
            )}
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-full p-2 text-rose-900 md:hidden"
            aria-label="Menú"
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <nav className="animate-fade-in border-t border-rose-100 bg-[#fffaf7] px-4 py-3 md:hidden">
          {NAV.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              style={{ animationDelay: `${i * 60}ms` }}
              className="animate-fade-up block py-2 text-stone-700"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

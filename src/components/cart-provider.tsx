"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
  productId: number;
  slug: string;
  name: string;
  image: string;
  quantity: number;
  notes: string;
};

type CartCtx = {
  items: CartItem[];
  count: number;
  ready: boolean;
  add: (item: Omit<CartItem, "quantity" | "notes"> & { quantity?: number; notes?: string }) => void;
  update: (productId: number, patch: Partial<Pick<CartItem, "quantity" | "notes">>) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "anavia_cotizacion_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const add: CartCtx["add"] = useCallback((item) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.productId === item.productId);
      if (existing) {
        return prev.map((p) =>
          p.productId === item.productId
            ? { ...p, quantity: p.quantity + (item.quantity ?? 1), notes: item.notes || p.notes }
            : p,
        );
      }
      return [...prev, { ...item, quantity: item.quantity ?? 1, notes: item.notes ?? "" }];
    });
  }, []);

  const update: CartCtx["update"] = useCallback((productId, patch) => {
    setItems((prev) => prev.map((p) => (p.productId === productId ? { ...p, ...patch } : p)));
  }, []);

  const remove = useCallback((productId: number) => {
    setItems((prev) => prev.filter((p) => p.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, count: items.reduce((s, i) => s + i.quantity, 0), ready, add, update, remove, clear }),
    [items, ready, add, update, remove, clear],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

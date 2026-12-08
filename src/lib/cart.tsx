import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { site } from "@/config/site";
import { brl } from "@/lib/menu";

export type CartItem = { key: string; name: string; details: string; unitPrice: number; qty: number };

export function cartSubtotal(items: CartItem[]) {
  return Math.round(items.reduce((s, i) => s + i.unitPrice * i.qty, 0) * 100) / 100;
}

export function whatsappMessage(items: CartItem[], name: string, mode: string, note: string) {
  const lines = items.map(
    (i) => `• ${i.qty}x ${i.name}${i.details ? ` (${i.details})` : ""} — ${brl(i.unitPrice * i.qty)}`,
  );
  const out = [`Olá, ${site.name}! Quero fazer um pedido:`, "", ...lines, "", `Subtotal: ${brl(cartSubtotal(items))}`, `Modo: ${mode}`];
  if (name.trim()) out.push(`Nome: ${name.trim()}`);
  if (note.trim()) out.push(`Obs.: ${note.trim()}`);
  return out.join("\n");
}

type Ctx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<CartItem, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  lastAdded: number;
};

const CartContext = createContext<Ctx | null>(null);
const STORAGE = "bendita-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [lastAdded, setLastAdded] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE, JSON.stringify(items));
  }, [items, loaded]);

  const value = useMemo<Ctx>(
    () => ({
      items,
      open,
      setOpen,
      lastAdded,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: cartSubtotal(items),
      add: (item, qty = 1) => {
        const key = `${item.name}|${item.details}|${item.unitPrice}`;
        setItems((prev) => {
          const found = prev.find((p) => p.key === key);
          if (found) return prev.map((p) => (p.key === key ? { ...p, qty: p.qty + qty } : p));
          return [...prev, { ...item, key, qty }];
        });
        setLastAdded(Date.now());
      },
      setQty: (key, qty) =>
        setItems((prev) => (qty <= 0 ? prev.filter((p) => p.key !== key) : prev.map((p) => (p.key === key ? { ...p, qty } : p)))),
      remove: (key) => setItems((prev) => prev.filter((p) => p.key !== key)),
      clear: () => setItems([]),
    }),
    [items, open, lastAdded],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

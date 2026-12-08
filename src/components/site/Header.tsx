import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";

export const nav = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#monte", label: "Monte seu Açaí" },
  { href: "#essencia", label: "Nossa Essência" },
  { href: "#localizacao", label: "Localização" },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#topo" className={`font-display text-xl font-extrabold leading-none tracking-tight ${className}`} aria-label="Bendita Polpa — início">
      bendita<span className="text-guava">.</span>polpa
    </a>
  );
}

export function Header() {
  const { count, setOpen, lastAdded } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition-colors ${scrolled ? "bg-cream/90 backdrop-blur border-b" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#cardapio" className="btn btn-plum hidden !py-2.5 sm:inline-flex">Pedir agora</a>
          <button onClick={() => setOpen(true)} className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-secondary" aria-label={`Abrir carrinho, ${count} itens`}>
            <ShoppingBag className="h-5 w-5" />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={lastAdded}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-guava px-1 text-[11px] font-bold text-plum"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button onClick={() => setMenu(true)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-secondary lg:hidden" aria-label="Abrir menu" aria-expanded={menu}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-plum px-6 py-5 text-plum-foreground lg:hidden"
            role="dialog" aria-modal="true" aria-label="Menu"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setMenu(false)} className="grid h-11 w-11 place-items-center" aria-label="Fechar menu"><X /></button>
            </div>
            <nav className="mt-16 flex flex-col gap-2" aria-label="Menu mobile">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href} href={n.href} onClick={() => setMenu(false)}
                  initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}
                  className="font-display text-4xl font-bold"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <a href="#cardapio" onClick={() => setMenu(false)} className="btn btn-mango mt-auto">Pedir agora</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

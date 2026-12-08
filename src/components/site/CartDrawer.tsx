import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart, whatsappMessage } from "@/lib/cart";
import { brl } from "@/lib/menu";
import { site } from "@/config/site";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal, clear } = useCart();
  const [name, setName] = useState("");
  const [mode, setMode] = useState("Entrega");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, setOpen]);

  const send = () => {
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappMessage(items, name, mode, note))}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 bg-plum/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.aside
            role="dialog" aria-modal="true" aria-label="Carrinho"
            onClick={(e) => e.stopPropagation()}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-warm"
          >
            <div className="flex items-center justify-between border-b px-6 py-5">
              <h2 className="text-2xl font-extrabold">Seu pedido</h2>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-secondary" aria-label="Fechar carrinho"><X className="h-5 w-5" /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                <p className="mt-4 font-display text-2xl font-bold">Carrinho vazio, colher parada.</p>
                <p className="mt-2 text-muted-foreground">Escolha um bowl do cardápio ou monte o seu.</p>
                <a href="#cardapio" onClick={() => setOpen(false)} className="btn btn-plum mt-6">Ver cardápio</a>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {items.map((i) => (
                      <motion.li key={i.key} layout exit={{ opacity: 0, x: 40 }} className="py-5">
                        <div className="flex justify-between gap-4">
                          <div>
                            <p className="font-semibold">{i.name}</p>
                            {i.details && <p className="mt-0.5 text-sm text-muted-foreground">{i.details}</p>}
                          </div>
                          <p className="shrink-0 font-semibold">{brl(i.unitPrice * i.qty)}</p>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-full border">
                            <button className="grid h-9 w-9 place-items-center" onClick={() => setQty(i.key, i.qty - 1)} aria-label={`Diminuir ${i.name}`}><Minus className="h-3.5 w-3.5" /></button>
                            <span className="w-6 text-center text-sm font-semibold">{i.qty}</span>
                            <button className="grid h-9 w-9 place-items-center" onClick={() => setQty(i.key, i.qty + 1)} aria-label={`Aumentar ${i.name}`}><Plus className="h-3.5 w-3.5" /></button>
                          </div>
                          <button onClick={() => remove(i.key)} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /> Remover</button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <form className="space-y-3 border-t px-6 py-5" onSubmit={(e) => { e.preventDefault(); send(); }}>
                  <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Modo de recebimento">
                    {["Entrega", "Retirada no balcão"].map((m) => (
                      <button type="button" key={m} role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className="chip">{m}</button>
                    ))}
                  </div>
                  <label className="block text-sm font-medium">Seu nome
                    <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-md border bg-background px-3 py-2.5" autoComplete="name" />
                  </label>
                  <label className="block text-sm font-medium">Observação
                    <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Endereço, troco, sem leite em pó..." className="mt-1 w-full rounded-md border bg-background px-3 py-2.5" />
                  </label>
                  <div className="flex items-baseline justify-between pt-2">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-display text-3xl font-extrabold">{brl(subtotal)}</span>
                  </div>
                  <button type="submit" className="btn btn-plum w-full">Enviar pedido pelo WhatsApp</button>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Pagamento combinado no WhatsApp.</span>
                    <button type="button" onClick={clear} className="underline">Esvaziar</button>
                  </div>
                </form>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

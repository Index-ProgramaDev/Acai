import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { brl, extras, productPrice, sizes, type Product } from "@/lib/menu";
import { useCart } from "@/lib/cart";

export function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { add, setOpen } = useCart();
  const [size, setSize] = useState("p");
  const [chosen, setChosen] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSize("p"); setChosen([]); setQty(1);
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  const unit = product ? productPrice(product, size, chosen) : 0;

  const confirm = () => {
    if (!product) return;
    const details = product.customizable
      ? [sizes.find((s) => s.id === size)?.label, ...chosen.map((id) => `+ ${extras.find((e) => e.id === id)?.label}`)].join(", ")
      : "2 × 500 ml";
    add({ name: product.name, details, unitPrice: unit }, qty);
    onClose();
    setOpen(true);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-plum/60 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            role="dialog" aria-modal="true" aria-labelledby="pm-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-xl bg-warm sm:grid-cols-2 sm:rounded-xl"
          >
            <img src={product.image} alt="" className="aspect-[4/3] w-full object-cover sm:aspect-auto sm:h-full" />
            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 id="pm-title" className="text-3xl font-extrabold">{product.name}</h3>
                <button onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-secondary" aria-label="Fechar"><X className="h-5 w-5" /></button>
              </div>
              <p className="mt-2 text-muted-foreground">{product.description}</p>

              {product.customizable && (
                <>
                  <fieldset className="mt-6">
                    <legend className="eyebrow text-muted-foreground">Tamanho</legend>
                    <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
                      {sizes.map((s) => (
                        <button key={s.id} role="radio" aria-checked={size === s.id} className="chip" onClick={() => setSize(s.id)}>
                          {s.label}{s.productDelta ? ` · +${brl(s.productDelta)}` : ""}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="mt-6">
                    <legend className="eyebrow text-muted-foreground">Extras</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {extras.map((e) => {
                        const on = chosen.includes(e.id);
                        return (
                          <button key={e.id} aria-pressed={on} className="chip" onClick={() => setChosen((c) => (on ? c.filter((x) => x !== e.id) : [...c, e.id]))}>
                            {e.label} · +{brl(e.price)}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </>
              )}

              <div className="mt-8 flex items-center gap-3 pt-2 sm:mt-auto">
                <div className="flex items-center rounded-full border">
                  <button className="grid h-11 w-11 place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuir quantidade"><Minus className="h-4 w-4" /></button>
                  <span className="w-6 text-center font-semibold" aria-live="polite">{qty}</span>
                  <button className="grid h-11 w-11 place-items-center" onClick={() => setQty((q) => q + 1)} aria-label="Aumentar quantidade"><Plus className="h-4 w-4" /></button>
                </div>
                <button onClick={confirm} className="btn btn-plum flex-1">Adicionar · {brl(unit * qty)}</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

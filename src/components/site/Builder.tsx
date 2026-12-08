import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { brl, builderPrice, extras, includedToppings, MAX_INCLUDED, sizes } from "@/lib/menu";
import { useCart } from "@/lib/cart";
import { Reveal } from "./Reveal";

export function Builder() {
  const { add } = useCart();
  const [size, setSize] = useState("m");
  const [inc, setInc] = useState<string[]>([]);
  const [ext, setExt] = useState<string[]>([]);
  const [added, setAdded] = useState(false);
  const price = builderPrice(size, ext);
  const full = inc.length >= MAX_INCLUDED;

  const toggleInc = (t: string) => setInc((c) => (c.includes(t) ? c.filter((x) => x !== t) : c.length < MAX_INCLUDED ? [...c, t] : c));
  const toggleExt = (id: string) => setExt((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const submit = () => {
    const sz = sizes.find((s) => s.id === size)!;
    const details = [sz.label, ...inc, ...ext.map((id) => `+ ${extras.find((e) => e.id === id)?.label}`)].join(", ");
    add({ name: "Açaí do seu jeito", details, unitPrice: price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
    setInc([]); setExt([]);
  };

  return (
    <section id="monte" className="bg-plum py-20 text-plum-foreground lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-mango">02 — Monte seu açaí</p>
          <h2 className="mt-3 text-5xl font-extrabold leading-[0.95] md:text-6xl">Do seu jeito, sem regra.</h2>
          <p className="mt-5 max-w-sm text-plum-foreground/70">Escolha o tamanho, até três complementos inclusos e quantos extras quiser. O preço acompanha você.</p>
          <div className="mt-10 hidden rounded-md border border-plum-foreground/15 p-6 lg:block">
            <Summary price={price} onAdd={submit} added={added} />
          </div>
        </Reveal>

        <div className="space-y-12 lg:col-span-7 lg:col-start-6">
          <Step n="1" title="Tamanho">
            <div role="radiogroup" aria-label="Tamanho" className="grid grid-cols-3 gap-3">
              {sizes.map((s) => {
                const on = size === s.id;
                return (
                  <button key={s.id} role="radio" aria-checked={on} onClick={() => setSize(s.id)}
                    className={`rounded-md border p-4 text-left transition-colors ${on ? "border-mango bg-mango text-plum" : "border-plum-foreground/20 hover:border-plum-foreground/60"}`}>
                    <span className="block font-display text-2xl font-bold">{s.label}</span>
                    <span className="text-sm opacity-75">{brl(s.builderBase)}</span>
                  </button>
                );
              })}
            </div>
          </Step>

          <Step n="2" title={`Complementos inclusos`} hint={`${inc.length}/${MAX_INCLUDED}`}>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Complementos inclusos">
              {includedToppings.map((t) => {
                const on = inc.includes(t);
                const disabled = !on && full;
                return (
                  <motion.button key={t} whileTap={{ scale: 0.94 }} aria-pressed={on} disabled={disabled} onClick={() => toggleInc(t)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-35 ${on ? "border-guava bg-guava text-plum" : "border-plum-foreground/20 hover:border-plum-foreground/60"}`}>
                    {on && <Check className="h-3.5 w-3.5" />}{t}
                  </motion.button>
                );
              })}
            </div>
          </Step>

          <Step n="3" title="Extras" hint="opcional">
            <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Extras pagos">
              {extras.map((e) => {
                const on = ext.includes(e.id);
                return (
                  <motion.button key={e.id} whileTap={{ scale: 0.97 }} aria-pressed={on} onClick={() => toggleExt(e.id)}
                    className={`flex items-center justify-between rounded-md border px-4 py-3 text-left text-sm transition-colors ${on ? "border-mango bg-plum-foreground/10" : "border-plum-foreground/20 hover:border-plum-foreground/60"}`}>
                    <span className="flex items-center gap-2">
                      <span className={`grid h-5 w-5 place-items-center rounded-sm border ${on ? "border-mango bg-mango text-plum" : "border-plum-foreground/40"}`}>{on && <Check className="h-3.5 w-3.5" />}</span>
                      {e.label}
                    </span>
                    <span className="opacity-75">+{brl(e.price)}</span>
                  </motion.button>
                );
              })}
            </div>
          </Step>

          <div className="sticky bottom-3 rounded-md bg-warm p-5 text-plum lg:hidden">
            <Summary price={price} onAdd={submit} added={added} light />
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, hint, children }: { n: string; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between border-b border-plum-foreground/15 pb-3">
        <h3 className="text-2xl font-bold"><span className="mr-3 text-mango">{n}</span>{title}</h3>
        {hint && <span className="text-sm text-plum-foreground/60">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function Summary({ price, onAdd, added, light }: { price: number; onAdd: () => void; added: boolean; light?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-stretch">
      <div>
        <p className="eyebrow opacity-60">Total</p>
        <motion.p key={price} initial={{ y: -6, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }} className="font-display text-4xl font-extrabold" aria-live="polite">{brl(price)}</motion.p>
      </div>
      <button onClick={onAdd} className={`btn ${light ? "btn-plum" : "btn-mango"} min-w-40`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={added ? "ok" : "add"} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="inline-flex items-center gap-2">
            {added ? <><Check className="h-4 w-4" /> Adicionado</> : "Adicionar ao carrinho"}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}

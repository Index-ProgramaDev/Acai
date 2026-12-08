import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { brl, categories, products, type Product } from "@/lib/menu";
import { Reveal } from "./Reveal";
import { ProductModal } from "./ProductModal";

export function MenuSection() {
  const [filter, setFilter] = useState<string>("todos");
  const [selected, setSelected] = useState<Product | null>(null);
  const list = filter === "todos" ? products : products.filter((p) => p.category === filter);

  return (
    <section id="cardapio" className="bg-warm py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-grape">01 — Cardápio</p>
            <h2 className="mt-3 max-w-xl text-5xl font-extrabold leading-[0.95] md:text-6xl">Combinações que já viraram da casa.</h2>
          </div>
          <div role="group" aria-label="Filtrar cardápio" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c.id} className="chip" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.label}</button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                layout key={p.id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className={i % 3 === 1 ? "lg:translate-y-12" : ""}
              >
                <button onClick={() => setSelected(p)} className="group block w-full text-left" aria-label={`Escolher ${p.name}`}>
                  <div className="overflow-hidden rounded-md bg-secondary">
                    <img src={p.image} alt={p.name} width={816} height={816} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold">{p.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                    </div>
                    <span className="shrink-0 font-display text-xl font-bold">{brl(p.price)}</span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-grape underline-offset-4 group-hover:underline">
                    <Plus className="h-4 w-4" /> {p.customizable ? "Escolher e adicionar" : "Adicionar"}
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        <p className="mt-20 text-xs text-muted-foreground">Preços demonstrativos. Bowls a partir de 400 ml.</p>
      </div>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

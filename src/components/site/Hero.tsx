import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { site } from "@/config/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-6 md:px-8 lg:grid-cols-12 lg:gap-6 lg:pb-24 lg:pt-10">
        <div className="relative z-10 flex flex-col justify-center lg:col-span-6">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="eyebrow text-grape">
            Açaí artesanal · Casa Forte, Recife
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-5 text-[3.2rem] font-extrabold leading-[0.92] sm:text-7xl lg:text-[5.6rem]"
          >
            A vida fica melhor de <em className="font-display not-italic text-grape">colherada</em> em colherada.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.18, ease }} className="mt-6 max-w-md text-lg text-muted-foreground">
            Açaí cremoso, combinações de verdade e liberdade para montar do seu jeito.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.26, ease }} className="mt-9 flex flex-wrap gap-3">
            <a href="#cardapio" className="btn btn-plum">Ver cardápio <ArrowDownRight className="h-4 w-4" /></a>
            <a href="#monte" className="btn btn-ghost">Monte seu açaí</a>
          </motion.div>
          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t pt-6 text-sm">
            <div><dt className="eyebrow text-muted-foreground">Abertos</dt><dd className="mt-1 font-medium">{site.hoursShort}</dd></div>
            <div><dt className="eyebrow text-muted-foreground">Pedidos</dt><dd className="mt-1 font-medium">{site.service}</dd></div>
          </motion.dl>
        </div>

        <div className="relative lg:col-span-6">
          <div aria-hidden className="absolute -right-10 -top-6 h-40 w-40 rounded-full bg-mango lg:h-56 lg:w-56" />
          <div aria-hidden className="absolute -bottom-6 -left-4 h-24 w-24 rounded-full bg-guava lg:-left-10" />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, ease }}
            className="relative overflow-hidden rounded-t-[12rem] rounded-b-md"
          >
            <img src={hero} alt="Bowl de açaí cremoso com banana, morango, manga e granola sobre linho" width={1280} height={1536} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.6, ease }}
            className="absolute bottom-8 right-4 max-w-[13rem] rounded-md bg-plum px-5 py-4 font-display text-lg font-semibold leading-tight text-plum-foreground md:right-[-1rem]"
          >
            “{site.tagline}”
          </motion.p>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AtSign, MapPin, Minus, Plus, Phone } from "lucide-react";
import essencia from "@/assets/essencia.jpg";
import { site } from "@/config/site";
import { brl, combos } from "@/lib/menu";
import { useCart } from "@/lib/cart";
import { Reveal } from "./Reveal";
import { Logo, nav } from "./Header";

export function Essence() {
  return (
    <section id="essencia" className="py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <Reveal className="relative lg:col-span-5">
          <img
            src={essencia}
            alt="Mãos servindo açaí em bowl de madeira numa mesa ao sol"
            width={1280}
            height={1600}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-md object-cover"
          />
          <span
            aria-hidden
            className="absolute -bottom-5 -right-5 hidden h-28 w-28 rounded-full bg-mango md:block"
          />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-grape">03 — Nossa essência</p>
          <h2 className="mt-4 text-5xl font-extrabold leading-[0.95] md:text-7xl">
            Não precisa de ocasião. Só de vontade.
          </h2>
          <div className="mt-8 grid gap-6 text-lg text-muted-foreground sm:grid-cols-2">
            <p>
              A gente começou numa cozinha em Casa Forte, batendo açaí até chegar no ponto: grosso,
              gelado e sem pressa.
            </p>
            <p>
              Fruta cortada na hora, granola feita aqui e complemento que é complemento — não
              enfeite. O resto é com você.
            </p>
          </div>
          <p className="mt-10 border-l-4 border-guava pl-5 font-display text-2xl font-semibold">
            {site.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const toneCls = {
  plum: "bg-plum text-plum-foreground",
  mango: "bg-mango text-plum",
  guava: "bg-guava text-plum",
};

export function Combos() {
  const { add, setOpen } = useCart();
  return (
    <section id="combos" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="eyebrow text-grape">04 — Combos</p>
          <h2 className="mt-3 max-w-2xl text-5xl font-extrabold leading-[0.95] md:text-6xl">
            Melhor dividido. Ou quase.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {combos.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08} className={i === 1 ? "md:-translate-y-6" : ""}>
              <article
                className={`flex h-full min-h-80 flex-col rounded-md p-8 ${toneCls[c.tone]}`}
              >
                <h3 className="text-4xl font-extrabold">{c.name}</h3>
                <p className="mt-4 opacity-80">{c.description}</p>
                <div className="mt-auto flex items-end justify-between pt-10">
                  <span className="font-display text-3xl font-bold">{brl(c.price)}</span>
                  <button
                    onClick={() => {
                      add({ name: c.name, details: "Combo", unitPrice: c.price });
                      setOpen(true);
                    }}
                    className="btn btn-ghost !px-4 !py-2 text-sm"
                    aria-label={`Adicionar ${c.name}`}
                  >
                    <Plus className="h-4 w-4" /> Adicionar
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Vocês entregam no meu bairro?",
    a: `Atendemos ${site.deliveryAreas.slice(0, 4).join(", ")} e arredores. Mande seu endereço pelo WhatsApp que a gente confirma.`,
  },
  {
    q: "Posso retirar no balcão?",
    a: "Pode, sim. Faça o pedido pelo WhatsApp e passe aqui na hora combinada — fica pronto em poucos minutos.",
  },
  {
    q: "O açaí tem açúcar?",
    a: "Usamos polpa batida com um toque de guaraná. Se preferir sem adoçar, é só avisar na observação do pedido.",
  },
  {
    q: "Quais formas de pagamento?",
    a: "Pix, cartão e dinheiro na entrega ou no balcão. O pagamento é combinado direto com a gente.",
  },
  {
    q: "Tem opção sem lactose?",
    a: "Tem. Troque leite em pó e leite condensado por frutas, coco ou mel na hora de montar.",
  },
];

export function Location() {
  const [open, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="localizacao" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow text-grape">05 — Localização</p>
          <h2 className="mt-3 text-5xl font-extrabold leading-[0.95] md:text-6xl">
            Passa aqui. Ou a gente vai até você.
          </h2>
          <dl className="mt-10 space-y-5 text-lg">
            <div>
              <dt className="eyebrow text-muted-foreground">Endereço</dt>
              <dd className="mt-1 font-medium">{site.address}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">Horário</dt>
              <dd className="mt-1 font-medium">{site.hours}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">Atendimento</dt>
              <dd className="mt-1 font-medium">{site.service}</dd>
            </div>
          </dl>
          <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-plum mt-8">
            <MapPin className="h-4 w-4" /> Traçar rota
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="text-3xl font-bold">Perguntas frequentes</h3>
          <div className="mt-6 divide-y border-y">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <h4>
                    <button
                      onClick={() => setOpenIdx(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-semibold"
                    >
                      {f.q}
                      {isOpen ? (
                        <Minus className="h-5 w-5 shrink-0" />
                      ) : (
                        <Plus className="h-5 w-5 shrink-0" />
                      )}
                    </button>
                  </h4>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-muted-foreground">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-plum text-plum-foreground">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8">
        <p className="font-display text-5xl font-extrabold leading-[0.95] md:text-8xl">
          Açaí bom é aquele
          <br />
          que vira <span className="text-mango">ritual.</span>
        </p>
        <div className="mt-16 grid gap-10 border-t border-plum-foreground/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="text-2xl" />
            <p className="mt-3 text-sm text-plum-foreground/60">
              Açaí artesanal em Casa Forte, Recife.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <p className="eyebrow text-plum-foreground/50">Navegar</p>
            <ul className="mt-3 space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-mango">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-plum-foreground/50">Contato</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                {site.address}
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-2 hover:text-mango"
                >
                  <Phone className="h-4 w-4" />
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-plum-foreground/50">Social</p>
            <a
              href={`https://instagram.com/${site.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center gap-2 hover:text-mango"
            >
              <AtSign className="h-4 w-4" />@{site.instagram}
            </a>
            <p className="mt-3 text-sm text-plum-foreground/60">{site.hours}</p>
          </div>
        </div>
        <p className="mt-14 text-xs text-plum-foreground/40">
          © {new Date().getFullYear()} {site.name}. Marca e dados demonstrativos.
        </p>
      </div>
    </footer>
  );
}

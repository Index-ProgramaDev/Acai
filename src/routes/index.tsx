import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { MenuSection } from "@/components/site/Menu";
import { Builder } from "@/components/site/Builder";
import { Combos, Essence, Footer, Location } from "@/components/site/Sections";
import { CartDrawer } from "@/components/site/CartDrawer";

const title = "Bendita Polpa — Açaí artesanal em Casa Forte, Recife";
const description = "Açaí cremoso, combinações de verdade e liberdade para montar do seu jeito. Entrega e retirada em Casa Forte, Recife.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <a href="#cardapio" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-plum focus:px-4 focus:py-2 focus:text-plum-foreground">Pular para o cardápio</a>
        <Header />
        <main>
          <Hero />
          <MenuSection />
          <Builder />
          <Essence />
          <Combos />
          <Location />
        </main>
        <Footer />
        <CartDrawer />
      </CartProvider>
    </MotionConfig>
  );
}

import bendito from "@/assets/p-bendito.jpg";
import crocancia from "@/assets/p-crocancia.jpg";
import sol from "@/assets/p-sol.jpg";
import choco from "@/assets/p-choco.jpg";
import morango from "@/assets/p-morango.jpg";
import dupla from "@/assets/p-dupla.jpg";

// Preços demonstrativos.
export type Category = "classicos" | "frutas" | "cremosos" | "dividir";
export const categories: { id: Category | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "classicos", label: "Clássicos" },
  { id: "frutas", label: "Com fruta" },
  { id: "cremosos", label: "Cremosos" },
  { id: "dividir", label: "Para dividir" },
];

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number; // preço no tamanho base (400 ml)
  image: string;
  category: Category;
  customizable: boolean;
};

export const products: Product[] = [
  { id: "bendito", name: "O Bendito", description: "Açaí, banana, granola e leite em pó.", price: 18.9, image: bendito, category: "classicos", customizable: true },
  { id: "crocancia", name: "Crocância Boa", description: "Açaí, paçoca, granola e creme de amendoim.", price: 22.9, image: crocancia, category: "cremosos", customizable: true },
  { id: "sol", name: "Sol de Domingo", description: "Açaí, manga, banana e granola.", price: 21.9, image: sol, category: "frutas", customizable: true },
  { id: "choco", name: "Choco da Casa", description: "Açaí, chocolate, banana e crocante de cacau.", price: 24.9, image: choco, category: "cremosos", customizable: true },
  { id: "morango", name: "Morango em Camadas", description: "Açaí, morango, leite em pó e granola.", price: 23.9, image: morango, category: "frutas", customizable: true },
  { id: "dupla", name: "Dupla Bendita", description: "Dois bowls de 500 ml para dividir (ou não).", price: 44.9, image: dupla, category: "dividir", customizable: false },
];

export type Size = { id: string; label: string; ml: number; productDelta: number; builderBase: number };
export const sizes: Size[] = [
  { id: "p", label: "400 ml", ml: 400, productDelta: 0, builderBase: 15.9 },
  { id: "m", label: "500 ml", ml: 500, productDelta: 4, builderBase: 19.9 },
  { id: "g", label: "700 ml", ml: 700, productDelta: 9, builderBase: 25.9 },
];

export const includedToppings = [
  "Banana", "Morango", "Manga", "Granola", "Leite em pó", "Paçoca", "Tapioca granulada", "Coco ralado", "Mel", "Leite condensado",
];
export const MAX_INCLUDED = 3;

export type Extra = { id: string; label: string; price: number };
export const extras: Extra[] = [
  { id: "nutella", label: "Creme de avelã", price: 5 },
  { id: "amendoim", label: "Creme de amendoim", price: 4 },
  { id: "kiwi", label: "Kiwi", price: 3.5 },
  { id: "cacau", label: "Crocante de cacau", price: 3 },
  { id: "ninho", label: "Creme de leite em pó", price: 4.5 },
  { id: "castanha", label: "Castanha-do-pará", price: 4 },
];

const round = (n: number) => Math.round(n * 100) / 100;
const extrasTotal = (ids: string[]) =>
  ids.reduce((s, id) => s + (extras.find((e) => e.id === id)?.price ?? 0), 0);

export function productPrice(p: Product, sizeId: string, extraIds: string[]) {
  const delta = p.customizable ? (sizes.find((s) => s.id === sizeId)?.productDelta ?? 0) : 0;
  return round(p.price + delta + (p.customizable ? extrasTotal(extraIds) : 0));
}

export function builderPrice(sizeId: string, extraIds: string[]) {
  const base = sizes.find((s) => s.id === sizeId)?.builderBase ?? 15.9;
  return round(base + extrasTotal(extraIds));
}

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export type Combo = { id: string; name: string; description: string; price: number; tone: "plum" | "mango" | "guava" };
export const combos: Combo[] = [
  { id: "combo-tarde", name: "Tarde a Dois", description: "Dois bowls de 400 ml com três complementos cada + um extra para dividir.", price: 39.9, tone: "mango" },
  { id: "combo-dupla", name: "Dupla Bendita", description: "Dois bowls de 500 ml. O clássico para quem não divide colher.", price: 44.9, tone: "plum" },
  { id: "combo-casa", name: "Casa Cheia", description: "Quatro bowls de 400 ml para a mesa toda escolher do seu jeito.", price: 79.9, tone: "guava" },
];

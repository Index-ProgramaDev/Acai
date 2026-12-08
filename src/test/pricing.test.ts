import { describe, expect, it } from "vitest";
import { builderPrice, products, productPrice } from "@/lib/menu";
import { cartSubtotal } from "@/lib/cart";

describe("preços", () => {
  it("O Bendito custa R$ 18,90 no tamanho base", () => {
    expect(productPrice(products.find((p) => p.id === "bendito")!, "p", [])).toBe(18.9);
  });
  it("Dupla Bendita ignora tamanho e extras", () => {
    expect(productPrice(products.find((p) => p.id === "dupla")!, "g", ["nutella"])).toBe(44.9);
  });
  it("Monte seu açaí soma extras pagos ao tamanho", () => {
    expect(builderPrice("m", ["nutella", "kiwi"])).toBe(28.4);
  });
  it("subtotal multiplica quantidades", () => {
    expect(cartSubtotal([{ key: "a", name: "a", details: "", unitPrice: 18.9, qty: 2 }])).toBe(37.8);
  });
});

/**
 * ATENÇÃO: TODOS os dados abaixo são FICTÍCIOS / demonstrativos.
 * Substitua endereço, telefone, WhatsApp, Instagram e horários reais
 * antes de qualquer lançamento público.
 */
export const site = {
  name: "Bendita Polpa",
  tagline: "Açaí bom é aquele que vira ritual.",
  address: "Rua do Sol Nascente, 142 — Casa Forte, Recife, PE",
  hours: "Terça a domingo, das 14h às 22h30",
  hoursShort: "Ter–Dom · 14h–22h30",
  phone: "(81) 90000-0000",
  /** Número no formato internacional, só dígitos (fictício). */
  whatsapp: "5581900000000",
  instagram: "benditapolpa",
  service: "Entrega e retirada no balcão",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Casa Forte, Recife, PE"),
  deliveryAreas: ["Casa Forte", "Parnamirim", "Graças", "Espinheiro", "Poço da Panela", "Tamarineira", "Aflitos", "Jaqueira"],
} as const;

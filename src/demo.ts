
// Demonstração determinística: anunciante fictício, referência 2026-12-15.
import { analisar, formatar, type Mochila, type Resumo } from "./campanhas.ts";
export const MOCHILA_DEMO: Mochila = {
  anunciante: "Padaria Trigo Real (fictícia)",
  campanhas: [
    { nome: "Panetone artesanal", canal: "busca", investimento: 1200, impressoes: 48000, cliques: 1920, conversoes: 240, receita: 8640,
      criativos: [{ nome: "Foto do panetone fatiado", status: "no_ar" }, { nome: "Vídeo da fornada", status: "no_ar" }] },
    { nome: "Encomendas de Natal", canal: "social", investimento: 900, impressoes: 75000, cliques: 1500, conversoes: 120, receita: 5400,
      criativos: [{ nome: "Carrossel de ceias", status: "no_ar" }, { nome: "Story do balcão", status: "aprovacao" }] },
    { nome: "Outdoor da avenida", canal: "mídia exterior", investimento: 2500, impressoes: 300000, cliques: 0, conversoes: 0, receita: 0,
      criativos: [{ nome: "Peça 9x3m fundo vermelho", status: "no_ar" }] },
    { nome: "Retargeting do site", canal: "display", investimento: 450, impressoes: 22000, cliques: 660, conversoes: 88, receita: 2816,
      criativos: [{ nome: "Banner cesta de café", status: "pausado" }, { nome: "Banner novo logo", status: "rascunho" }] },
  ],
};
export function resumoDemo(): Resumo { return analisar(MOCHILA_DEMO); }
export function rodarDemo(): string {
  return formatar(resumoDemo()) + "\n(dados fictícios de demonstração; referência 2026-12-15)";
}

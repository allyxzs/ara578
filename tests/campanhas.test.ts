
import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, metricas, formatar } from "../src/campanhas.ts";
import { resumoDemo, rodarDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";
test("métricas conferidas à mão", () => {
  const m = metricas({ nome: "x", canal: "busca", investimento: 1200, impressoes: 48000,
    cliques: 1920, conversoes: 240, receita: 8640, criativos: [] });
  assert.equal(m.ctr, 4); assert.equal(m.cpc, 0.63); assert.equal(m.cpa, 5); assert.equal(m.roas, 7.2);
});
test("demo: totais e destaques", () => {
  const r = resumoDemo();
  assert.equal(r.investimento, 5050); assert.equal(r.receita, 16856);
  assert.equal(r.impressoes, 445000); assert.equal(r.cliques, 4080); assert.equal(r.conversoes, 448);
  assert.equal(r.melhorCtr, "Panetone artesanal");
  assert.equal(r.menorCpa, "Panetone artesanal"); // CPA 5,00 < 5,11 do retargeting
  assert.equal(r.criativosPorStatus.no_ar, 4); assert.equal(r.criativosPorStatus.rascunho, 1);
});
test("outdoor sem cliques não divide por zero", () => {
  const r = resumoDemo().campanhas[2];
  assert.equal(r.ctr, 0); assert.equal(r.cpa, 0); assert.equal(r.roas, 0);
});
test("validação: cliques acima das impressões é erro", () => {
  assert.throws(() => analisar({ anunciante: "x", campanhas: [
    { nome: "a", canal: "c", investimento: 1, impressoes: 10, cliques: 11, conversoes: 0, receita: 0, criativos: [] }] }),
    /cliques > impressões/);
});
test("demo e gráfico determinísticos", () => {
  assert.equal(rodarDemo(), rodarDemo()); assert.equal(graficoSVG(), graficoSVG());
  assert.match(formatar(resumoDemo()), /ROAS/); assert.match(graficoSVG(), /Outdoor/);
});

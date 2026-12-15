
// ARA 578 — Publicidade & Marketing: campanhas, mídia, criativos e
// resultados. CTR/CPC/CPA/ROAS são calculados SOMENTE dos números que
// você informou — nenhuma plataforma de anúncios é consultada.
export type StatusCriativo = "rascunho" | "aprovacao" | "no_ar" | "pausado";
export interface Criativo { nome: string; status: StatusCriativo; }
export interface Campanha {
  nome: string; canal: string; investimento: number;
  impressoes: number; cliques: number; conversoes: number; receita: number;
  criativos: Criativo[];
}
export interface Mochila { anunciante: string; campanhas: Campanha[]; }
export interface Linha extends Campanha { ctr: number; cpc: number; cpa: number; roas: number; }
export interface Resumo {
  anunciante: string; campanhas: Linha[];
  investimento: number; impressoes: number; cliques: number; conversoes: number; receita: number;
  ctr: number; cpc: number; cpa: number; roas: number;
  criativosPorStatus: Record<StatusCriativo, number>;
  melhorCtr: string | null; menorCpa: string | null;
}
const r2 = (n: number) => Math.round(n * 100) / 100;
const div = (a: number, b: number) => (b > 0 ? r2(a / b) : 0);
export function metricas(c: Campanha): Linha {
  return { ...c, ctr: div(c.cliques * 100, c.impressoes), cpc: div(c.investimento, c.cliques),
           cpa: div(c.investimento, c.conversoes), roas: div(c.receita, c.investimento) };
}
export function analisar(m: Mochila): Resumo {
  if (!m || !Array.isArray(m.campanhas)) throw new Error("arquivo sem lista 'campanhas'");
  for (const c of m.campanhas) {
    if (!c.nome) throw new Error("campanha sem nome");
    for (const k of ["investimento","impressoes","cliques","conversoes","receita"] as const)
      if ((c[k] ?? -1) < 0) throw new Error(`número inválido em "${c.nome}": ${k}`);
    if (c.cliques > c.impressoes) throw new Error(`cliques > impressões em "${c.nome}" (CTR passaria de 100%)`);
  }
  const linhas = m.campanhas.map(metricas);
  const soma = (k: keyof Campanha) => linhas.reduce((a, c) => a + (c[k] as number), 0);
  const criativosPorStatus: Record<StatusCriativo, number> = { rascunho: 0, aprovacao: 0, no_ar: 0, pausado: 0 };
  for (const c of linhas) for (const cr of c.criativos ?? []) criativosPorStatus[cr.status]++;
  const comCtr = linhas.filter((c) => c.impressoes > 0);
  const comCpa = linhas.filter((c) => c.conversoes > 0);
  return {
    anunciante: m.anunciante ?? "(sem nome)", campanhas: linhas,
    investimento: r2(soma("investimento")), impressoes: soma("impressoes"),
    cliques: soma("cliques"), conversoes: soma("conversoes"), receita: r2(soma("receita")),
    ctr: div(soma("cliques") * 100, soma("impressoes")), cpc: div(soma("investimento"), soma("cliques")),
    cpa: div(soma("investimento"), soma("conversoes")), roas: div(soma("receita"), soma("investimento")),
    criativosPorStatus,
    melhorCtr: comCtr.length ? [...comCtr].sort((a, b) => b.ctr - a.ctr)[0].nome : null,
    menorCpa: comCpa.length ? [...comCpa].sort((a, b) => a.cpa - b.cpa)[0].nome : null,
  };
}
export function brl(v: number): string {
  return "R$ " + v.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
export const pct = (v: number) => v.toFixed(2).replace(".", ",") + "%";
export function formatar(r: Resumo): string {
  const l = [`ARA 578 · Publicidade & Marketing — ${r.anunciante}`];
  for (const c of r.campanhas)
    l.push(`  ${c.nome} (${c.canal}): investido ${brl(c.investimento)} · CTR ${pct(c.ctr)} · CPC ${brl(c.cpc)} · CPA ${brl(c.cpa)} · ROAS ${c.roas.toFixed(2).replace(".", ",")}x`);
  l.push(`Total: investido ${brl(r.investimento)} · receita registrada ${brl(r.receita)} · ROAS ${r.roas.toFixed(2).replace(".", ",")}x`);
  l.push(`Funil informado: ${r.impressoes} impressões → ${r.cliques} cliques (CTR ${pct(r.ctr)}) → ${r.conversoes} conversões (CPA ${brl(r.cpa)})`);
  l.push(`Criativos: ` + (Object.entries(r.criativosPorStatus).map(([k, v]) => `${k} ${v}`).join(" · ")));
  if (r.melhorCtr) l.push(`Melhor CTR: ${r.melhorCtr} · menor CPA: ${r.menorCpa}`);
  return l.join("\n");
}


// Gráfico SVG determinístico: investimento × receita registrada (demo).
import { MOCHILA_DEMO } from "./demo.ts";
import { brl } from "./campanhas.ts";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export function graficoSVG(): string {
  const cs = MOCHILA_DEMO.campanhas;
  const max = Math.max(...cs.flatMap((c) => [c.investimento, c.receita]), 1);
  const W = 780, H = 110 + cs.length * 64;
  let s = "";
  cs.forEach((c, i) => {
    const y = 84 + i * 64;
    const wi = Math.round((c.investimento / max) * 400), wr = Math.round((c.receita / max) * 400);
    s += `<text x="24" y="${y}" font-family="sans-serif" font-size="13" font-weight="bold" fill="#26303a">${esc(c.nome)}</text>` +
      `<rect x="24" y="${y + 6}" width="${wi}" height="13" fill="#c0392b"/><text x="${30 + wi}" y="${y + 17}" font-family="sans-serif" font-size="12" fill="#26303a">investido ${brl(c.investimento)}</text>` +
      `<rect x="24" y="${y + 23}" width="${wr}" height="13" fill="#1e7a46"/><text x="${30 + wr}" y="${y + 34}" font-family="sans-serif" font-size="12" fill="#26303a">receita ${brl(c.receita)}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<rect width="${W}" height="${H}" fill="#fdf6e3"/>` +
    `<text x="24" y="38" font-family="sans-serif" font-size="19" font-weight="bold" fill="#26303a">ARA 578 · Investimento × receita registrada por campanha (demo)</text>` +
    `<text x="24" y="60" font-family="sans-serif" font-size="12" fill="#5a6a76">Outdoor sem receita atribuída: mídia exterior não gera clique — o zero é honesto.</text>` +
    s + `</svg>\n`;
}

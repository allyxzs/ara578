
// ARA 578 — Publicidade & Marketing (outdoor local de campanhas).
import { readFileSync } from "node:fs";
import { analisar, formatar, type Mochila } from "./campanhas.ts";
import { rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";
export const VERSAO = "1.0.0";
const USO = `ARA 578 — Publicidade & Marketing (local e privado)
Uso:
  ara578 demo                          demonstração determinística offline
  ara578 analisar arquivo.json         campanhas/criativos/CTR/CPA (exemplo/campanhas.json)
  ara578 grafico                       gráfico SVG no stdout
  ara578 serve                         outdoor web em http://127.0.0.1:5780
  ara578 --version | --help`;
const [cmd, arg] = process.argv.slice(2);
try {
  if (cmd === "demo") console.log(rodarDemo());
  else if (cmd === "analisar" && arg) console.log(formatar(analisar(JSON.parse(readFileSync(arg, "utf-8")) as Mochila)));
  else if (cmd === "grafico") process.stdout.write(graficoSVG());
  else if (cmd === "serve") servir();
  else if (cmd === "--version" || cmd === "-v") console.log(`ara578 ${VERSAO}`);
  else { console.log(USO); if (cmd && cmd !== "--help" && cmd !== "-h") process.exitCode = 2; }
} catch (e) { console.error("Erro:", e instanceof Error ? e.message : e); process.exitCode = 1; }

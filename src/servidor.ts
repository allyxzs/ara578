
import { createServer, type Server } from "node:http";
import { analisar, type Mochila } from "./campanhas.ts";
import { resumoDemo } from "./demo.ts";
import { PAGINA } from "./pagina.ts";
export const PORTA = 5780;
function json(res: import("node:http").ServerResponse, codigo: number, obj: unknown) {
  res.writeHead(codigo, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}
export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGINA);
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara578", porta: PORTA });
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      json(res, 200, resumoDemo());
    } else if (req.method === "POST" && url.pathname === "/api/analisar") {
      let corpo = "";
      req.on("data", (p) => { corpo += p; if (corpo.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { json(res, 200, analisar(JSON.parse(corpo) as Mochila)); }
        catch (e) { json(res, 400, { erro: String(e instanceof Error ? e.message : e) }); }
      });
    } else json(res, 404, { erro: "rota não encontrada" });
  });
}
export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 578 · Publicidade & Marketing em http://127.0.0.1:${PORTA} (só local)`));
}


import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
let servidor: Server; let base: string;
before(async () => {
  servidor = criarServidor();
  await new Promise<void>((r) => servidor.listen(0, "127.0.0.1", r));
  const e = servidor.address(); assert.ok(e && typeof e === "object");
  base = `http://127.0.0.1:${e.port}`;
});
after(() => servidor.close());
test("health, demo e página (outdoor)", async () => {
  assert.deepEqual(await (await fetch(`${base}/api/health`)).json(),
    { ok: true, agente: "ara578", porta: 5780 });
  assert.equal((await (await fetch(`${base}/api/demo`)).json()).campanhas.length, 4);
  assert.match(await (await fetch(`${base}/`)).text(), /outdoor/i);
});
test("POST /api/analisar e erro 400", async () => {
  const ok = await fetch(`${base}/api/analisar`, { method: "POST",
    body: JSON.stringify({ anunciante: "Y", campanhas: [] }) });
  assert.equal(ok.status, 200);
  const ruim = await fetch(`${base}/api/analisar`, { method: "POST", body: "{}" });
  assert.equal(ruim.status, 400);
});

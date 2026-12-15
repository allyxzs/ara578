# ARA 578 — Publicidade & Marketing

![Demonstração do ARA 578](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 578">

**O outdoor local das suas campanhas: mídia, criativos pregados e CTR/CPA calculados dos números que você informou.**

> ⚠️ **Ressalva:** CTR/CPA/ROAS aqui são **conta sobre os números informados**, não promessa de resultado nem recomendação de investimento em mídia. Quem decide orçamento e canal é você.

Família ARA 5xx (Agentes de Domínio). Local e privado: roda em `127.0.0.1:5780`, TypeScript com tipos erasáveis no Node 22+ (type stripping nativo), zero dependências, sem CDN e sem mandar dado algum para fora da máquina. Nenhuma plataforma de anúncios é consultada — investimento, impressões, cliques, conversões e receita são os números que você registrou.

## O que faz

- **Campanhas por canal** — busca, social, display, mídia exterior etc., com investimento e receita registrada.
- **CTR, CPC, CPA e ROAS** calculados somente dos números informados, por campanha e no total, com melhor CTR e menor CPA.
- **Funil informado** — impressões → cliques → conversões, sem inventar etapa que você não registrou (outdoor sem clique fica com zero honesto).
- **Criativos por status** — `rascunho`, `aprovacao`, `no_ar` e `pausado`, contados e listados por campanha.
- **Interface-objeto: outdoor de beira de estrada**, com as peças das campanhas pregadas no painel.
- **Interface web-objeto** própria (veja o print abaixo), sem esqueleto compartilhado com os outros ARA.
- **Gráfico SVG** gerado pelo próprio código (comando `grafico`), determinístico byte a byte — o `make check` confere com `diff`.

## Exemplo conferido (demo)

`./bin/ara578 demo` usa dados fictícios fixos e data de referência fixa (offline, determinística):

```text
ARA 578 · Publicidade & Marketing — Padaria Trigo Real (fictícia)
  Panetone artesanal (busca): investido R$ 1.200,00 · CTR 4,00% · CPC R$ 0,63 · CPA R$ 5,00 · ROAS 7,20x
  Encomendas de Natal (social): investido R$ 900,00 · CTR 2,00% · CPC R$ 0,60 · CPA R$ 7,50 · ROAS 6,00x
  Outdoor da avenida (mídia exterior): investido R$ 2.500,00 · CTR 0,00% · CPC R$ 0,00 · CPA R$ 0,00 · ROAS 0,00x
  Retargeting do site (display): investido R$ 450,00 · CTR 3,00% · CPC R$ 0,68 · CPA R$ 5,11 · ROAS 6,26x
Total: investido R$ 5.050,00 · receita registrada R$ 16.856,00 · ROAS 3,34x
Funil informado: 445000 impressões → 4080 cliques (CTR 0,92%) → 448 conversões (CPA R$ 11,27)
Criativos: rascunho 1 · aprovacao 1 · no_ar 4 · pausado 1
Melhor CTR: Panetone artesanal · menor CPA: Panetone artesanal
(dados fictícios de demonstração; referência 2026-12-15)
```

![Interface do ARA 578](assets/print.png)

![Gráfico gerado pelo próprio ARA 578](assets/grafico.svg)

## Como rodar

```bash
./bin/ara578 demo                          # demonstração determinística offline
./bin/ara578 analisar exemplo/campanhas.json # suas campanhas em JSON
./bin/ara578 grafico > assets/grafico.svg  # regenera o gráfico
./bin/ara578 serve                         # http://127.0.0.1:5780
./bin/ara578 --version
```

Formato do arquivo ([`exemplo/campanhas.json`](exemplo/campanhas.json)): `anunciante` e `campanhas[]` com `nome`, `canal`, `investimento`, `impressoes`, `cliques`, `conversoes`, `receita` e `criativos[]` (`nome`, `status`). Cliques acima das impressões são rejeitados como erro de registro. Requer Node 22.18+.

## Interface web e API JSON

O servidor escuta **só** em `127.0.0.1:5780` (nada sai da máquina, sem CDN, sem telemetria):

- `GET /` — a interface-objeto.
- `GET /api/health` → `{"ok":true,"agente":"ara578","porta":5780}`
- `GET /api/demo` — o resumo da demonstração em JSON.
- `POST /api/analisar` — corpo JSON no formato do exemplo; devolve o resumo (400 se inválido).

## Testes

```bash
make check   # testes + demo + gráfico conferido byte a byte
```

Testes com `node --test` cobrem métricas conferidas à mão, totais da demo, campanha sem cliques sem divisão por zero, validação, determinismo e o servidor (health/demo/POST/página).

## Privacidade

Local e privado, no padrão da família ARA 5xx: só biblioteca padrão da linguagem, zero dependências, nenhuma chamada de rede externa, nenhum dado enviado para nuvem. Os números são os que você registra no arquivo JSON ou envia para a API local — o agente calcula e organiza, não inventa audiência, receita nem resultado.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).

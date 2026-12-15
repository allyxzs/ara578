
// Interface-objeto: outdoor de beira de estrada com peças pregadas.
export const PAGINA = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<title>ARA 578 · Publicidade &amp; Marketing</title><style>
body{margin:0;background:linear-gradient(#a8c8e0 0 62%,#7a9a5a 62% 100%);min-height:100vh;font-family:Verdana,sans-serif;color:#26303a}
main{max-width:960px;margin:0 auto;padding:34px 16px 0}
.painel{background:#fdf6e3;border:10px solid #4a4a4a;border-radius:4px;box-shadow:0 16px 34px rgba(0,0,0,.35);padding:22px 28px;position:relative}
.painel h1{margin:0;font-size:34px;letter-spacing:1px;color:#c0392b;text-transform:uppercase}
.painel .sub{font-size:16px;margin:4px 0 14px}
.pecas{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin:16px 0}
.peca{background:#fff;border:1px solid #d8cfae;padding:12px;transform:rotate(-1.2deg);box-shadow:2px 3px 8px rgba(0,0,0,.18);position:relative}
.peca:nth-child(even){transform:rotate(1.1deg)}
.peca::before{content:"";position:absolute;top:-7px;left:50%;width:14px;height:14px;border-radius:50%;background:#c0392b;box-shadow:inset -2px -2px 3px rgba(0,0,0,.4)}
.peca b{display:block;font-size:15px}.peca span{font-size:13px;color:#5a6a76}
.postes{display:flex;justify-content:space-around}.postes i{width:26px;height:110px;background:#5a4632;display:block}
button{background:#c0392b;color:#fff;border:0;border-radius:6px;padding:12px 20px;font-size:16px;font-weight:bold;cursor:pointer}
#resumo{font-size:15px;line-height:1.55}small{color:#5a6a76}
</style></head><body><main>
<section class="painel"><h1>ARA 578</h1>
<p class="sub"><b>Publicidade &amp; Marketing</b> — campanhas, mídia, criativos e resultados, pregados neste outdoor local.</p>
<div class="pecas" id="pecas"><div class="peca"><b>Espaço disponível</b><span>Clique em “colocar no ar” para ver a demo.</span></div></div>
<p id="resumo"></p>
<button id="rodar">📣 Colocar a demo no ar</button>
<p><small>Local e privado (127.0.0.1:5780). CTR/CPC/CPA/ROAS calculados só dos números informados — nenhuma plataforma é consultada.</small></p>
</section><div class="postes"><i></i><i></i></div>
</main><script>
const brl=v=>"R$ "+v.toFixed(2).replace(".",",");
document.getElementById("rodar").onclick=async()=>{
 const r=await (await fetch("/api/demo")).json();
 pecas.innerHTML=r.campanhas.map(c=>'<div class="peca"><b>'+c.nome+'</b><span>'+c.canal+' · investido '+brl(c.investimento)+'<br>CTR '+c.ctr.toFixed(2).replace(".",",")+'% · CPA '+brl(c.cpa)+'<br>criativos: '+c.criativos.map(x=>x.nome+" ("+x.status+")").join("; ")+'</span></div>').join("");
 resumo.innerHTML="Total investido <b>"+brl(r.investimento)+"</b> · receita registrada <b>"+brl(r.receita)+"</b> · ROAS <b>"+r.roas.toFixed(2).replace(".",",")+"x</b> · melhor CTR: <b>"+r.melhorCtr+"</b> · menor CPA: <b>"+r.menorCpa+"</b>";
};
</script></body></html>`;

// Valida os arquivos data/*.js: estrutura, contagens, ids e duplicatas.
// Uso: node tools/validate.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), DATA = path.join(ROOT, "data");
const ESPERADO = { B1: 16, B2: 12, B3: 12, C1: 10, C2: 10, C3: 10, E1: 7, E2: 8, E3: 6, E4: 6, E5: 6, E6: 5, E7: 7, E8: 5 };
const files = fs.readdirSync(DATA).filter(f => /^[bce]\d\.js$/.test(f)).sort();
let erros = 0, tot = { resumos: 0, mapas: 0, cartoes: 0, questoes: 0, simulado: 0, discursiva: 0 };
const enunciados = new Map();
function err(f, m) { erros++; console.log("  ERRO " + f + ": " + m); }
console.log("bloco  temas resumos mapas cartoes questoes simulado(cota) discursiva  C/E questoes");
for (const f of files) {
  const src = fs.readFileSync(path.join(DATA, f), "utf8");
  const ctx = { ROTA: { blocks: [], add(b) { this.blocks.push(b); } } };
  try { vm.runInNewContext(src, ctx, { filename: f }); } catch (e) { err(f, "não executa: " + e.message); continue; }
  if (ctx.ROTA.blocks.length !== 1) { err(f, "esperava 1 chamada ROTA.add, achou " + ctx.ROTA.blocks.length); continue; }
  const b = ctx.ROTA.blocks[0], cod = b.bloco;
  if (!cod || cod.toLowerCase() + ".js" !== f) err(f, "campo bloco (" + cod + ") não bate com o nome do arquivo");
  const temas = new Set((b.temas || []).map(t => t.id));
  (b.temas || []).forEach(t => { if (!/^[bce]\d-\d\d$/.test(t.id)) err(f, "id de tema fora do padrão: " + t.id); if (t.id.slice(0, 2) !== cod.toLowerCase()) err(f, "tema " + t.id + " não pertence ao bloco " + cod); });
  const r = b.resumos || [], m = b.mapas || [], c = b.cartoes || [], q = b.questoes || [], s = b.simulado || [], d = b.discursiva || [];
  r.forEach(x => { if (!temas.has(x.id)) err(f, "resumo " + x.id + " sem tema correspondente"); if (!x.body || x.body.length < 800) err(f, "resumo " + x.id + " muito curto (" + (x.body || "").length + " chars)"); if (/`/.test(x.body || "")) err(f, "resumo " + x.id + " contém crase"); });
  m.forEach(x => { if (!Array.isArray(x) || x.length !== 5 || !Array.isArray(x[4])) err(f, "mapa malformado: " + JSON.stringify(x).slice(0, 60)); });
  c.forEach(x => { if (!Array.isArray(x) || x.length !== 3) err(f, "cartão malformado"); else if (!temas.has(x[0])) err(f, "cartão com tema inexistente: " + x[0]); });
  let nC = 0;
  const checkQ = (x, origem, i) => {
    if (typeof x.g !== "boolean") err(f, origem + " #" + i + " g não é booleano");
    if (!temas.has(x.t)) err(f, origem + " #" + i + " tema inexistente: " + x.t);
    if (!x.q || x.q.length < 25) err(f, origem + " #" + i + " enunciado curto");
    if (!x.e || x.e.length < 15) err(f, origem + " #" + i + " sem comentário");
    const k = (x.q || "").toLowerCase().replace(/\s+/g, " ").trim();
    if (enunciados.has(k)) err(f, origem + " #" + i + " enunciado repetido (" + enunciados.get(k) + ")"); else enunciados.set(k, f + ":" + origem + "#" + i);
    if (x.g) nC++;
  };
  q.forEach((x, i) => checkQ(x, "questao", i)); s.forEach((x, i) => checkQ(x, "simulado", i));
  d.forEach((x, i) => { if (!x.tema || !x.comando || !Array.isArray(x.padrao) || x.padrao.length < 3) err(f, "discursiva #" + i + " incompleta"); });
  if (s.length < (ESPERADO[cod] || 0)) err(f, "simulado abaixo da cota: " + s.length + "/" + ESPERADO[cod]);
  const ce = q.length + s.length ? Math.round(100 * nC / (q.length + s.length)) : 0;
  if (q.length + s.length && (ce < 35 || ce > 65)) err(f, "proporção CERTO/ERRADO desequilibrada: " + ce + "% certos");
  console.log(cod.padEnd(6), String(temas.size).padStart(5), String(r.length).padStart(7), String(m.length).padStart(5), String(c.length).padStart(7), String(q.length).padStart(8), (s.length + "(" + ESPERADO[cod] + ")").padStart(14), String(d.length).padStart(10), ("  " + ce + "% C"));
  tot.resumos += r.length; tot.mapas += m.length; tot.cartoes += c.length; tot.questoes += q.length; tot.simulado += s.length; tot.discursiva += d.length;
}
console.log("\nTotais:", JSON.stringify(tot), "| arquivos:", files.length + "/14", "| erros:", erros);
process.exit(erros ? 1 : 0);

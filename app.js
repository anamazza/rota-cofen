"use strict";
/* ============================================================
   Rota COFEN · Advogado — lógica do app
   Estrutura herdada do Rota Transpetro; conteúdo em data/*.js
   Sem persistência: o estado vive só enquanto a página está aberta.
   ============================================================ */

var APP_VER = "27/11/2026 · 65 normas na íntegra";
var PROVA = new Date(2027, 1, 28, 13, 0);      // 28/02/2027, turno da tarde
var INSC_FIM = new Date(2027, 0, 11, 23, 0);    // inscrições até 11/01/2027 23h
var PAG_FIM = new Date(2027, 0, 12, 23, 59);    // pagamento até 12/01/2027

var AREAS = {
  B: { nome: "Conhecimentos básicos", itens: 40, min: 10 },
  C: { nome: "Conhecimentos complementares", itens: 30, min: 8 },
  E: { nome: "Conhecimentos específicos", itens: 50, min: 12 }
};
var MIN_TOTAL = 34;
var CORTE_AC = 27;

var BLOCOS_INFO = [
  ["B1", "Língua Portuguesa", "B"], ["B2", "Raciocínio Lógico e Matemática", "B"], ["B3", "Noções de Informática", "B"],
  ["C1", "Legislação específica", "C"], ["C2", "Noções de Direito Constitucional", "C"], ["C3", "Noções de Direito Administrativo", "C"],
  ["E1", "Direito Constitucional", "E"], ["E2", "Direito Administrativo", "E"], ["E3", "Direito Civil", "E"], ["E4", "Direito Processual Civil", "E"],
  ["E5", "Direito do Trabalho e Processual do Trabalho", "E"], ["E6", "Legislação e ética na administração pública", "E"],
  ["E7", "Conselhos de fiscalização profissional", "E"], ["E8", "Redação jurídica e prática institucional", "E"]
];
var SIM_COTA = { B1: 16, B2: 12, B3: 12, C1: 10, C2: 10, C3: 10, E1: 7, E2: 8, E3: 6, E4: 6, E5: 6, E6: 5, E7: 7, E8: 5 };

/* ---- plano semanal (segunda a domingo) ---- */
var WEEKS = [
  [1, "30/11 – 06/12", "Identidade institucional: Lei 5.905/73, Decreto 94.406/87, conselhos de fiscalização (E7, C1) · Português: 45 min, 3×/sem.", "E7 C1 B1", "2026-11-30"],
  [2, "07/12 – 13/12", "Direito Administrativo I: regime jurídico, organização, atos administrativos, poderes (E2, C3)", "E2 C3 B1", "2026-12-07"],
  [3, "14/12 – 20/12", "Direito Administrativo II: Lei 14.133/2021, agentes públicos, responsabilidade civil do Estado (E2)", "E2 B1", "2026-12-14"],
  [4, "21/12 – 27/12", "Direito Constitucional I: direitos e garantias, remédios, organização do Estado e dos Poderes (E1) · semana leve de Natal", "E1 B2", "2026-12-21"],
  [5, "28/12 – 03/01", "Direito Constitucional II: controle de constitucionalidade, funções essenciais à Justiça, saúde arts. 196-200 (E1, C2)", "E1 C2 B2", "2026-12-28"],
  [6, "04/01 – 10/01", "Ética e legislação: improbidade, Lei 9.784, LAI, LGPD, Lei 12.846 (E6, C1) · ⚠️ inscrição até 11/01, pagamento até 12/01", "E6 C1 B2", "2027-01-04"],
  [7, "11/01 – 17/01", "Direito Civil I: LINDB, pessoas, bens, negócio jurídico, prescrição e decadência (E3)", "E3 B3", "2027-01-11"],
  [8, "18/01 – 24/01", "Direito Civil II: obrigações e contratos · Processo Civil I: jurisdição, sujeitos, Fazenda Pública, tutela provisória (E3, E4)", "E3 E4 B3", "2027-01-18"],
  [9, "25/01 – 31/01", "Processo Civil II: procedimento comum, sentença, cumprimento, recursos (E4) · 📝 simulado de 60 itens", "E4 B1", "2027-01-25"],
  [10, "01/02 – 07/02", "Direito do Trabalho: relação de emprego, contrato, jornada, salário, rescisão (E5) · RLM e Informática em revisão", "E5 B2 B3", "2027-02-01"],
  [11, "08/02 – 14/02", "Processo do Trabalho (E5) · Redação jurídica: parecer, nota técnica, redação oficial (E8) · treino de discursiva · Carnaval 09/02", "E5 E8", "2027-02-08"],
  [12, "15/02 – 21/02", "Revisão dirigida: conselhos, administrativo, constitucional (E7, E2, E1) · 📝 simulado completo de 120 itens em 4h", "E7 E2 E1 B3", "2027-02-15"],
  [13, "22/02 – 28/02", "Reta final: erros dos simulados, leitura seca da Lei 5.905, Decreto 94.406 e resoluções do Cofen, cartões · 🎯 PROVA 28/02 (tarde)", "C1 E7 E6", "2027-02-22"]
];
var DATAS = [
  ["02/12/2026", "Fim do prazo de impugnação do edital", new Date(2026, 11, 2)],
  ["21/12/2026", "Resultado preliminar da isenção e respostas às impugnações", new Date(2026, 11, 21)],
  ["11/01/2027", "Último dia de inscrição (até 23h)", INSC_FIM],
  ["12/01/2027", "Último dia para pagar a taxa (R$ 100,00)", PAG_FIM],
  ["26/01/2027", "Resultado preliminar das inscrições", new Date(2027, 0, 26)],
  ["03/02/2027", "Resultado definitivo das inscrições", new Date(2027, 1, 3)],
  ["23/02/2027", "Divulgação dos locais de prova", new Date(2027, 1, 23)],
  ["28/02/2027", "Provas objetiva e discursiva (tarde, 4h)", PROVA],
  ["01/03/2027", "Gabarito preliminar e padrão de resposta", new Date(2027, 2, 1)],
  ["02 e 03/03/2027", "Recursos contra o gabarito (um por item)", new Date(2027, 2, 3)],
  ["23/03/2027", "Gabarito definitivo e resultado preliminar da objetiva", new Date(2027, 2, 23)],
  ["02/04/2027", "Resultado definitivo da objetiva e lista para correção da discursiva", new Date(2027, 3, 2)],
  ["12/04/2027", "Resultado preliminar da discursiva", new Date(2027, 3, 12)],
  ["22 e 23/04/2027", "Envio dos títulos (upload, 10h às 18h)", new Date(2027, 3, 23)],
  ["12/05/2027", "Resultado definitivo dos títulos", new Date(2027, 4, 12)]
];

/* ---- agregação dos dados ---- */
var DB = { blocos: {}, temas: {}, resumos: [], mapas: [], cartoes: [], questoes: [], simulado: [], discursiva: [] };
(function build() {
  ROTA.blocks.forEach(function (b) {
    DB.blocos[b.bloco] = b;
    (b.temas || []).forEach(function (t) { t.bloco = b.bloco; DB.temas[t.id] = t; });
    (b.resumos || []).forEach(function (r) { r.bloco = b.bloco; DB.resumos.push(r); });
    (b.mapas || []).forEach(function (m) { DB.mapas.push({ id: m[0], cor: m[1], tit: m[2], sub: m[3], ramos: m[4], bloco: b.bloco }); });
    (b.cartoes || []).forEach(function (c) { DB.cartoes.push({ t: c[0], q: c[1], a: c[2], bloco: b.bloco }); });
    (b.questoes || []).forEach(function (q) { q.bloco = b.bloco; DB.questoes.push(q); });
    (b.simulado || []).forEach(function (q) { q.bloco = b.bloco; DB.simulado.push(q); });
    (b.discursiva || []).forEach(function (d) { d.bloco = b.bloco; DB.discursiva.push(d); });
  });
  // ordena pela ordem oficial dos blocos
  var ord = {}; BLOCOS_INFO.forEach(function (bi, i) { ord[bi[0]] = i; });
  function byB(a, b) { return (ord[a.bloco] || 0) - (ord[b.bloco] || 0); }
  DB.resumos.sort(byB); DB.mapas.sort(byB); DB.discursiva.sort(byB);
})();
function blocoNome(b) { for (var i = 0; i < BLOCOS_INFO.length; i++) if (BLOCOS_INFO[i][0] === b) return BLOCOS_INFO[i][1]; return b; }
function blocoArea(b) { for (var i = 0; i < BLOCOS_INFO.length; i++) if (BLOCOS_INFO[i][0] === b) return BLOCOS_INFO[i][2]; return "E"; }
function temaNome(t) { var x = DB.temas[t]; return x ? x.nome : (t || ""); }
function blocosComConteudo() { return BLOCOS_INFO.filter(function (bi) { return !!DB.blocos[bi[0]]; }).map(function (bi) { return bi[0]; }); }

/* ---- estado (só em memória) ---- */
var st = { read: {}, maps: {}, cards: {}, q: {}, hist: [], fs: 17, last: null, daily: { q: 0, c: 0, r: 0 }, sim: { cur: null, last: null, hist: [] }, theme: null };

/* ---- utilidades ---- */
function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function toast(m) { var t = document.getElementById("toast"); t.textContent = m; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 2200); }
function hoje() { return new Date(); }
function dias(a, b) { return Math.ceil((a - b) / 864e5); }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function com(e) { return esc(String(e || "").replace(/^\s*(certo|errado|correto|incorreto)\s*[.:;!-]\s*/i, "")); }
function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
function cor(p) { return p >= 70 ? "var(--acc-ink)" : (p >= 50 ? "var(--amber)" : "var(--red)"); }
function $(id) { return document.getElementById(id); }
function toggleTheme() {
  var r = document.documentElement, dark = r.getAttribute("data-theme") === "dark" || (!r.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
  r.setAttribute("data-theme", dark ? "light" : "dark");
}
function go(s) {
  document.querySelectorAll("section.scr").forEach(function (e) { e.classList.toggle("on", e.id === "scr-" + s); });
  document.querySelectorAll("nav.tab button").forEach(function (b) { b.classList.toggle("on", b.dataset.s === s); });
  if (s === "hoje") renderHoje();
  if (s === "ler" && $("lerView").style.display === "none") renderLer();
  if (s === "mapas") renderMapas();
  if (s === "cartoes" && !fc) renderFcHome();
  if (s === "testes") { if (!qz) renderQzCfg(); renderDisc(); }
  if (s === "sim") renderSim();
  window.scrollTo({ top: 0 });
}

/* ============================ HOJE ============================ */
function semanaAtual() {
  var h = hoje(), idx = 0;
  for (var i = 0; i < WEEKS.length; i++) { var p = WEEKS[i][4].split("-"); if (h >= new Date(+p[0], +p[1] - 1, +p[2])) idx = i + 1; }
  return idx;
}
function renderHoje() {
  var h = hoje(), dp = dias(PROVA, h), di = dias(INSC_FIM, h), sw = semanaAtual();
  $("hDays").textContent = dp >= 0 ? dp : "🎉";
  $("hdDays").textContent = dp >= 0 ? dp + " dias" : "prova feita";
  $("hLbl").textContent = dp >= 0 ? "dias para a prova · 28/02/2027, tarde" : "prova realizada — boa sorte no resultado!";
  var warn = "";
  if (di >= 0 && di <= 46) warn += "<div class='warn'>⚠️ Inscrição encerra em 11/01/2027 às 23h — faltam " + di + " dias. Pagamento até 12/01.</div>";
  if (dias(new Date(2026, 10, 27, 18), h) >= 0 && h >= new Date(2026, 10, 26)) warn += "<div class='warn'>Pedido de isenção da taxa só até 27/11/2026, 18h (CadÚnico ou doador de medula).</div>";
  $("hWarn").innerHTML = warn;
  var n = WEEKS.length, svg = "<svg width='340' height='34' viewBox='0 0 340 34' role='img' aria-label='Progresso das semanas'>";
  var step = 320 / (n - 1);
  svg += "<line x1='10' y1='14' x2='330' y2='14' stroke='var(--line)' stroke-width='3'/>";
  if (sw > 0) svg += "<line x1='10' y1='14' x2='" + (10 + Math.min(sw - 1, n - 1) * step) + "' y2='14' stroke='var(--acc)' stroke-width='3'/>";
  for (var i = 0; i < n; i++) {
    var x = 10 + i * step, cur = (i + 1 === sw);
    svg += "<circle cx='" + x + "' cy='14' r='" + (cur ? 6 : 4) + "' fill='" + (i + 1 <= sw ? "var(--acc)" : "var(--line)") + "'" + (cur ? " stroke='var(--acc-soft)' stroke-width='3'" : "") + "><title>Semana " + (i + 1) + "</title></circle>";
    if (cur) svg += "<text x='" + x + "' y='31' text-anchor='middle' font-size='10' font-weight='700' fill='var(--acc-ink)' font-family='system-ui'>S" + (i + 1) + "</text>";
  }
  svg += "</svg>";
  $("hPipe").innerHTML = svg;
  var w = (sw >= 1 && sw <= n) ? WEEKS[sw - 1] : null, el = $("hSemana");
  if (w) {
    var bl = w[3].split(" ").filter(function (b) { return DB.blocos[b]; });
    el.innerHTML = "<h3>📌 Semana " + w[0] + " · " + w[1] + "</h3><p style='margin:6px 0'>" + esc(w[2]) + "</p>" +
      "<div class='flex'>" + bl.map(function (b) { return "<button class='btn sm' onclick=\"abrirBloco('" + b + "')\">📖 " + b + " · " + esc(blocoNome(b)) + "</button>"; }).join("") + "</div>" +
      "<div class='flex' style='margin-top:10px'><button class='btn sm p' onclick=\"quizSemana('" + w[3] + "')\">✔ 20 itens da semana</button><button class='btn sm' onclick=\"cardsSemana('" + w[3] + "')\">🃏 cartões da semana</button></div>";
  } else if (h < new Date(2026, 10, 30)) {
    el.innerHTML = "<h3>Antes da semana 1</h3><p class='mut'>O plano começa em 30/11/2026. Até lá: leia o resumo do edital, faça a inscrição e comece pelos resumos de Conselhos de fiscalização (E7) e Lei 5.905/73 (C1).</p><div class='flex'><button class='btn sm' onclick=\"abrirBloco('E7')\">📖 E7</button><button class='btn sm' onclick=\"abrirBloco('C1')\">📖 C1</button></div>";
  } else el.innerHTML = "<h3>Plano de 30/11/2026 a 28/02/2027</h3><p class='mut'>Fora do período do cronograma.</p>";
  var c = $("hProva");
  c.innerHTML = "<h3>Como é a prova</h3><div style='overflow-x:auto'><table><tr><th>Área</th><th>Itens</th><th>Mínimo</th></tr>" +
    Object.keys(AREAS).map(function (k) { return "<tr><td>" + AREAS[k].nome + "</td><td class='num'>" + AREAS[k].itens + "</td><td class='num'>" + AREAS[k].min + "</td></tr>"; }).join("") +
    "<tr><td><b>Total</b></td><td class='num'><b>120</b></td><td class='num'><b>" + MIN_TOTAL + "</b></td></tr></table></div>" +
    "<p class='mut' style='margin:8px 0 0'>Itens CERTO/ERRADO: +1 acerto, −1 erro, 0 em branco. Só têm a discursiva corrigida os " + CORTE_AC + " primeiros da ampla concorrência (empates incluídos). Discursiva: 20 a 30 linhas, nota mínima 5,00. Títulos valem até 10 pontos.</p>";
  var rows = "<tr><th>Sem.</th><th>Período</th><th>Foco</th></tr>";
  WEEKS.forEach(function (wk, i) { rows += "<tr class='" + (i + 1 === sw ? "now" : "") + "'><td class='num'>" + wk[0] + "</td><td class='num' style='white-space:nowrap'>" + wk[1] + "</td><td>" + esc(wk[2]) + "</td></tr>"; });
  $("hTbl").innerHTML = rows;
  var dh = "<h3>Datas do edital</h3><table>";
  DATAS.forEach(function (d) { var past = d[2] < h; dh += "<tr style='" + (past ? "opacity:.5" : "") + "'><td class='num' style='white-space:nowrap'>" + d[0] + "</td><td>" + esc(d[1]) + (past ? " ✓" : "") + "</td></tr>"; });
  $("hDatas").innerHTML = dh + "</table><p class='mut' style='margin:8px 0 0'>Datas prováveis do Anexo I; acompanhe <a href='https://quadrix.org.br/informacoes/3002/' target='_blank' rel='noopener'>a página oficial</a>.</p>";
  $("appVer").textContent = "Última atualização: " + APP_VER;
}
function abrirBloco(b) { go("ler"); setLerMode("rsm"); var el = document.getElementById("grp-" + b); if (el) setTimeout(function () { el.scrollIntoView({ block: "start", behavior: "smooth" }); }, 60); }
function quizSemana(bs) { var set = {}; bs.split(" ").forEach(function (b) { set[b] = true; }); Object.keys(qzSel.blocos).forEach(function (b) { qzSel.blocos[b] = !!set[b]; }); qzSel.n = 20; go("testes"); setTesteMode("obj"); startQuiz(); }
function cardsSemana(bs) { go("cartoes"); renderFcHome(); var sel = $("fcSel"); if (sel) { sel.value = "B:" + bs.split(" ")[0]; } startCards(bs.split(" ")); }

/* ============================ LER ============================ */
var lerMode = "rsm";
function setLerMode(m) { lerMode = m; $("lerModoR").classList.toggle("on", m === "rsm"); $("lerModoL").classList.toggle("on", m === "leis"); $("q").style.display = m === "rsm" ? "" : "none"; $("qRes").innerHTML = ""; renderLer(); }
function renderLer() {
  var rows = "";
  if (lerMode === "rsm") {
    var lastB = "";
    DB.resumos.forEach(function (r) {
      if (r.bloco !== lastB) { lastB = r.bloco; rows += "<div class='cgroup' id='grp-" + r.bloco + "'>" + r.bloco + " · " + esc(blocoNome(r.bloco)) + "</div>"; }
      var lido = !!st.read[r.id];
      rows += "<button class='arow' onclick=\"openRsm('" + r.id + "')\"><span class='nb num' style='" + (lido ? "background:var(--acc);color:#fff" : "") + "'>" + (lido ? "✓" : "⚡") + "</span><span class='t'><b>" + esc(r.tit) + "</b><span class='mut'>" + esc(r.sub || "") + "</span></span><span class='ch'>›</span></button>";
    });
    if (!DB.resumos.length) rows = "<p class='mut'>Nenhum resumo carregado ainda.</p>";
  } else {
    var L = (typeof LEIS_INDEX !== "undefined") ? LEIS_INDEX : {};
    var grupos = [["Sistema Cofen, enfermagem e saúde", ["l5905", "l7498", "d94406", "l12514", "l6839", "rc726", "rc751", "rc507", "rc564", "rc706", "l8080", "l8142"]],
      ["Constituição, controle e remédios constitucionais", ["cf88", "l9868", "l9882", "l12016", "l13300", "l9507", "l4717", "l7347"]],
      ["Administrativo, ética e integridade", ["l9784", "dl200", "l14133", "l13303", "l8429", "l14230", "l12527", "d7724", "l13460", "l13709", "l12846", "d11129", "l12813", "d1171", "l8112", "l9873", "l8443", "l13874", "lcp95", "d12002"]],
      ["Civil e processo civil", ["lindb", "d9830", "cc", "cpc", "l6830", "l9289", "l10259", "l11419", "d20910", "l9307", "l13140", "l13146", "l10741", "l8906"]],
      ["Trabalho e processo do trabalho", ["clt", "l13467", "l6019", "l8036", "l4090", "l4749", "l605", "l12506", "l11788", "l5584", "dl779"]]];
    var usados = {};
    grupos.forEach(function (g) {
      var itens = g[1].filter(function (s) { return L[s]; });
      if (!itens.length) return;
      rows += "<div class='cgroup'>" + g[0] + "</div>";
      itens.forEach(function (s) { usados[s] = 1; rows += leiRow(s, L[s]); });
    });
    Object.keys(L).forEach(function (s) { if (!usados[s]) rows += leiRow(s, L[s]); });
    rows += "<p class='mut'>Textos compilados do Planalto e resoluções do site do Cofen, extraídos automaticamente. Trechos riscados (revogados) foram omitidos; confira sempre no site oficial em caso de dúvida.</p>";
  }
  $("lerRows").innerHTML = rows;
}
function leiRow(s, L) { return "<button class='arow' onclick=\"openLei('" + s + "')\"><span class='nb b'>§</span><span class='t'><b>" + esc(L.n) + "</b><span class='mut'>" + Math.round(L.chars / 1000) + " mil caracteres</span></span><span class='ch'>›</span></button>"; }
function showView() { $("lerList").style.display = "none"; $("lerView").style.display = "block"; }
function closeView() {
  $("lerView").style.display = "none"; $("lerList").style.display = "block"; $("rd").innerHTML = ""; $("rd").className = "reader"; $("artGo").style.display = "none"; $("secSel").style.display = "";
  curLei = null; renderLer(); window.scrollTo({ top: 0 });
}
function fontSz(d) { st.fs = Math.min(22, Math.max(14, (st.fs || 17) + d)); $("rd").style.setProperty("--fs", st.fs + "px"); }
function jumpSec() {
  var i = +$("secSel").value;
  if (curLei && curLei.paged) { curLei.sec = i; renderLeiSec(); return; }
  var t = $("sec" + i); if (t) t.scrollIntoView({ block: "start", behavior: "smooth" });
}

/* ---- resumos ---- */
function openRsm(id) {
  var r = null; DB.resumos.forEach(function (x) { if (x.id === id) r = x; }); if (!r) return;
  go("ler"); showView(); $("secSel").style.display = "none"; $("artGo").style.display = "none";
  st.read[id] = true; st.daily.r++;
  var tema = DB.temas[id];
  var html = "<span class='tag'>" + r.bloco + " · " + esc(blocoNome(r.bloco)) + "</span>" + (tema && tema.edital ? " <span class='tag b'>edital " + esc(tema.edital) + "</span>" : "") +
    "<h2 style='margin:8px 0 2px'>" + esc(r.tit) + "</h2><p class='mut' style='margin:0 0 10px'>" + esc(r.sub || "") + "</p>";
  var leis = (r.leis || []).filter(function (s) { return typeof LEIS_INDEX !== "undefined" && LEIS_INDEX[s]; });
  var acts = "<div class='flex' style='margin:0 0 14px'>";
  acts += "<button class='btn sm p' onclick=\"quizTema('" + id + "')\">✔ Itens deste tema</button>";
  acts += "<button class='btn sm' onclick=\"cardsTema('" + id + "')\">🃏 Cartões</button>";
  leis.forEach(function (s) { acts += "<button class='btn sm' onclick=\"openLei('" + s + "','" + id + "')\">§ " + esc(LEIS_INDEX[s].n.split(" — ")[0]) + "</button>"; });
  acts += "</div>";
  html += acts + r.body + "<div class='fim'><button class='btn p' onclick='closeView()'>✓ Voltar aos resumos</button></div>";
  var rd = $("rd"); rd.className = "reader rin"; rd.style.setProperty("--fs", (st.fs || 17) + "px"); rd.innerHTML = html;
  window.scrollTo({ top: 0 });
}
var qTimer = null, RSMTXT = null;
function doSearch() {
  clearTimeout(qTimer);
  qTimer = setTimeout(function () {
    var q = $("q").value.trim().toLowerCase(), out = $("qRes");
    if (q.length < 3) { out.innerHTML = ""; return; }
    if (!RSMTXT) RSMTXT = DB.resumos.map(function (r) { return (r.tit + " " + (r.sub || "") + " " + (r.tags || "") + " " + r.body.replace(/<[^>]+>/g, " ")).toLowerCase(); });
    var res = [];
    RSMTXT.forEach(function (t, i) { var ix = t.indexOf(q); if (ix >= 0) res.push({ r: DB.resumos[i], sn: t.slice(Math.max(0, ix - 50), ix + q.length + 80) }); });
    if (!res.length) { out.innerHTML = "<p class='mut'>Nada encontrado para “" + esc(q) + "”.</p>"; return; }
    out.innerHTML = "<div class='mut' style='margin-bottom:8px'>" + res.length + " resumo(s)</div>" + res.slice(0, 20).map(function (x) {
      return "<button class='arow' onclick=\"openRsm('" + x.r.id + "')\"><span class='nb'>⚡</span><span class='t'><b>" + esc(x.r.tit) + "</b><span class='mut'>…" + esc(x.sn) + "…</span></span><span class='ch'>›</span></button>";
    }).join("");
  }, 300);
}

/* ---- leis na íntegra ---- */
var curLei = null, LEI_CACHE = {};
function openLei(slug, voltarRsm) {
  var L = LEIS_INDEX[slug]; if (!L) { toast("Lei não disponível"); return; }
  go("ler"); showView(); $("secSel").style.display = ""; $("artGo").style.display = "";
  var rd = $("rd"); rd.className = "reader"; rd.style.setProperty("--fs", (st.fs || 17) + "px");
  rd.innerHTML = "<p class='mut'>Carregando " + esc(L.n) + "…</p>";
  function pronto(d) {
    var linhas = d.t.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    var secs = [], atual = { t: "Abertura", p: [] };
    linhas.forEach(function (ln) {
      if (/^(T[ÍI]TULO|CAP[ÍI]TULO|LIVRO|PARTE|Se[çc][ãa]o [IVXLC\d]|Subse[çc][ãa]o|ANEXO|DISPOSI[ÇC][ÕO]ES (FINAIS|TRANSIT))/i.test(ln) && ln.length < 120) {
        if (atual.p.length) secs.push(atual);
        atual = { t: ln, p: [] };
      } else {
        // junta "TÍTULO X" ao nome que vem na linha seguinte
        if (!atual.p.length && /^(T[ÍI]TULO|CAP[ÍI]TULO|LIVRO|PARTE|Se[çc][ãa]o|Subse[çc][ãa]o)\b/i.test(atual.t) && atual.t.length < 40 && ln.length < 120 && !/^Art/i.test(ln) && atual.t.indexOf(" — ") < 0) { atual.t = atual.t + " — " + ln; return; }
        atual.p.push(ln);
      }
    });
    if (atual.p.length) secs.push(atual);
    if (secs.length < 2) secs = [{ t: L.n, p: linhas }];
    curLei = { slug: slug, nome: L.n, secs: secs, paged: d.t.length > 220000, sec: 0, voltar: voltarRsm || null };
    var sel = $("secSel");
    sel.innerHTML = secs.map(function (s, i) { return "<option value='" + i + "'>" + (i + 1) + ". " + esc(s.t.slice(0, 60)) + "</option>"; }).join("");
    renderLeiSec();
  }
  if (LEI_CACHE[slug]) { pronto(LEI_CACHE[slug]); return; }
  fetch("data/leis/" + slug + ".json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { LEI_CACHE[slug] = d; pronto(d); })
    .catch(function () { rd.innerHTML = "<p class='mut'>Não foi possível carregar o texto da lei (sem conexão?). <a href='" + esc(L.url) + "' target='_blank' rel='noopener'>Abrir no Planalto</a>.</p>"; });
}
function artId(ln) { var m = /^Art\.?\s*(\d+(?:\.\d{3})*)/i.exec(ln); return m ? m[1].replace(/\./g, "") : null; }
function indexArts(c) {
  if (c.artPick) return;
  var serie = 0, prev = 0, cont = [0], occ = {}; // occ[a] = [{serie, n, sec}]
  c.secs.forEach(function (s, k) { s.p.forEach(function (p) {
    var a = artId(p); if (!a) return;
    var n = parseInt(a, 10);
    if (n <= prev && n <= 5) { serie++; cont.push(0); } // numeração recomeçou (novo texto dentro da mesma norma)
    prev = n; cont[serie]++;
    (occ[a] = occ[a] || []).push({ serie: serie, n: occ[a] ? occ[a].length + 1 : 1, sec: k });
  }); });
  c.artPick = {}; c.artSec = {};
  Object.keys(occ).forEach(function (a) {
    var best = occ[a][0]; occ[a].forEach(function (o) { if (cont[o.serie] > cont[best.serie]) best = o; });
    c.artPick[a] = best.n; c.artSec[a] = best.sec;
  });
}
function renderLeiSec() {
  var c = curLei, rd = $("rd"), html = "";
  var secs = c.paged ? [c.secs[c.sec]] : c.secs;
  var topo = "<h2 style='font-family:var(--ui);font-size:1.05em;margin:0 0 4px'>" + esc(c.nome) + "</h2><p class='mut' style='font-family:var(--ui);margin:0 0 10px'>" + (c.voltar ? "<button class='btn sm' onclick=\"openRsm('" + c.voltar + "')\">← voltar ao resumo</button> " : "") + (c.paged ? "Texto longo: navegue por seção no seletor acima ou digite o artigo." : "") + "</p>";
  html += topo;
  // quando a norma repete a numeração (CF + ADCT, resolução + código anexo), o id "art-N" fica com a ocorrência
  // da sequência de artigos mais longa (texto principal da CF; código anexo nas resoluções); as outras ganham sufixo
  indexArts(c);
  var visto = {};
  c.secs.forEach(function (s, k) {
    var i = c.paged ? c.sec : k;
    var mostra = c.paged ? (k === c.sec) : true;
    if (mostra) html += "<h2 class='sec' id='sec" + i + "'>" + esc(s.t) + "</h2>";
    s.p.forEach(function (p) {
      var a = artId(p);
      if (a) { visto[a] = (visto[a] || 0) + 1; var aid = (visto[a] === c.artPick[a]) ? a : a + "-" + visto[a]; }
      if (!mostra) return;
      if (a) html += "<p class='art' id='art-" + aid + "'>" + esc(p).replace(/^(Art\.?\s*[\d.]+[ºo°]?(?:-[A-Z])?)/i, "<b class='an'>$1</b>") + "</p>";
      else html += "<p>" + esc(p) + "</p>";
    });
  });
  if (c.paged) html += "<div class='flex' style='justify-content:center;margin:20px 0'>" + (c.sec > 0 ? "<button class='btn' onclick='curLei.sec--;renderLeiSec()'>← Seção anterior</button>" : "") + (c.sec < c.secs.length - 1 ? "<button class='btn p' onclick='curLei.sec++;renderLeiSec()'>Próxima seção →</button>" : "") + "</div>";
  html += "<div class='fim'><button class='btn p' onclick='closeView()'>✓ Voltar</button></div>";
  rd.innerHTML = html;
  $("secSel").value = c.paged ? c.sec : 0;
  if (!c.paged) {
    var sel = $("secSel"), io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) sel.value = e.target.id.replace("sec", ""); }); }, { rootMargin: "0px 0px -70% 0px" });
    rd.querySelectorAll("h2.sec").forEach(function (h) { io.observe(h); });
  }
  window.scrollTo({ top: 0 });
}
function goArt() {
  var n = $("artGo").value.replace(/\D/g, ""); if (!n || !curLei) return;
  if (curLei.paged) {
    indexArts(curLei);
    var found = (n in curLei.artSec) ? curLei.artSec[n] : -1;
    if (found < 0) { toast("Artigo " + n + " não encontrado"); return; }
    curLei.sec = found; renderLeiSec();
  }
  setTimeout(function () { var el = $("art-" + n); if (el) { el.scrollIntoView({ block: "start" }); el.innerHTML = "<mark>" + el.innerHTML + "</mark>"; } else toast("Artigo " + n + " não encontrado"); }, 30);
}

/* ============================ MAPAS ============================ */
var mapFiltro = "";
function renderMapas() {
  var bs = []; DB.mapas.forEach(function (m) { if (bs.indexOf(m.bloco) < 0) bs.push(m.bloco); });
  $("mapFiltro").innerHTML = "<button class='tchip " + (!mapFiltro ? "on" : "") + "' onclick=\"mapFiltro='';renderMapas()\">Todos</button>" + bs.map(function (b) { return "<button class='tchip " + (mapFiltro === b ? "on" : "") + "' onclick=\"mapFiltro='" + b + "';renderMapas()\">" + b + "</button>"; }).join("");
  var list = DB.mapas.filter(function (m) { return !mapFiltro || m.bloco === mapFiltro; });
  $("mapList").innerHTML = list.map(function (m) {
    var ok = !!st.maps[m.id];
    return "<details class='card mapc' style='--mc:" + m.cor + "'><summary><span class='dot'></span><span style='flex:1'><b>" + m.tit + "</b><span class='mut' style='display:block'>" + m.bloco + " · " + m.sub + "</span></span>" +
      "<label class='mut' style='display:flex;gap:6px;align-items:center' onclick='event.stopPropagation()'><input type='checkbox' " + (ok ? "checked" : "") + " onchange=\"st.maps['" + m.id + "']=this.checked\"> revisado</label></summary>" +
      m.ramos.map(function (b) { return "<div class='branch'><b class='bt'>" + b[0] + "</b><ul>" + b[1].split("|").map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul></div>"; }).join("") + "</details>";
  }).join("") || "<p class='mut'>Nenhum mapa neste bloco.</p>";
}

/* ============================ CARTÕES ============================ */
var fc = null;
function renderFcHome() {
  var dom = 0, tot = DB.cartoes.length;
  DB.cartoes.forEach(function (c, i) { if ((st.cards[i] || 0) >= 3) dom++; });
  var opts = "<option value=''>Todos os blocos</option>";
  blocosComConteudo().forEach(function (b) {
    opts += "<optgroup label='" + b + " · " + esc(blocoNome(b)) + "'><option value='B:" + b + "'>Todo o bloco " + b + "</option>";
    (DB.blocos[b].temas || []).forEach(function (t) { if (DB.cartoes.some(function (c) { return c.t === t.id; })) opts += "<option value='T:" + t.id + "'>" + esc(t.nome) + "</option>"; });
    opts += "</optgroup>";
  });
  $("fcHome").innerHTML = "<div class='card'><div class='flex'><div><b class='num' style='font-size:22px'>" + dom + "</b><span class='mut'> / " + tot + " dominados nesta sessão</span></div></div>" +
    "<div class='bar' style='margin:10px 0 14px'><i style='width:" + pct(dom, tot) + "%'></i></div>" +
    "<div class='flex'><select id='fcSel' class='search' style='flex:1'>" + opts + "</select><button class='btn p' onclick='startCards()'>Revisar 15</button></div>" +
    "<p class='mut' style='margin-bottom:0'>Errou, o cartão volta ao início; acertou 3 vezes, está dominado. Os menos dominados vêm primeiro.</p></div>";
}
function cardsTema(t) { go("cartoes"); renderFcHome(); $("fcSel").value = "T:" + t; startCards(); }
function startCards(blocos) {
  var v = $("fcSel") ? $("fcSel").value : "", pool = [];
  DB.cartoes.forEach(function (c, i) {
    if (blocos) { if (blocos.indexOf(c.bloco) >= 0) pool.push(i); return; }
    if (!v) pool.push(i); else if (v.indexOf("B:") === 0 && c.bloco === v.slice(2)) pool.push(i); else if (v.indexOf("T:") === 0 && c.t === v.slice(2)) pool.push(i);
  });
  pool.sort(function (a, b) { return (st.cards[a] || 0) - (st.cards[b] || 0) || Math.random() - .5; });
  fc = { list: pool.slice(0, 15), i: 0, ok: 0 };
  if (!fc.list.length) { fc = null; toast("Sem cartões nessa seleção"); return; }
  $("fcHome").style.display = "none"; $("fcRun").style.display = "block"; showCard();
}
function showCard() {
  var i = fc.list[fc.i], c = DB.cartoes[i];
  $("fcRun").innerHTML = "<p class='mut num'>" + (fc.i + 1) + " / " + fc.list.length + " · " + c.bloco + " · " + esc(temaNome(c.t)) + "</p>" +
    "<div class='fcard' id='fcEl' onclick='flipCard()'><div class='inner'><div class='fface'><span class='mut'>pergunta — toque para virar</span><span class='fq'>" + esc(c.q) + "</span></div>" +
    "<div class='fface back'><span class='mut'>resposta</span><span class='fa'>" + esc(c.a) + "</span></div></div></div>" +
    "<div class='flex' id='fcBtns' style='visibility:hidden'><button class='btn danger' style='flex:1' onclick='gradeCard(false)'>✘ Errei</button><button class='btn p' style='flex:1' onclick='gradeCard(true)'>✔ Acertei</button></div>" +
    "<p style='text-align:center;margin-top:14px'><button class='btn sm' onclick='endCards()'>Encerrar</button></p>";
}
function flipCard() { $("fcEl").classList.toggle("flip"); $("fcBtns").style.visibility = "visible"; }
function gradeCard(ok) {
  var i = fc.list[fc.i]; st.cards[i] = ok ? Math.min(3, (st.cards[i] || 0) + 1) : 0; if (ok) fc.ok++; st.daily.c++;
  fc.i++;
  if (fc.i < fc.list.length) showCard();
  else $("fcRun").innerHTML = "<div class='card' style='text-align:center'><div class='big num' style='color:var(--acc-ink)'>" + fc.ok + " / " + fc.list.length + "</div><p class='mut'>cartões acertados nesta rodada</p><button class='btn p' onclick='endCards()'>Concluir</button></div>";
}
function endCards() { fc = null; $("fcRun").style.display = "none"; $("fcHome").style.display = "block"; renderFcHome(); }

/* ============================ TESTES (C/E) ============================ */
var testeMode = "obj";
function setTesteMode(m) { testeMode = m; $("tModoO").classList.toggle("on", m === "obj"); $("tModoD").classList.toggle("on", m === "disc"); $("tObj").style.display = m === "obj" ? "" : "none"; $("tDisc").style.display = m === "disc" ? "" : "none"; if (m === "disc") renderDisc(); }
var qzSel = { blocos: {}, n: 10 }, qz = null;
blocosComConteudo().forEach(function (b) { qzSel.blocos[b] = true; });
function renderQzCfg() {
  var chips = blocosComConteudo().map(function (b) { return "<button class='tchip " + (qzSel.blocos[b] ? "on" : "") + "' title='" + esc(blocoNome(b)) + "' onclick=\"qzBloco('" + b + "')\">" + b + "</button>"; }).join("");
  var ns = [10, 20, 40].map(function (n) { return "<button class='tchip " + (qzSel.n === n ? "on" : "") + "' onclick='qzSel.n=" + n + ";renderQzCfg()'>" + n + "</button>"; }).join("");
  var tot = DB.questoes.filter(function (q) { return qzSel.blocos[q.bloco]; }).length;
  $("qzCfg").innerHTML = "<h3>Montar teste</h3><div class='flex' style='margin:10px 0 4px'><button class='tchip' onclick=\"qzPreset('E')\">Só específicos</button><button class='tchip' onclick=\"qzPreset('C')\">Só complementares</button><button class='tchip' onclick=\"qzPreset('B')\">Só básicos</button><button class='tchip' onclick=\"qzPreset('all')\">Tudo</button></div>" +
    "<p class='mut' style='margin:2px 0 4px'>Com tudo marcado, tocar num bloco seleciona <b>só ele</b>. Toque para marcar/desmarcar. Passe o dedo sobre a sigla para ver o nome.</p><div class='flex' style='margin:6px 0 10px'>" + chips + "</div>" +
    "<div class='flex'><span class='mut'>Itens:</span>" + ns + "<span class='sp'></span><button class='btn p' onclick='startQuiz()'>Começar</button></div><p class='mut num' style='margin:8px 0 0'>" + tot + " itens disponíveis na seleção. Pontuação como na prova: +1, −1, 0.</p>";
  renderQzStats();
}
function qzBloco(b) {
  var ks = Object.keys(qzSel.blocos), todos = ks.every(function (k) { return qzSel.blocos[k]; });
  if (todos) { ks.forEach(function (k) { qzSel.blocos[k] = (k === b); }); toast("Só " + b + " — “Tudo” volta ao normal"); } else qzSel.blocos[b] = !qzSel.blocos[b];
  renderQzCfg();
}
function qzPreset(a) { Object.keys(qzSel.blocos).forEach(function (b) { qzSel.blocos[b] = (a === "all") || blocoArea(b) === a; }); renderQzCfg(); }
function quizTema(t) { var list = []; DB.questoes.forEach(function (q, i) { if (q.t === t) list.push(i); }); if (!list.length) { toast("Sem itens deste tema ainda"); return; } go("testes"); setTesteMode("obj"); startQuiz(shuffle(list)); }
function renderQzStats() {
  var el = $("qzStats"), por = {}, any = false;
  DB.questoes.forEach(function (q, i) { var s = st.q[i]; if (!s) return; any = true; por[q.bloco] = por[q.bloco] || [0, 0]; por[q.bloco][s.ult ? 0 : 1]++; });
  if (!any) { el.style.display = "none"; return; }
  el.style.display = "block";
  var html = "<h3>Prontidão por bloco (nesta sessão)</h3><p class='mut' style='margin:-2px 0 8px'>Acerto pela última tentativa de cada item.</p><table><tr><th>Bloco</th><th>Resp.</th><th>Acerto</th></tr>";
  BLOCOS_INFO.forEach(function (bi) { var s = por[bi[0]]; if (!s) return; var tt = s[0] + s[1], p = pct(s[0], tt); html += "<tr><td><b>" + bi[0] + "</b> · " + bi[1] + "</td><td class='num'>" + tt + "</td><td class='num' style='font-weight:700;color:" + cor(p) + "'>" + p + "%</td></tr>"; });
  html += "</table>";
  if (st.hist.length) { html += "<h3 style='margin-top:14px'>Últimos testes</h3><table>"; st.hist.slice(-6).reverse().forEach(function (h) { html += "<tr><td class='num'>" + h.d + "</td><td class='num'>" + h.ok + " certos · " + h.err + " errados · " + h.br + " em branco</td><td class='num' style='font-weight:700'>saldo " + (h.ok - h.err) + "/" + h.n + "</td></tr>"; }); html += "</table>"; }
  el.innerHTML = html;
}
function startQuiz(list) {
  if (!list) { list = []; DB.questoes.forEach(function (q, i) { if (qzSel.blocos[q.bloco]) list.push(i); }); shuffle(list); if (qzSel.n) list = list.slice(0, qzSel.n); }
  if (!list.length) { toast("Escolha ao menos um bloco"); return; }
  qz = { list: list, i: 0, ok: 0, err: 0, br: 0, wrong: [] };
  $("qzCfg").style.display = "none"; $("qzStats").style.display = "none"; $("qzRun").style.display = "block"; showQ();
}
function showQ() {
  var qi = qz.list[qz.i], q = DB.questoes[qi];
  $("qzRun").innerHTML = "<p class='mut num'>Item " + (qz.i + 1) + " de " + qz.list.length + " · " + q.bloco + " · " + esc(temaNome(q.t)) + "</p>" +
    "<p class='mut' style='margin:0 0 2px'>Julgue o item:</p><div class='item'>" + esc(q.q) + "</div>" +
    "<div class='ce'><button id='opC' onclick='resp(true)'>CERTO</button><button id='opE' onclick='resp(false)'>ERRADO</button><button id='opB' onclick='resp(null)' style='flex:.7;font-weight:600'>em branco</button></div>" +
    "<div id='qExp'></div><div class='flex' style='margin-top:12px'><span class='mut num'>Saldo: " + (qz.ok - qz.err) + " (" + qz.ok + " C · " + qz.err + " E · " + qz.br + " br.)</span><span class='sp'></span><button class='btn sm' onclick='endQuiz()'>Encerrar</button><button class='btn p' id='qNext' style='display:none' onclick='nextQ()'>Próximo →</button></div>";
  window.scrollTo({ top: 0 });
}
function resp(v) {
  var qi = qz.list[qz.i], q = DB.questoes[qi];
  ["opC", "opE", "opB"].forEach(function (id) { $(id).disabled = true; });
  $(q.g ? "opC" : "opE").classList.add("ok");
  var certo = (v === q.g), branco = (v === null);
  if (branco) { qz.br++; $("opB").classList.add("pick"); }
  else if (certo) qz.ok++; else { qz.err++; $(v ? "opC" : "opE").classList.add("bad"); qz.wrong.push(qi); }
  if (!branco) { st.q[qi] = { ult: certo }; st.daily.q++; }
  $("qExp").innerHTML = "<div class='exp " + (!branco && !certo ? "bad" : "") + "'><b>" + (branco ? "Em branco (0). Gabarito: " : (certo ? "✔ Correto (+1). " : "✘ Errado (−1). Gabarito: ")) + (branco || !certo ? (q.g ? "CERTO" : "ERRADO") + "." : "") + "</b> " + com(q.e) +
    (DB.resumos.some(function (r) { return r.id === q.t; }) ? "<div style='margin-top:8px'><button class='btn sm' onclick=\"openRsm('" + q.t + "')\">⚡ Resumo do tema</button></div>" : "") + "</div>";
  var nx = $("qNext"); nx.style.display = "inline-block"; nx.textContent = (qz.i + 1 < qz.list.length) ? "Próximo →" : "Ver resultado";
}
function nextQ() { qz.i++; if (qz.i < qz.list.length) showQ(); else fimQuiz(); }
function fimQuiz() {
  var n = qz.list.length, saldo = qz.ok - qz.err, d = hoje(), p = pct(qz.ok, n);
  st.hist.push({ d: ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2), n: n, ok: qz.ok, err: qz.err, br: qz.br });
  var msg = p >= 70 ? "Ritmo de aprovação: acima de 70% de acerto líquido." : (p >= 50 ? "Na zona do corte: cada erro custa um acerto. Revise o que errou e considere deixar em branco quando estiver só adivinhando." : "Abaixo do necessário: abra os resumos dos temas errados e refaça só os erros.");
  $("qzRun").innerHTML = "<div style='text-align:center;padding:8px 0'><div class='big num' style='color:" + cor(p) + "'>saldo " + saldo + " / " + n + "</div><p class='mut num'>" + qz.ok + " certos · " + qz.err + " errados · " + qz.br + " em branco</p><p>" + msg + "</p><div class='flex' style='justify-content:center'>" +
    (qz.wrong.length ? "<button class='btn' onclick='startQuiz(" + JSON.stringify(qz.wrong) + ")'>Refazer erradas (" + qz.wrong.length + ")</button>" : "") + "<button class='btn p' onclick='endQuiz()'>Novo teste</button></div></div>";
}
function endQuiz() { qz = null; $("qzRun").style.display = "none"; $("qzCfg").style.display = "block"; renderQzCfg(); }

/* ============================ DISCURSIVA ============================ */
var discOpen = null, discPad = {};
function renderDisc() {
  var el = $("tDisc"); if (!el || testeMode !== "disc") return;
  var html = "<div class='card'><h3>Como a discursiva é corrigida</h3><p class='mut' style='margin:0 0 6px'>Texto dissertativo de <b>20 a 30 linhas</b> sobre os conhecimentos específicos (item 19.2.4.1). Nota = [(CAC × 7) + (OT × 1,5) + (DLP × 1,5)] ÷ 3, cada critério de 0 a 3. Aprovação com nota ≥ 5,00.</p>" +
    "<ul class='mut' style='margin:0;padding-left:18px'><li><b>CAC</b> (conteúdo e atendimento ao comando) vale 70% da nota: responda a <b>todos</b> os pontos pedidos, na ordem, com fundamento legal.</li><li><b>OT</b> (organização): introdução, um parágrafo por ponto do comando, conclusão.</li><li><b>DLP</b> (língua): norma-padrão, sem rasuras; letra legível, caneta azul ou preta.</li><li>Zero: fuga ao tema, menos de 20 linhas, marca identificadora, texto a lápis.</li></ul></div>";
  if (!DB.discursiva.length) { el.innerHTML = html + "<p class='mut'>Nenhum tema de discursiva carregado.</p>"; return; }
  var lastB = "";
  DB.discursiva.forEach(function (d, i) {
    if (d.bloco !== lastB) { lastB = d.bloco; html += "<div class='cgroup'>" + d.bloco + " · " + esc(blocoNome(d.bloco)) + "</div>"; }
    var open = discOpen === i;
    html += "<div class='card' style='padding:12px 14px'><button class='arow' style='border:0;padding:0;margin:0;background:none;box-shadow:none' onclick='discOpen=" + (open ? "null" : i) + ";discPad={};renderDisc()'><span class='nb a'>✎</span><span class='t'><b>" + esc(d.tema) + "</b></span><span class='ch'>" + (open ? "▾" : "›") + "</span></button>";
    if (open) {
      html += "<div style='margin-top:10px'><p class='mut' style='margin:0 0 4px;font-weight:700'>Comando</p><p style='margin:0 0 10px;white-space:pre-line'>" + esc(d.comando) + "</p>" +
        (d.dicas ? "<div class='exp' style='margin:0 0 10px'><b>Como estruturar.</b> " + esc(d.dicas) + "</div>" : "") +
        "<textarea class='redacao' id='red" + i + "' placeholder='Escreva aqui para treinar (o texto não é salvo). Na prova, 20 a 30 linhas manuscritas de cerca de 80 caracteres.' oninput='contaRed(" + i + ")'></textarea><p class='mut num' id='redCnt" + i + "' style='margin:4px 0 10px'>0 palavras · 0 caracteres · ≈ 0 linhas</p>" +
        "<button class='btn sm' onclick='discPad[" + i + "]=!discPad[" + i + "];renderDisc()'>" + (discPad[i] ? "Ocultar padrão de resposta" : "Ver padrão de resposta") + "</button>" +
        (discPad[i] ? "<ol style='margin:10px 0 0;padding-left:20px'>" + (d.padrao || []).map(function (p) { return "<li style='margin:6px 0'>" + esc(p) + "</li>"; }).join("") + "</ol>" : "") + "</div>";
    }
    html += "</div>";
  });
  el.innerHTML = html;
}
function contaRed(i) {
  var t = $("red" + i).value, w = t.trim() ? t.trim().split(/\s+/).length : 0, c = t.length, l = Math.ceil(c / 80);
  var cl = l < 20 ? "var(--red)" : (l > 30 ? "var(--red)" : "var(--acc-ink)");
  $("redCnt" + i).innerHTML = w + " palavras · " + c + " caracteres · <b style='color:" + cl + "'>≈ " + l + " linhas</b> (meta: 20 a 30)";
}

/* ============================ SIMULADO ============================ */
var SEG_Q = 100; /* 120 itens em ~3h20 deixa 40 min para a discursiva dentro das 4h */
var simSel = { n: 120, modo: "prova" }, simTick = null, revTodas = false;
function simPool(n) {
  // monta a lista na ordem da prova: básicos, complementares, específicos; proporção do edital
  var fator = n / 120, out = [];
  BLOCOS_INFO.forEach(function (bi) {
    var b = bi[0], itens = []; DB.simulado.forEach(function (q, i) { if (q.bloco === b) itens.push(i); });
    var k = Math.round((SIM_COTA[b] || 0) * fator);
    shuffle(itens); out = out.concat(itens.slice(0, k));
  });
  return out;
}
function renderSim() {
  var c = st.sim.cur;
  if (c) { mostraSim("simRun"); renderSimRun(); ligaRelogio(); return; }
  paraRelogio();
  mostraSim("simHome");
  var disp = {}; DB.simulado.forEach(function (q) { disp[q.bloco] = (disp[q.bloco] || 0) + 1; });
  var faltam = BLOCOS_INFO.filter(function (bi) { return (disp[bi[0]] || 0) < SIM_COTA[bi[0]]; }).map(function (bi) { return bi[0]; });
  var h = "<div class='card'><h3>Simulado no formato da prova</h3><p class='mut' style='margin:0 0 10px'>Itens inéditos certo/errado, na proporção do edital (40 básicos · 30 complementares · 50 específicos), com +1/−1/0 e apuração dos mínimos por área. Relógio de " + Math.round(SEG_Q / 60 * 10) / 10 + " min por item.</p>" +
    "<p class='mut' style='margin:0 0 6px;font-weight:700'>Tamanho</p><div class='flex'>" + [30, 60, 120].map(function (n) { return "<button class='tchip " + (simSel.n === n ? "on" : "") + "' onclick='simSel.n=" + n + ";renderSim()'>" + n + " itens</button>"; }).join("") + "</div>" +
    "<p class='mut' style='margin:10px 0 6px;font-weight:700'>Modo</p><div class='flex'>" + [["prova", "Prova (gabarito só no fim)"], ["treino", "Treino (gabarito a cada item)"]].map(function (m) { return "<button class='tchip " + (simSel.modo === m[0] ? "on" : "") + "' onclick=\"simSel.modo='" + m[0] + "';renderSim()\">" + m[1] + "</button>"; }).join("") + "</div>" +
    "<div class='flex' style='margin-top:14px'><button class='btn p' onclick='startSim()'>Iniciar simulado</button><span class='mut num'>" + DB.simulado.length + " itens de simulado disponíveis" + (faltam.length ? " · cota incompleta em " + faltam.join(", ") : "") + "</span></div></div>";
  if (st.sim.last) h += "<div class='card'><h3>Último resultado</h3>" + simResumoHtml(st.sim.last) + "<button class='btn sm' style='margin-top:8px' onclick='mostraSim(\"simRes\");renderSimRes()'>Ver gabarito comentado</button></div>";
  if (st.sim.hist.length) { h += "<div class='card'><h3>Histórico (nesta sessão)</h3><table>"; st.sim.hist.slice(-8).reverse().forEach(function (x) { h += "<tr><td class='num'>" + x.d + "</td><td class='num'>" + x.n + " itens · " + x.m + "</td><td class='num' style='font-weight:700;color:" + (x.aprov ? "var(--acc-ink)" : "var(--red)") + "'>" + x.saldo + " pts" + (x.aprov ? " ✓" : "") + "</td></tr>"; }); h += "</table></div>"; }
  $("simHome").innerHTML = h;
}
function mostraSim(id) { ["simHome", "simRun", "simRes"].forEach(function (x) { $(x).style.display = (x === id ? "block" : "none"); }); }
function startSim() {
  var list = simPool(simSel.n); if (!list.length) { toast("Sem itens de simulado"); return; }
  st.sim.cur = { list: list, ans: list.map(function () { return 0; }), flag: list.map(function () { return false; }), i: 0, modo: simSel.modo, used: 0, t0: Date.now(), n: list.length };
  renderSim();
}
function fmtT(s) { s = Math.max(0, Math.round(s)); var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ":" + ("0" + m).slice(-2) : m) + ":" + ("0" + x).slice(-2); }
function renderSimRun() {
  var c = st.sim.cur, q = DB.simulado[c.list[c.i]], n = c.list.length, a = c.ans[c.i], trav = (c.modo === "treino" && a !== 0);
  var resp = 0; c.ans.forEach(function (x) { if (x !== 0) resp++; });
  var h = "<div class='sim-top'><span class='tag'>Item " + (c.i + 1) + " de " + n + "</span><span class='mut'>" + q.bloco + " · " + esc(blocoNome(q.bloco)) + "</span><span class='sp'></span><span class='sim-clock num' id='simClock'></span></div>";
  h += "<div class='card'><p class='mut' style='margin:0 0 2px'>Julgue o item:</p><div class='item'>" + esc(q.q) + "</div>";
  h += "<div class='ce'><button " + (trav ? "disabled" : "") + " class='" + (a === 1 ? (trav ? (q.g ? "ok" : "bad") : "pick") : (trav && q.g ? "ok" : "")) + "' onclick='simMarca(1)'>CERTO</button>" +
    "<button " + (trav ? "disabled" : "") + " class='" + (a === -1 ? (trav ? (!q.g ? "ok" : "bad") : "pick") : (trav && !q.g ? "ok" : "")) + "' onclick='simMarca(-1)'>ERRADO</button></div>";
  if (trav) h += "<div class='exp " + ((a === 1) === q.g ? "" : "bad") + "'><b>" + ((a === 1) === q.g ? "✔ Correto (+1)." : "✘ Errado (−1). Gabarito: " + (q.g ? "CERTO" : "ERRADO") + ".") + "</b> " + com(q.e) + "</div>";
  h += "<div class='flex' style='margin-top:12px'><button class='btn sm' onclick='simMarca(0)'>Deixar em branco</button><button class='btn sm' onclick='simFlag()'>" + (c.flag[c.i] ? "🚩 Desmarcar" : "🏳 Marcar p/ revisar") + "</button><span class='sp'></span>" +
    "<button class='btn sm' " + (c.i === 0 ? "disabled" : "") + " onclick='simNav(-1)'>←</button><button class='btn sm p' onclick='simNav(1)'>" + (c.i + 1 < n ? "Próximo →" : "Revisar e entregar") + "</button></div></div>";
  h += "<p class='cgroup' style='margin:4px 0 0'>Cartão-resposta · " + resp + "/" + n + " respondidos</p><div class='sim-grid'>" + c.list.map(function (_, k) {
    var cl = []; if (c.ans[k] !== 0) cl.push("resp"); if (c.flag[k]) cl.push("flag"); if (k === c.i) cl.push("cur");
    return "<button class='" + cl.join(" ") + "' onclick='st.sim.cur.i=" + k + ";renderSimRun()'>" + (k + 1) + "</button>";
  }).join("") + "</div>";
  h += "<div class='flex' style='margin:16px 0;justify-content:center'><button class='btn p' onclick='simEntregar()'>Entregar prova</button><button class='btn danger' onclick='simAbandonar()'>Abandonar</button></div>";
  $("simRun").innerHTML = h; relogio();
}
function simMarca(v) { var c = st.sim.cur; c.ans[c.i] = v; renderSimRun(); }
function simFlag() { var c = st.sim.cur; c.flag[c.i] = !c.flag[c.i]; renderSimRun(); }
function simNav(d) { var c = st.sim.cur; if (c.i + d >= c.list.length) { simEntregar(); return; } c.i = Math.max(0, c.i + d); renderSimRun(); window.scrollTo({ top: 0 }); }
function relogio() {
  var c = st.sim.cur, el = $("simClock"); if (!c || !el) return;
  var used = c.used + (Date.now() - c.t0) / 1000, rest = c.list.length * SEG_Q - used;
  el.textContent = (rest >= 0 ? "⏱ " : "⏱ −") + fmtT(Math.abs(rest)); el.classList.toggle("low", rest < 600);
}
function ligaRelogio() { paraRelogio(); simTick = setInterval(relogio, 1000); }
function paraRelogio() { if (simTick) { clearInterval(simTick); simTick = null; } }
function simAbandonar() { if (!confirm("Abandonar o simulado? As respostas serão perdidas.")) return; st.sim.cur = null; renderSim(); }
function simEntregar() {
  var c = st.sim.cur, br = 0; c.ans.forEach(function (a) { if (a === 0) br++; });
  if (br && !confirm("Há " + br + " item(ns) em branco (0 ponto cada). Entregar assim mesmo?")) return;
  c.used += (Date.now() - c.t0) / 1000; paraRelogio();
  var r = { list: c.list, ans: c.ans, m: c.modo, dur: c.used, d: (function (d) { return ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2); })(hoje()) };
  var ap = apura(r); r.saldo = ap.saldo; r.aprov = ap.aprov;
  st.sim.last = r; st.sim.hist.push({ d: r.d, n: r.list.length, m: r.m, saldo: r.saldo, aprov: r.aprov }); st.sim.cur = null;
  revTodas = false; mostraSim("simRes"); renderSimRes(); window.scrollTo({ top: 0 });
}
function apura(r) {
  var area = { B: [0, 0, 0, 0], C: [0, 0, 0, 0], E: [0, 0, 0, 0] }, bloco = {}, saldo = 0, ok = 0, err = 0, br = 0; // [certos, errados, branco, total]
  r.list.forEach(function (qi, k) {
    var q = DB.simulado[qi], a = r.ans[k], ar = blocoArea(q.bloco), v = a === 0 ? 0 : ((a === 1) === q.g ? 1 : -1);
    area[ar][3]++; bloco[q.bloco] = bloco[q.bloco] || [0, 0, 0, 0]; bloco[q.bloco][3]++;
    if (v === 1) { ok++; area[ar][0]++; bloco[q.bloco][0]++; } else if (v === -1) { err++; area[ar][1]++; bloco[q.bloco][1]++; } else { br++; area[ar][2]++; bloco[q.bloco][2]++; }
    saldo += v;
  });
  var f = r.list.length / 120, minArea = {}, aprov = true;
  Object.keys(AREAS).forEach(function (k) { var mn = Math.ceil(AREAS[k].min * f), s = area[k][0] - area[k][1]; minArea[k] = { min: mn, saldo: s, ok: area[k][3] ? s >= mn : true }; if (area[k][3] && s < mn) aprov = false; });
  var minTot = Math.ceil(MIN_TOTAL * f); if (saldo < minTot) aprov = false;
  return { area: area, bloco: bloco, saldo: saldo, ok: ok, err: err, br: br, minArea: minArea, minTot: minTot, aprov: aprov };
}
function simResumoHtml(r) {
  var ap = apura(r), n = r.list.length;
  var h = "<p class='mut' style='margin:0'>" + r.d + " · " + n + " itens · " + (r.m === "treino" ? "treino" : "prova") + " · " + fmtT(r.dur) + "</p><div class='big num' style='color:" + (ap.aprov ? "var(--acc-ink)" : "var(--red)") + "'>" + ap.saldo + " pontos</div><p class='mut num' style='margin:0 0 8px'>" + ap.ok + " certos · " + ap.err + " errados · " + ap.br + " em branco · mínimo total " + ap.minTot + "</p>";
  h += "<div style='overflow-x:auto'><table><tr><th>Área</th><th>Itens</th><th>C/E/br</th><th>Saldo</th><th>Mínimo</th></tr>";
  Object.keys(AREAS).forEach(function (k) { var a = ap.area[k]; if (!a[3]) return; var m = ap.minArea[k]; h += "<tr><td>" + AREAS[k].nome + "</td><td class='num'>" + a[3] + "</td><td class='num'>" + a[0] + "/" + a[1] + "/" + a[2] + "</td><td class='num' style='font-weight:700;color:" + (m.ok ? "var(--acc-ink)" : "var(--red)") + "'>" + m.saldo + "</td><td class='num'>" + m.min + (m.ok ? " ✓" : " ✗") + "</td></tr>"; });
  h += "</table></div><p style='margin:8px 0 0'>" + (ap.aprov ? "Mínimos atingidos: você seguiria para a correção da discursiva (o corte real depende da posição entre os " + CORTE_AC + " primeiros da ampla concorrência)." : "Algum mínimo não foi atingido: na prova real isso elimina, independentemente do total. Veja os blocos em vermelho.") + "</p>";
  return h;
}
function renderSimRes() {
  var r = st.sim.last; if (!r) { renderSim(); return; }
  var ap = apura(r), h = "<div class='card' style='text-align:center'>" + simResumoHtml(r) + "</div>";
  h += "<div class='card'><h3>Desempenho por bloco do edital</h3><table><tr><th>Bloco</th><th>Itens</th><th>Saldo</th><th>Acerto</th></tr>";
  BLOCOS_INFO.forEach(function (bi) { var v = ap.bloco[bi[0]]; if (!v) return; var p = pct(v[0], v[3]); h += "<tr><td><b>" + bi[0] + "</b> · " + bi[1] + "</td><td class='num'>" + v[3] + "</td><td class='num' style='font-weight:700;color:" + cor(p) + "'>" + (v[0] - v[1]) + "</td><td class='num'>" + p + "%</td></tr>"; });
  h += "</table></div>";
  var err = []; r.list.forEach(function (qi, k) { var q = DB.simulado[qi]; if (r.ans[k] !== 0 && (r.ans[k] === 1) !== q.g) err.push(qi); });
  h += "<div class='card'><div class='flex'><h3 style='margin:0'>Gabarito comentado</h3><span class='sp'></span><button class='tchip " + (revTodas ? "on" : "") + "' onclick='revTodas=!revTodas;renderSimRes()'>" + (revTodas ? "Mostrando todos" : "Só erros e brancos") + "</button></div>";
  r.list.forEach(function (qi, k) {
    var q = DB.simulado[qi], a = r.ans[k], certo = a !== 0 && (a === 1) === q.g; if (certo && !revTodas) return;
    h += "<details style='margin:10px 0;border-top:1px solid var(--line);padding-top:8px'><summary style='cursor:pointer'><b>" + (k + 1) + ".</b> <span class='tag " + (certo ? "" : (a === 0 ? "a" : "r")) + "'>" + (certo ? "+1" : (a === 0 ? "0" : "−1")) + "</span> " + q.bloco + " · " + esc(q.q.slice(0, 90)) + (q.q.length > 90 ? "…" : "") + "</summary>" +
      "<div class='sim-q' style='margin:8px 0'>" + esc(q.q) + "</div><div class='exp " + (certo ? "" : "bad") + "'><b>Gabarito: " + (q.g ? "CERTO" : "ERRADO") + ". Você: " + (a === 0 ? "em branco" : (a === 1 ? "CERTO" : "ERRADO")) + ".</b> " + com(q.e) + (DB.resumos.some(function (x) { return x.id === q.t; }) ? " <button class='btn sm' style='margin-top:6px' onclick=\"openRsm('" + q.t + "')\">⚡ Resumo</button>" : "") + "</div></details>";
  });
  h += "</div><div class='flex' style='justify-content:center;margin:10px 0 20px'>" + (err.length ? "<button class='btn' onclick='simRefazer()'>Refazer os " + err.length + " erros</button>" : "") + "<button class='btn p' onclick='mostraSim(\"simHome\");renderSim()'>Voltar</button></div>";
  $("simRes").innerHTML = h;
}
function simRefazer() {
  var r = st.sim.last, list = []; r.list.forEach(function (qi, k) { var q = DB.simulado[qi]; if (r.ans[k] !== 0 && (r.ans[k] === 1) !== q.g) list.push(qi); });
  if (!list.length) return;
  st.sim.cur = { list: list, ans: list.map(function () { return 0; }), flag: list.map(function () { return false; }), i: 0, modo: "treino", used: 0, t0: Date.now(), n: list.length };
  renderSim(); window.scrollTo({ top: 0 });
}

/* ============================ INIT ============================ */
(function init() {
  renderHoje();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      reg.addEventListener("updatefound", function () { var nw = reg.installing; nw && nw.addEventListener("statechange", function () { if (nw.state === "installed" && navigator.serviceWorker.controller) toast("✨ Nova versão disponível — recarregue a página"); }); });
    }).catch(function () { });
  }
})();

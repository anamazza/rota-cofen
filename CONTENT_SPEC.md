# Rota COFEN · Advogado — especificação dos arquivos de conteúdo

App de estudo (PWA, HTML/JS puro, sem framework) para o concurso COFEN 2026, cargo **Advogado (código 400)**, banca **Instituto Quadrix**. Edital nº 1, de 25/11/2026. Prova objetiva e discursiva em **28/02/2027**. O edital completo está em `../Edital Cofen.pdf` e o resumo em `../Edital_COFEN_2026_resumo_Advogado.md` (ler o item 19 do edital para o programa).

## Formato da prova (determina o estilo das questões)

- Prova objetiva: **120 itens CERTO/ERRADO** (+1 acerto, −1 erro, 0 em branco). 40 conhecimentos básicos, 30 complementares, 50 específicos. Mínimos: 10 / 8 / 12 e 34 no total.
- Prova discursiva: texto dissertativo de 20 a 30 linhas sobre os **conhecimentos específicos**; nota ≥ 5,00; critérios CAC (conteúdo, peso 7), OT e DLP (peso 1,5 cada).
- Vale a legislação em vigor até 25/11/2026 e a jurisprudência pacificada do STF e tribunais superiores publicada até essa data.

## Blocos (códigos usados em todos os arquivos)

| Código | Bloco | Origem no edital |
|---|---|---|
| E1 | Direito Constitucional | 19.2.4.1 item 1 |
| E2 | Direito Administrativo | 19.2.4.1 item 2 |
| E3 | Direito Civil | 19.2.4.1 item 3 |
| E4 | Direito Processual Civil | 19.2.4.1 item 4 |
| E5 | Direito do Trabalho e Processual do Trabalho | 19.2.4.1 item 5 |
| E6 | Legislação e ética na administração pública | 19.2.4.1 item 6 |
| E7 | Legislação institucional: conselhos de fiscalização profissional | 19.2.4.1 item 7 |
| E8 | Redação jurídica e prática institucional | 19.2.4.1 item 8 |
| C1 | Legislação específica (CF art. 5º e 196-200; Lei 5.905/73; Dec. 94.406/87; Lei 14.133/21; Res. COFEN 507/2016, 726/2023, 751/2024; Lei 8.429/92 c/ Lei 14.230/21; LGPD; Lei 9.784/99; Lei 12.846/13) | 19.2.3.1 |
| C2 | Noções de Direito Constitucional | 19.2.3.2 |
| C3 | Noções de Direito Administrativo (inclui conselhos de fiscalização, empregado público, sindicância e PAD) | 19.2.3.3 |
| B1 | Língua Portuguesa (inclui redação oficial) | 19.2.2.1 |
| B2 | Raciocínio Lógico e Matemática | 19.2.2.2 |
| B3 | Noções de Informática | 19.2.2.3 |

## Arquivo por bloco: `data/<codigo-minusculo>.js`

Cada arquivo é JavaScript puro (sem `import`/`export`), carregado por `<script>` e chamando **uma única vez** `ROTA.add({...})`. Validar com `node --check`. Codificação UTF-8. Nunca usar crases (`) dentro dos corpos HTML, pois os corpos são template strings; usar aspas simples ou `&quot;` quando necessário.

```js
ROTA.add({
  bloco: "E1",
  nome: "Direito Constitucional",
  temas: [
    // um por subtópico relevante do edital; ids no padrão <bloco>-<nn>
    { id: "e1-01", nome: "Constituição: conceito, objeto, elementos e classificações", edital: "1.1" },
    { id: "e1-02", nome: "Supremacia da Constituição e aplicabilidade das normas", edital: "1.2" }
  ],
  resumos: [
    {
      id: "e1-01",            // mesmo id do tema
      tit: "Constituição: conceito, elementos e classificações",
      sub: "Linha curta que aparece sob o título",
      tags: "palavras chave minúsculas separadas por espaço para busca",
      leis: ["cf88"],         // slugs das leis relacionadas (ver lista abaixo); pode ser []
      body: `
<h4>Em 1 minuto</h4>
<p>Parágrafo de síntese...</p>
<h4>Subtítulo</h4>
<p>Texto com <b>destaques</b>.</p>
<div class="lei"><span class="ref">CF/88, art. 5º, XXXV</span>Transcrição literal curta do dispositivo.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Como a banca costuma inverter o dispositivo.</div>
<div class="tbwrap"><table><tr><th>Coluna</th><th>Coluna</th></tr><tr><td>...</td><td>...</td></tr></table></div>
<ul><li>Listas são bem-vindas.</li></ul>
`
    }
  ],
  mapas: [
    // [id, cor hex, título, subtítulo, [[ramo, "folha|folha|folha"], ...]]  — 3 a 6 ramos, 2 a 5 folhas por ramo; folhas podem ter <b>
    ["me1-01", "#234E77", "Controle de constitucionalidade", "Sistemas, ações e efeitos", [
      ["Difuso", "Qualquer juiz ou tribunal|Incidental|Efeitos inter partes"],
      ["Concentrado", "STF|ADI, ADC, ADO, ADPF|Efeitos erga omnes e vinculantes"]
    ]]
  ],
  cartoes: [
    // [temaId, pergunta, resposta] — resposta curta (até ~30 palavras), objetiva
    ["e1-01", "Quais são os elementos da Constituição segundo José Afonso da Silva?", "Orgânicos, limitativos, socioideológicos, de estabilização constitucional e formais de aplicabilidade."]
  ],
  questoes: [
    // Itens CERTO/ERRADO no estilo Quadrix. g: true = CERTO, false = ERRADO. e: comentário com fundamento (artigo, súmula, tese)
    { t: "e1-01", q: "Segundo a classificação quanto à estabilidade, a Constituição brasileira de 1988 é rígida, pois exige procedimento de alteração mais solene que o das leis ordinárias.", g: true, e: "CF/88, art. 60, § 2º: emenda aprovada em dois turnos, por 3/5 de cada Casa. Rigidez constitucional." },
    { t: "e1-01", q: "...", g: false, e: "Errado porque ... (art. X)." }
  ],
  simulado: [
    // Mesmo formato de `questoes`, itens inéditos reservados para o simulado completo (não repetir enunciados de `questoes`)
    { t: "e1-02", q: "...", g: true, e: "..." }
  ],
  discursiva: [
    // Só nos blocos E1 a E8. Temas prováveis de redação dissertativa (20-30 linhas) com padrão de resposta
    {
      tema: "Responsabilidade civil do Estado por omissão",
      comando: "Redija texto dissertativo sobre a responsabilidade civil do Estado por omissão, abordando: (1) a teoria aplicável segundo o STF; (2) a distinção entre omissão genérica e específica; (3) um exemplo aplicado aos conselhos de fiscalização profissional.",
      padrao: [
        "Ponto esperado 1, com fundamento (CF art. 37, § 6º; RE 841.526 — Tema 592)",
        "Ponto esperado 2 ...",
        "Ponto esperado 3 ..."
      ],
      dicas: "Como estruturar em 20-30 linhas: introdução (3-4 linhas), um parágrafo por ponto, conclusão."
    }
  ]
});
```

### Quantidades mínimas por bloco

| Bloco | temas | resumos | mapas | cartões | questões | simulado | discursiva |
|---|---|---|---|---|---|---|---|
| E1–E8 | todos os subtópicos de 2º nível do edital (ex.: 1.1 a 1.8) | 1 por tema | 3 a 5 | 30 | 40 | ver abaixo | 2 |
| C1–C3 | subtópicos do edital | 1 por tema | 2 a 4 | 20 | 25 | 10 | — |
| B1–B3 | subtópicos do edital | 1 por tema | 2 a 4 | 20 | 20 | ver abaixo | — |

Itens de simulado por bloco (total 120 = 40 B + 30 C + 50 E): E1 7, E2 8, E3 6, E4 6, E5 6, E6 5, E7 7, E8 5; C1 10, C2 10, C3 10; B1 16, B2 12, B3 12.

## Regras de qualidade

1. **Fundamento verificável.** Toda questão e todo cartão de direito citam o dispositivo (lei, artigo, inciso; súmula; tema de repercussão geral). O texto das leis pode ser baixado do Planalto com `curl -sL -A "Mozilla/5.0" <url>` (funciona). Conferir o número do artigo antes de citar. Se não tiver certeza de um número, descrever o conteúdo sem inventar o número.
2. **Estilo Quadrix (C/E).** Itens afirmativos, um só comando lógico por item, metade aproximadamente CERTO e metade ERRADO. Erros típicos a explorar: troca de prazo, troca de competência, troca de quórum, "sempre/nunca", inversão de regra/exceção, trocar "pode" por "deve". Evitar itens triviais e evitar itens que dependam só de doutrina controvertida.
3. **Ancorar no contexto COFEN.** Sempre que couber, usar o Sistema Cofen/Corens (autarquia federal corporativa, Lei 5.905/1973, regime CLT dos empregados, fiscalização pelo TCU, anuidades da Lei 12.514/2011, poder de polícia) como cenário dos exemplos e das questões.
4. **Atualidade até 25/11/2026.** Considerar Lei 14.133/2021 (não a 8.666/93), Lei 14.230/2021 na improbidade, CPC/2015, reforma trabalhista (Lei 13.467/2017), Lei 15.142/2025 (cotas), Decreto 12.536/2025. Se citar jurisprudência, preferir teses de repercussão geral e súmulas vinculantes; indicar o número.
5. **Resumos** de 500 a 1.200 palavras cada, com as caixas `.lei` (texto literal) e `.pega` (pegadinha), e ao menos uma tabela comparativa onde houver institutos parecidos.
6. **Linguagem:** português do Brasil, norma-padrão, direta. Sem emojis nos corpos. Sem crases (`) nos textos.
7. **Não repetir** o mesmo enunciado em `questoes` e `simulado`.
8. **Arquivo único por bloco**, só o seu. Não editar outros arquivos do projeto. Terminar com `node --check data/<arquivo>.js` sem erro.

## Slugs de leis disponíveis no app (para o campo `leis`)

cf88, l5905 (Lei 5.905/1973), l7498 (Lei 7.498/1986), d94406 (Decreto 94.406/1987), l9784, l8429, l12527, l13709 (LGPD), l12846, l14133, l12514, lindb (DL 4.657/1942), cc (Lei 10.406/2002), cpc (Lei 13.105/2015), clt (DL 5.452/1943), l13467 (reforma trabalhista), l8906 (Estatuto da OAB), l13146 (LBI), l9307 (arbitragem)… use só os que fizerem sentido; se precisar de um slug que não existe, cite a lei no texto sem o slug.

ROTA.add({
  bloco: "E8",
  nome: "Redação jurídica e prática institucional",
  temas: [
    { id: "e8-01", nome: "Pareceres jurídicos, notas técnicas e estudos jurídicos", edital: "8.1" },
    { id: "e8-02", nome: "Contratos, convênios e termos aditivos (Lei 14.133/2021)", edital: "8.2" },
    { id: "e8-03", nome: "Minutas de atos normativos e técnica legislativa (LC 95/1998)", edital: "8.3 e 8.9" },
    { id: "e8-04", nome: "Petições e recursos judiciais", edital: "8.4" },
    { id: "e8-05", nome: "Manifestações em processos administrativos e consultas jurídicas", edital: "8.5 e 8.8" },
    { id: "e8-06", nome: "Defesas e informações processuais (mandado de segurança)", edital: "8.6" },
    { id: "e8-07", nome: "Respostas a órgãos de controle (TCU e Lei 8.443/1992)", edital: "8.7" },
    { id: "e8-08", nome: "Redação oficial: Manual de Redação da Presidência da República", edital: "8.10" },
    { id: "e8-09", nome: "Fundamentação legal, doutrinária e jurisprudencial", edital: "8.11" }
  ],
  resumos: [
    {
      id: "e8-01",
      tit: "Pareceres jurídicos, notas técnicas e estudos jurídicos",
      sub: "Estrutura, espécies, efeitos e responsabilidade do parecerista na Procuradoria do Coren",
      tags: "parecer juridico estrutura ementa relatorio fundamentacao conclusao nota tecnica estudo juridico parecer obrigatorio vinculante facultativo ms 24631 lindb art 28 lei 9784 art 42 lei 14133 art 53",
      leis: ["l9784", "l14133", "lindb"],
      body: `
<h4>Em 1 minuto</h4>
<p>O <b>parecer jurídico</b> é a peça central da advocacia consultiva de um conselho: manifestação técnica, <b>opinativa</b>, que responde a uma consulta da autoridade e orienta a decisão. Estrutura canônica: <b>ementa</b>, <b>relatório</b>, <b>fundamentação</b> (preliminares, mérito, análise), <b>conclusão</b> e fecho ("é o parecer, sub censura"). A <b>nota técnica</b> é peça mais enxuta, de orientação geral ou análise de impacto, sem caso concreto necessariamente; o <b>estudo jurídico</b> é peça exploratória e aprofundada, sem conclusão decisória obrigatória. O parecer pode ser <b>facultativo, obrigatório ou vinculante</b> (MS 24.631 e MS 24.584/STF), e o parecerista só responde por <b>dolo ou erro grosseiro</b> (LINDB, art. 28).</p>

<h4>Estrutura do parecer jurídico</h4>
<div class="tbwrap"><table><tr><th>Parte</th><th>Conteúdo</th><th>Erro comum</th></tr>
<tr><td>Cabeçalho</td><td>Órgão (Procuradoria Jurídica do Coren-XX), número e ano do parecer, número do processo administrativo, interessado, assunto</td><td>Omitir o número do processo</td></tr>
<tr><td>Ementa</td><td>Palavras-chave em caixa alta separadas por ponto, seguidas de frases curtas com a tese e a conclusão</td><td>Ementa longa que narra o caso</td></tr>
<tr><td>Relatório</td><td>Objeto da consulta, histórico do processo, documentos relevantes, questão formulada. Narrativa neutra, sem valoração</td><td>Antecipar a conclusão ou opinar no relatório</td></tr>
<tr><td>Fundamentação</td><td>Delimitação da questão; preliminares (competência, prazo, tempestividade); mérito com base legal, doutrina e jurisprudência; análise do caso concreto</td><td>Citar lei sem aplicá-la aos fatos; copiar textos sem articulação</td></tr>
<tr><td>Conclusão</td><td>Resposta objetiva a cada quesito, com condicionantes e recomendações; indicação de providências</td><td>Conclusão ambígua ("pode ser")</td></tr>
<tr><td>Fecho</td><td>"É o parecer, que submeto à consideração superior." Local, data, nome, cargo, OAB</td><td>Fechos de ofício ("Atenciosamente")</td></tr></table></div>
<p>Modelo de ementa: "LICITAÇÃO. PREGÃO ELETRÔNICO. CONTRATAÇÃO DE SERVIÇO DE VIGILÂNCIA. MINUTA DE EDITAL. LEI 14.133/2021, ART. 53. Análise jurídica prévia da fase preparatória. Ausência de matriz de riscos e de pesquisa de preços conforme o art. 23. Recomendações de saneamento. Aprovação condicionada."</p>

<h4>Espécies e efeitos (MS 24.631 e MS 24.584)</h4>
<ul><li><b>Facultativo:</b> a autoridade consulta porque quer; pode decidir sem ele e contra ele; o parecerista <b>não</b> responde pela decisão, salvo culpa ou erro inescusável.</li>
<li><b>Obrigatório:</b> a lei exige a consulta, mas a autoridade pode divergir, desde que motive; é o caso do controle prévio de legalidade das licitações e contratos (Lei 14.133, art. 53) e dos pareceres do art. 42 da Lei 9.784. O parecerista responde apenas por dolo ou culpa grave.</li>
<li><b>Vinculante:</b> a lei exige e a autoridade <b>não pode</b> decidir de forma diversa; o parecer integra o ato e o parecerista responde solidariamente, pois partilha o poder decisório (MS 24.584, Rel. Min. Marco Aurélio, 2007). Exemplo: parecer da AGU aprovado pelo Presidente (LC 73, art. 40).</li></ul>
<div class="lei"><span class="ref">Lei 9.784/1999, art. 42</span>Quando deva ser obrigatoriamente ouvido um órgão consultivo, o parecer deverá ser emitido no prazo máximo de quinze dias, salvo norma especial ou comprovada necessidade de maior prazo. § 1º Se um parecer obrigatório e vinculante deixar de ser emitido no prazo fixado, o processo não terá seguimento até a respectiva apresentação, responsabilizando-se quem der causa ao atraso. § 2º Se um parecer obrigatório e não vinculante deixar de ser emitido no prazo fixado, o processo poderá ter prosseguimento e ser decidido com sua dispensa, sem prejuízo da responsabilidade de quem se omitiu no atendimento.</div>

<h4>O parecer na Lei 14.133/2021</h4>
<div class="lei"><span class="ref">Lei 14.133/2021, art. 53, caput e § 1º</span>Ao final da fase preparatória, o processo licitatório seguirá para o órgão de assessoramento jurídico da Administração, que realizará controle prévio de legalidade mediante análise jurídica da contratação. § 1º Na elaboração do parecer jurídico, o órgão de assessoramento jurídico da Administração deverá: I - apreciar o processo licitatório conforme critérios objetivos prévios de atribuição de prioridade; II - redigir sua manifestação em linguagem simples e compreensível e de forma clara e objetiva, com apreciação de todos os elementos indispensáveis à contratação e com exposição dos pressupostos de fato e de direito levados em consideração na análise jurídica.</div>
<p>O § 4º estende o controle prévio a contratações diretas, convênios, termos de cooperação, adesões a atas e <b>termos aditivos</b>. O § 5º permite <b>dispensar</b> a análise jurídica em hipóteses definidas pela autoridade jurídica máxima (baixo valor, baixa complexidade, entrega imediata, uso de minutas padronizadas). A decisão da autoridade que contraria o parecer exige <b>motivação</b> (Lei 9.784, art. 50, VII).</p>

<h4>Responsabilidade do parecerista</h4>
<div class="lei"><span class="ref">LINDB, art. 28</span>O agente público responderá pessoalmente por suas decisões ou opiniões técnicas em caso de dolo ou erro grosseiro.</div>
<p>O advogado do Coren goza da <b>inviolabilidade</b> por manifestações no exercício da profissão (CF, art. 133; Lei 8.906, art. 2º, § 3º). O TCU só pode responsabilizá-lo quando o parecer for peça indispensável do ato lesivo e houver dolo ou erro grosseiro (culpa grave), não por mera divergência de interpretação razoável. Isso não dispensa o dever de <b>fundamentar</b> com legislação, doutrina e jurisprudência atualizadas (tema 8.11).</p>

<h4>Nota técnica e estudo jurídico</h4>
<div class="tbwrap"><table><tr><th>Peça</th><th>Finalidade</th><th>Estrutura</th><th>Exemplo no Cofen</th></tr>
<tr><td>Parecer</td><td>Responder consulta em caso concreto, orientando decisão</td><td>Ementa, relatório, fundamentação, conclusão</td><td>Legalidade de aditivo contratual</td></tr>
<tr><td>Nota técnica</td><td>Orientação geral, análise de impacto, posicionamento institucional sobre norma ou tese</td><td>Identificação, objeto, análise, conclusão ou recomendações, referências</td><td>Impactos da Lei 14.195/2021 na cobrança de anuidades</td></tr>
<tr><td>Estudo jurídico</td><td>Exame aprofundado de tema controverso, com cenários e riscos</td><td>Introdução, problema, panorama normativo, jurisprudência, cenários, considerações finais</td><td>Viabilidade de intervenção do Cofen em Regional</td></tr>
<tr><td>Despacho / cota</td><td>Encaminhamento simples, sem análise de mérito</td><td>Texto curto, numerado, com destinatário</td><td>Encaminhar ao setor de licitações</td></tr></table></div>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Dizer que o parecer jurídico tem natureza <b>decisória</b> ou que <b>vincula</b> sempre a autoridade: ERRADO (é opinativo; só o vinculante por lei obriga). Dizer que o parecerista responde <b>solidariamente</b> por qualquer parecer facultativo: ERRADO (MS 24.631; LINDB, art. 28: dolo ou erro grosseiro).</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Prazo do parecer obrigatório na Lei 9.784: <b>15 dias</b>. Se o parecer é obrigatório e <b>não vinculante</b> e não vem no prazo, o processo <b>pode</b> seguir; se é <b>vinculante</b>, o processo <b>não</b> segue. A banca inverte.</div>
`
    },
    {
      id: "e8-02",
      tit: "Contratos, convênios e termos aditivos",
      sub: "Cláusulas obrigatórias do art. 92 da Lei 14.133/2021, alterações, aditivos e apostilamento no Coren",
      tags: "contrato administrativo clausulas necessarias art 92 lei 14133 termo aditivo apostila art 136 alteracao art 124 125 convenio art 184 decreto 6170 prerrogativas art 104 formalizacao art 95 duracao art 105 106 107",
      leis: ["l14133", "l9784", "l11788"],
      body: `
<h4>Em 1 minuto</h4>
<p>O Coren contrata sob a <b>Lei 14.133/2021</b> (art. 1º: alcança autarquias). O advogado redige e revisa minutas de <b>contrato</b>, <b>termo aditivo</b> e <b>convênio</b>, verificando as <b>cláusulas necessárias do art. 92</b>, o foro da sede (art. 92, § 1º), as prerrogativas do art. 104, os limites de alteração dos arts. 124 a 126 (25% e 50%), a forma escrita (art. 95) e a publicação no PNCP (art. 94). Variações de reajuste e empenho não exigem aditivo: bastam <b>apostilas</b> (art. 136). Convênios seguem o art. 184 e, quando há transferência federal, o Decreto 6.170/2007.</p>

<h4>Cláusulas necessárias (art. 92)</h4>
<div class="lei"><span class="ref">Lei 14.133/2021, art. 92 (síntese dos 19 incisos)</span>São necessárias em todo contrato cláusulas que estabeleçam: I - o objeto e seus elementos característicos; II - a vinculação ao edital e à proposta ou ao ato de contratação direta; III - a legislação aplicável, inclusive aos casos omissos; IV - o regime de execução ou a forma de fornecimento; V - o preço, as condições de pagamento, os critérios, a data-base e a periodicidade do reajustamento e da atualização monetária; VI - os critérios e a periodicidade da medição e o prazo para liquidação e pagamento; VII - os prazos de início, conclusão, entrega, observação e recebimento definitivo; VIII - o crédito pelo qual correrá a despesa; IX - a matriz de risco, quando for o caso; X - o prazo para resposta ao pedido de repactuação; XI - o prazo para resposta ao pedido de reequilíbrio; XII - as garantias, quando exigidas; XIII - o prazo de garantia mínima do objeto e as condições de manutenção; XIV - os direitos e responsabilidades das partes, penalidades e valores das multas; XV - as condições de importação e câmbio, quando for o caso; XVI - a obrigação de manter as condições de habilitação; XVII - a obrigação de cumprir a reserva de cargos para pessoa com deficiência, reabilitado e aprendiz; XVIII - o modelo de gestão do contrato; XIX - os casos de extinção.</div>
<p>O <b>§ 1º</b> exige cláusula de <b>foro da sede da Administração</b> (para o Coren-SP, a Justiça Federal em São Paulo), ressalvadas licitações internacionais com financiamento externo, compras no exterior autorizadas pelo Chefe do Executivo e unidades sediadas no exterior. O <b>§ 3º</b> impõe cláusula de <b>índice de reajustamento</b> com data-base no orçamento estimado, independentemente do prazo. O <b>§ 4º</b> distingue, nos serviços contínuos, <b>reajustamento</b> (índice) e <b>repactuação</b> (demonstração analítica de custos, quando há dedicação exclusiva de mão de obra), ambos após interregno de <b>um ano</b>.</p>

<h4>Formalização e publicidade</h4>
<ul><li><b>Instrumento de contrato obrigatório</b>, salvo dispensa por valor e compras com entrega imediata e integral sem obrigações futuras, quando pode ser substituído por carta-contrato, nota de empenho, autorização de compra ou ordem de execução (art. 95). Contrato <b>verbal</b> é nulo, salvo pequenas compras ou serviços de pronto pagamento até R$ 10.000,00 (art. 95, § 2º).</li>
<li><b>Divulgação no PNCP</b> como condição de eficácia: até <b>20 dias úteis</b> da assinatura nas licitações e <b>10 dias úteis</b> nas contratações diretas (art. 94); aditivos seguem a mesma regra.</li>
<li><b>Duração:</b> prevista no edital, observados créditos orçamentários (art. 105); serviços contínuos até <b>5 anos</b>, prorrogáveis sucessivamente até <b>10 anos</b> (arts. 106 e 107); prazo <b>indeterminado</b> admitido apenas quando a Administração é usuária de serviço público em regime de monopólio (energia, água, correios), comprovados os créditos a cada exercício (art. 109).</li>
<li><b>Prerrogativas</b> (art. 104): modificar e extinguir unilateralmente, fiscalizar, sancionar, ocupar provisoriamente bens e pessoal; cláusulas econômico-financeiras só se alteram com concordância do contratado (§ 1º) e devem ser revistas para manter o equilíbrio em alteração unilateral (§ 2º).</li></ul>

<h4>Termo aditivo x apostila</h4>
<div class="tbwrap"><table><tr><th>Situação</th><th>Instrumento</th><th>Fundamento</th></tr>
<tr><td>Acréscimo ou supressão quantitativa até 25% (50% em reforma de edifício ou equipamento)</td><td>Termo aditivo (alteração unilateral)</td><td>Arts. 124, I, b, e 125</td></tr>
<tr><td>Modificação do projeto para melhor adequação técnica</td><td>Termo aditivo (unilateral)</td><td>Art. 124, I, a</td></tr>
<tr><td>Reequilíbrio por força maior, caso fortuito, fato do príncipe ou fatos imprevisíveis</td><td>Termo aditivo (acordo entre as partes), respeitada a matriz de riscos</td><td>Art. 124, II, d</td></tr>
<tr><td>Prorrogação de prazo de vigência</td><td>Termo aditivo</td><td>Arts. 105 a 107</td></tr>
<tr><td>Substituição de garantia, mudança de regime de execução ou de forma de pagamento</td><td>Termo aditivo (acordo)</td><td>Art. 124, II, a a c</td></tr>
<tr><td>Reajuste ou repactuação pelo índice ou critério já previsto</td><td>Apostila</td><td>Art. 136, I</td></tr>
<tr><td>Atualizações, compensações ou penalizações financeiras previstas no contrato</td><td>Apostila</td><td>Art. 136, II</td></tr>
<tr><td>Empenho de dotações orçamentárias</td><td>Apostila</td><td>Art. 136, III</td></tr>
<tr><td>Transfigurar o objeto</td><td>Vedado</td><td>Art. 126</td></tr></table></div>
<p>O termo aditivo tem estrutura própria: preâmbulo com as partes e o contrato original, cláusula de <b>objeto do aditamento</b>, cláusula de <b>fundamento legal</b> (indicar o inciso do art. 124), cláusula de <b>valor ou prazo</b>, cláusula de <b>ratificação</b> das demais disposições, publicidade e assinaturas. Todo aditivo passa pelo controle prévio da Procuradoria (art. 53, § 4º) e exige justificativa escrita (art. 124, caput).</p>

<h4>Convênios e instrumentos congêneres</h4>
<div class="lei"><span class="ref">Lei 14.133/2021, art. 184</span>Aplicam-se as disposições desta Lei, no que couber e na ausência de norma específica, aos convênios, acordos, ajustes e outros instrumentos congêneres celebrados por órgãos e entidades da Administração Pública, na forma estabelecida em regulamento do Poder Executivo federal.</div>
<p>Convênio é ajuste entre entes públicos ou com entidades privadas sem fins lucrativos, para <b>interesses comuns</b> e <b>em regime de cooperação</b> (não há contraposição de interesses nem preço). No Sistema Cofen são frequentes: <b>acordos de cooperação técnica</b> (sem repasse: Coren e Secretaria de Saúde para fiscalização conjunta; Coren e universidade para estágios), <b>termos de cooperação</b> com Ministério Público e Vigilância Sanitária, <b>convênios com repasse</b> regidos pelo Decreto 6.170/2007 e pela plataforma federal de transferências, e parcerias com organizações da sociedade civil pela <b>Lei 13.019/2014</b> (termo de colaboração e termo de fomento). Elementos essenciais: plano de trabalho, objeto, metas, cronograma, contrapartida (se houver), prestação de contas, vigência, denúncia e rescisão, foro. A verba de convênio transferida pela União atrai o controle do concedente, da CGU e do TCU.</p>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Confundir aditivo com apostila: reajuste por índice previsto <b>não</b> exige aditivo (art. 136, I). Dizer que o limite de acréscimo unilateral é de <b>50%</b> em qualquer caso: ERRADO (25%; 50% só em reforma de edifício ou equipamento, art. 125). Dizer que a Administração pode alterar unilateralmente as <b>cláusulas econômico-financeiras</b>: ERRADO (art. 104, § 1º).</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Publicação no PNCP: <b>20 dias úteis</b> (licitação) e <b>10 dias úteis</b> (contratação direta), como condição de <b>eficácia</b>, não de validade (art. 94). Contrato verbal é nulo, salvo até <b>R$ 10 mil</b> em pronto pagamento (art. 95, § 2º). Foro: <b>sede da Administração</b>, não do contratado (art. 92, § 1º).</div>
`
    },
    {
      id: "e8-03",
      tit: "Minutas de atos normativos e técnica legislativa",
      sub: "LC 95/1998 aplicada às resoluções do Cofen e aos regimentos dos Corens",
      tags: "tecnica legislativa lc 95 1998 artigo paragrafo inciso alinea item ementa epigrafe preambulo clausula de vigencia revogacao expressa nr consolidacao resolucao cofen minuta ato normativo decreto 9191",
      leis: ["l5905", "lindb", "l13874"],
      body: `
<h4>Em 1 minuto</h4>
<p>A <b>Lei Complementar 95/1998</b> (alterada pela LC 107/2001) regula a elaboração, redação, alteração e consolidação das leis (CF, art. 59, p. único) e aplica-se, <b>no que couber</b>, aos decretos e demais atos normativos (art. 1º, p. único), inclusive às <b>resoluções do Cofen</b> e aos regimentos. Regras-chave: três partes do ato (preliminar, normativa e final); o <b>artigo</b> é a unidade básica; numeração <b>ordinal até o nono</b> e cardinal a partir do 10; parágrafos com o sinal § (parágrafo único por extenso); incisos em algarismos romanos, alíneas em letras minúsculas, itens em algarismos arábicos; cláusula de <b>vigência</b> expressa; <b>revogação expressa</b>, nunca genérica; alteração por nova redação com a sigla "(NR)". O art. 18 dispõe que defeito formal não autoriza descumprimento da norma.</p>

<h4>Partes do ato normativo (LC 95, arts. 3º a 9º)</h4>
<div class="tbwrap"><table><tr><th>Parte</th><th>Elementos</th><th>Regra</th></tr>
<tr><td>Preliminar</td><td>Epígrafe, ementa, preâmbulo, enunciado do objeto e âmbito de aplicação</td><td>Epígrafe em caixa alta (RESOLUÇÃO COFEN Nº 000/2026); ementa explicita o objeto de modo conciso (art. 5º); preâmbulo indica o órgão competente e a base legal (art. 6º): "O Conselho Federal de Enfermagem, no uso das atribuições que lhe confere o art. 8º da Lei nº 5.905, de 12 de julho de 1973..."</td></tr>
<tr><td>Normativa</td><td>Texto das normas de conteúdo substantivo</td><td>Art. 7º: o primeiro artigo indica o objeto e o âmbito; um ato trata de um só objeto; não contém matéria estranha; mesmo assunto não é disciplinado por mais de um ato, salvo complementação expressa</td></tr>
<tr><td>Final</td><td>Medidas para implementação, disposições transitórias, cláusula de vigência e cláusula de revogação</td><td>Art. 8º: vigência indicada expressamente, com prazo razoável de divulgação; "entra em vigor na data de sua publicação" só para atos de <b>pequena repercussão</b>. Art. 9º: revogação <b>expressa</b>, enumerando os dispositivos revogados</td></tr></table></div>
<div class="lei"><span class="ref">LC 95/1998, art. 8º, § 1º e § 2º</span>§ 1º A contagem do prazo para entrada em vigor das leis que estabeleçam período de vacância far-se-á com a inclusão da data da publicação e do último dia do prazo, entrando em vigor no dia subsequente à sua consumação integral. § 2º As leis que estabeleçam período de vacância deverão utilizar a cláusula 'esta lei entra em vigor após decorridos (o número de) dias de sua publicação oficial'.</div>

<h4>Articulação (LC 95, art. 10)</h4>
<ul><li><b>Artigo</b>: unidade básica, indicado pela abreviatura "Art." + número ordinal até o 9º e cardinal a partir do 10 (Art. 1º ... Art. 9º, Art. 10, Art. 11).</li>
<li><b>Parágrafo</b>: desdobramento do artigo, sinal "§" + ordinal até o 9º (§ 1º ... § 9º, § 10); se único, "Parágrafo único." por extenso. O caput é o texto principal do artigo.</li>
<li><b>Inciso</b>: algarismo romano seguido de travessão (I - , II - ); desdobra caput ou parágrafo.</li>
<li><b>Alínea</b>: letra minúscula seguida de parêntese (a), b)); desdobra inciso.</li>
<li><b>Item</b>: algarismo arábico seguido de ponto (1., 2.); desdobra alínea.</li>
<li>Agrupamentos: artigos em <b>Capítulos</b>, capítulos em <b>Títulos</b>, títulos em <b>Livros</b>, livros em <b>Partes</b> (Geral e Especial ou numeradas por extenso); capítulos podem ter <b>Seções</b> e <b>Subseções</b>. Capítulos, títulos, livros e partes grafados em letras maiúsculas e identificados por algarismos romanos; seções e subseções em algarismos romanos, grafadas em minúsculas com inicial maiúscula (regra do art. 10, V e VI).</li></ul>

<h4>Redação (LC 95, art. 11)</h4>
<p><b>Clareza</b>: palavras e expressões em sentido comum, salvo técnica; frases curtas e concisas; ordem direta; evitar preciosismo, neologismo e adjetivação; uniformidade do tempo verbal, preferindo o presente ou o futuro simples do presente. <b>Precisão</b>: articular a linguagem para a ideia pretendida; mesma palavra para a mesma ideia; evitar sinônimos com propósito estilístico; grafar números por extenso (salvo datas, números de leis e casos de prejuízo à compreensão), sem a indicação em algarismos entre parênteses; expressar por extenso os percentuais; indicar as remissões pelo padrão "art. 8º, § 1º, da Lei nº 5.905, de 1973". <b>Ordem lógica</b>: reunir sob as categorias de agregação as disposições relacionadas; restringir o conteúdo de cada artigo a um único assunto ou princípio; expressar no caput a norma geral e nos parágrafos os aspectos complementares e exceções; promover as discriminações e enumerações por incisos, alíneas e itens.</p>

<h4>Alteração e consolidação (LC 95, arts. 12 e 13)</h4>
<p>Alteração por: (a) reprodução integral em novo texto quando substancial; (b) revogação parcial; (c) substituição, supressão ou acréscimo de dispositivos. É <b>vedada</b> a renumeração de artigos e unidades superiores; o dispositivo acrescido recebe o número do anterior com letra maiúscula ("Art. 15-A"); o dispositivo revogado mantém o número com a indicação "(Revogado)"; o dispositivo alterado recebe a indicação "(NR)" ao final. A <b>consolidação</b> (art. 13) reúne em um único diploma todas as normas sobre a mesma matéria, com revogação formal das anteriores e sem modificação do alcance nem interrupção da vigência. Na Lei 7.498/1986, os arts. 15-A a 15-C inseridos pela Lei 14.434/2022 são exemplo do padrão "artigo-letra".</p>

<h4>Minuta de resolução do Cofen: roteiro</h4>
<ol><li>Verificar <b>competência</b>: Lei 5.905, art. 8º (regimentos, Código de Deontologia, provimentos e instruções, modelo de carteira). Resolução não pode criar obrigação não prevista em lei (CF, art. 5º, II).</li>
<li>Epígrafe, ementa e preâmbulo com base legal; "CONSIDERANDO" com os motivos (LINDB, art. 20: consequências práticas da decisão).</li>
<li>Art. 1º com objeto e âmbito; um assunto por artigo; definições em artigo próprio.</li>
<li>Disposições transitórias, prazo de adaptação (vacância razoável), cláusula de vigência e revogação expressa das resoluções anteriores.</li>
<li>Publicação no Diário Oficial da União e no sítio do Cofen; análise de impacto regulatório quando exigida (Lei 13.874/2019, art. 5º, para a Administração federal, no que couber).</li>
<li>No Executivo federal, o padrão é o decreto sobre elaboração de atos normativos (Decreto 12.002/2024, que substituiu o Decreto 9.191/2017), que detalha estrutura, exposição de motivos e consulta pública.</li></ol>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Numeração: artigos e parágrafos são <b>ordinais até o nono</b> e cardinais a partir do 10 (Art. 10, não Art. 10º). Incisos em <b>romanos</b>, alíneas em <b>letras minúsculas</b>, itens em <b>arábicos</b>. Trocar essas correspondências é a pegadinha mais comum.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Cláusula "entra em vigor na data de sua publicação" é reservada a leis de <b>pequena repercussão</b> (art. 8º). Revogação deve ser <b>expressa</b> (art. 9º): a cláusula "revogam-se as disposições em contrário" <b>não</b> atende à LC 95. É <b>vedada</b> a renumeração de artigos em alteração (art. 12, III, b).</div>
`
    },
    {
      id: "e8-04",
      tit: "Petições e recursos judiciais",
      sub: "Petição inicial, contestação, embargos à execução e recursos do CPC na atuação contenciosa do Coren",
      tags: "peticao inicial art 319 cpc contestacao art 335 recursos apelacao agravo embargos de declaracao recurso especial extraordinario prazo em dobro art 183 preparo art 1007 embargos a execucao fiscal lef art 16 estrutura peca",
      leis: ["cpc", "l12016"],
      body: `
<h4>Em 1 minuto</h4>
<p>O contencioso do Coren concentra-se em: <b>execuções fiscais</b> (autor), <b>ações anulatórias</b> de penas éticas e de autos de infração (réu), <b>mandados de segurança</b> (autoridade coatora), <b>ações de obrigação de fazer</b> contra instituições de saúde (autor), <b>reclamações trabalhistas</b> (réu, na Justiça do Trabalho) e <b>ações civis públicas</b>. Toda peça segue a lógica <b>endereçamento, qualificação, fatos, fundamentos, pedidos, provas, valor da causa</b> (CPC, art. 319). Os recursos têm prazo geral de <b>15 dias</b> (art. 1.003, § 5º), exceto embargos de declaração (<b>5 dias</b>, art. 1.023); o conselho conta prazos <b>em dobro</b> (art. 183) e está <b>dispensado de preparo</b> (art. 1.007, § 1º).</p>

<h4>Petição inicial (CPC, art. 319)</h4>
<div class="tbwrap"><table><tr><th>Requisito</th><th>Na prática do Coren</th></tr>
<tr><td>I - Juízo a que é dirigida</td><td>"Excelentíssimo Senhor Juiz Federal da __ Vara Federal da Seção Judiciária de __" (CF, art. 109, I)</td></tr>
<tr><td>II - Qualificação das partes</td><td>Coren-XX, autarquia federal, CNPJ, endereço, e-mail; réu com CPF/CNPJ e endereço</td></tr>
<tr><td>III - Fatos e fundamentos jurídicos</td><td>Relatório da fiscalização, auto de infração, base legal (Lei 7.498, art. 2º; Lei 5.905, art. 15)</td></tr>
<tr><td>IV - Pedido com suas especificações</td><td>Certo e determinado; tutela de urgência (art. 300) quando há risco à saúde</td></tr>
<tr><td>V - Valor da causa</td><td>Art. 292; nas obrigações de fazer, valor estimado do benefício</td></tr>
<tr><td>VI - Provas</td><td>Documental (autos de infração), testemunhal (enfermeiros fiscais), perícia</td></tr>
<tr><td>VII - Opção por audiência de conciliação</td><td>Em regra o conselho indica desinteresse quando a matéria é indisponível (art. 334, § 4º, II)</td></tr></table></div>
<p>Estrutura textual: cabeçalho, identificação da ação, qualificação, "I - Dos fatos", "II - Do direito" (preliminares: competência, legitimidade, interesse; mérito), "III - Da tutela de urgência", "IV - Dos pedidos" (em itens), "V - Das provas", valor da causa, requerimentos finais (citação, intimação do MP quando cabível), "Nestes termos, pede deferimento", local, data, assinatura com OAB. Documentos indispensáveis juntados (art. 320).</p>

<h4>Contestação e defesas</h4>
<p>Prazo de 15 dias (art. 335), <b>em dobro</b> para o Coren (art. 183). Conteúdo: preliminares do art. 337 (incompetência, inépcia, ilegitimidade, falta de interesse, coisa julgada, prescrição é mérito), impugnação específica dos fatos (art. 341) e mérito: regularidade do processo ético (contraditório, motivação, competência do Plenário), proporcionalidade da pena, legalidade da resolução. Pode haver <b>reconvenção</b> na própria contestação (art. 343). Nas <b>execuções fiscais</b>, a defesa do executado são os <b>embargos</b> (LEF, art. 16: 30 dias, com garantia do juízo) e a exceção de pré-executividade (Súmula 393/STJ, matérias de ordem pública sem dilação probatória); o Coren responde aos embargos em <b>30 dias</b> (LEF, art. 17), sem dobra.</p>

<h4>Recursos no CPC</h4>
<div class="lei"><span class="ref">CPC, art. 1.003, § 5º</span>Excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de 15 (quinze) dias.</div>
<div class="lei"><span class="ref">CPC, art. 1.007, § 1º</span>São dispensados de preparo, inclusive porte de remessa e de retorno, os recursos interpostos pelo Ministério Público, pela União, pelo Distrito Federal, pelos Estados, pelos Municípios, e respectivas autarquias, e pelos que gozam de isenção legal.</div>
<div class="tbwrap"><table><tr><th>Recurso</th><th>Cabimento</th><th>Prazo</th><th>Observação para o Coren</th></tr>
<tr><td>Apelação (art. 1.009)</td><td>Sentença</td><td>15 dias (30 para o conselho)</td><td>Interposta no 1º grau, razões e preliminares; efeito suspensivo em regra (art. 1.012)</td></tr>
<tr><td>Agravo de instrumento (art. 1.015)</td><td>Decisões interlocutórias listadas (tutela provisória, mérito parcial, rejeição de convenção de arbitragem etc.) e taxatividade mitigada (Tema 988/STJ)</td><td>15 dias (30)</td><td>Direto no TRF; cópias obrigatórias (art. 1.017) dispensadas no processo eletrônico</td></tr>
<tr><td>Agravo interno (art. 1.021)</td><td>Decisão monocrática do relator</td><td>15 dias (30)</td><td>Dirigido ao colegiado</td></tr>
<tr><td>Embargos de declaração (art. 1.022)</td><td>Obscuridade, contradição, omissão, erro material</td><td>5 dias (10)</td><td>Interrompem o prazo dos demais recursos (art. 1.026)</td></tr>
<tr><td>Recurso ordinário (art. 1.027)</td><td>MS denegado em única instância por TRF/TJ (ao STJ)</td><td>15 dias (30)</td><td>Lei 12.016, art. 18</td></tr>
<tr><td>Recurso especial (art. 1.029; CF, art. 105, III)</td><td>Violação de lei federal ou divergência</td><td>15 dias (30)</td><td>Prequestionamento; Súmula 7/STJ veda reexame de fatos; relevância (CF, art. 105, § 2º, EC 125/2022)</td></tr>
<tr><td>Recurso extraordinário (art. 1.029; CF, art. 102, III)</td><td>Questão constitucional</td><td>15 dias (30)</td><td>Repercussão geral (art. 1.035); ofensa reflexa não cabe</td></tr></table></div>
<p>Requisitos de admissibilidade: cabimento, legitimidade, interesse, tempestividade, regularidade formal, inexistência de fato impeditivo ou extintivo e <b>preparo</b>, do qual o Coren está <b>dispensado</b> (art. 1.007, § 1º: União, Estados, Municípios, autarquias e MP). A dobra do art. 183 <b>não</b> se aplica quando a lei fixa prazo próprio para o ente público (art. 183, § 2º) nem na execução fiscal para os embargos (prazo é do executado). O recurso adesivo (art. 997) segue o prazo da resposta.</p>

<h4>Estrutura padrão de um recurso</h4>
<ol><li><b>Petição de interposição</b> dirigida ao juízo de origem (apelação) ou ao tribunal (agravo), com indicação do recurso, do processo e das partes, requerendo o recebimento e a remessa.</li>
<li><b>Razões recursais</b> em peça apartada: endereçamento ao tribunal ("Egrégio Tribunal Regional Federal da __ Região; Colenda Turma"), síntese da demanda, tempestividade e dispensa de preparo, preliminares, mérito com fundamentos legais e jurisprudenciais, pedido de reforma ou anulação, prequestionamento quando necessário.</li>
<li>Nos recursos excepcionais: demonstração de <b>repercussão geral</b> (RE) ou <b>relevância</b> (REsp) em preliminar formal, indicação do dispositivo violado, cotejo analítico na divergência (art. 1.029, § 1º).</li></ol>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Embargos de declaração: <b>5 dias</b> e <b>interrompem</b> (não suspendem) o prazo. Prazo recursal geral: <b>15 dias</b>, em dobro para o Coren (<b>30</b>). Dizer que a autarquia deve recolher <b>preparo</b>: ERRADO (art. 1.007, § 1º). Dizer que o Coren tem prazo em dobro para impugnar embargos à execução fiscal: ERRADO (LEF, art. 17: 30 dias; prazo próprio).</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Agravo de instrumento: o rol do art. 1.015 é de <b>taxatividade mitigada</b> (Tema 988/STJ), cabendo quando houver urgência decorrente da inutilidade do julgamento na apelação. Item que afirme rol exemplificativo ou taxativo absoluto está errado.</div>
`
    },
    {
      id: "e8-05",
      tit: "Manifestações em processos administrativos e consultas jurídicas",
      sub: "Pareceres em licitação, pessoal e processo ético; resposta a consultas de Corens e de inscritos",
      tags: "manifestacao processo administrativo consulta juridica lei 9784 motivacao art 50 parecer em licitacao art 53 parecer em processo etico consulta de inscrito duvida lei 5905 art 8 v competencia resposta",
      leis: ["l9784", "l14133", "l5905"],
      body: `
<h4>Em 1 minuto</h4>
<p>Dentro do Coren, o advogado produz <b>manifestações</b> nos processos administrativos em curso (licitação, pessoal, inscrição, PED, LAI, sindicância) e responde <b>consultas</b> formuladas pela Diretoria, pelo Plenário, por setores internos, por Corens (ao Cofen, Lei 5.905, art. 8º, V) e, com limites, por inscritos e instituições. A manifestação é peça <b>interna</b>, opinativa, que sustenta a <b>motivação</b> do ato (Lei 9.784, art. 50, § 1º). A consulta jurídica responde a questão <b>abstrata ou concreta</b> formulada por escrito, exige delimitação do objeto e não substitui a decisão da autoridade nem o processo próprio (não se responde consulta sobre caso pendente de julgamento ético).</p>

<h4>Manifestação no processo administrativo</h4>
<p>Fundamento: Lei 9.784, art. 38 (interessado pode juntar documentos e pareceres e requerer diligências), art. 39 (intimação para prova com antecedência mínima de três dias úteis), art. 44 (alegações finais em <b>dez dias</b>), art. 47 (relatório do órgão instrutor com proposta de decisão), art. 49 (decisão em <b>trinta dias</b>, prorrogáveis). A Procuradoria se manifesta normalmente por <b>parecer</b> ou <b>cota</b> (manifestação breve). Toda manifestação deve: identificar o processo e o interessado; delimitar a questão; indicar competência e prazos; analisar a legalidade; propor encaminhamento. Nas decisões que neguem direitos, imponham sanções ou decidam recursos, a motivação é obrigatória e pode remeter ao parecer (art. 50, I, II, V e § 1º).</p>
<div class="lei"><span class="ref">Lei 9.784/1999, art. 50, § 1º</span>A motivação deve ser explícita, clara e congruente, podendo consistir em declaração de concordância com fundamentos de anteriores pareceres, informações, decisões ou propostas, que, neste caso, serão parte integrante do ato.</div>
<div class="lei"><span class="ref">Lei 9.784/1999, art. 44</span>Encerrada a instrução, o interessado terá o direito de manifestar-se no prazo máximo de dez dias, salvo se outro prazo for legalmente fixado.</div>

<div class="tbwrap"><table><tr><th>Processo</th><th>Momento da manifestação jurídica</th><th>Fundamento</th><th>Conteúdo típico</th></tr>
<tr><td>Licitação e contratação direta</td><td>Fim da fase preparatória; antes do aditivo</td><td>Lei 14.133, art. 53 e § 4º</td><td>Legalidade do edital, minuta de contrato, pesquisa de preços (art. 23), justificativa de dispensa (art. 72), termo de referência</td></tr>
<tr><td>Processo ético-disciplinar</td><td>Assessoria à comissão e ao Plenário; análise de nulidades; recurso ao Cofen</td><td>Lei 5.905, art. 18; Lei 9.784, art. 69</td><td>Regularidade da citação, prescrição (Lei 9.873), proporcionalidade, competência para a pena</td></tr>
<tr><td>Inscrição e registro</td><td>Indeferimento, cancelamento, anulação</td><td>Lei 7.498, art. 2º; Lei 9.784, arts. 50 e 54</td><td>Preenchimento de requisitos, decadência de 5 anos, má-fé</td></tr>
<tr><td>Pessoal (CLT)</td><td>Sindicância, processo disciplinar, dispensa motivada, acumulação</td><td>CF, art. 37; CLT; Súmula 390/TST</td><td>Ampla defesa, motivação, teto, nepotismo (SV 13)</td></tr>
<tr><td>LAI e LGPD</td><td>Recurso contra negativa de acesso; incidente de segurança</td><td>Lei 12.527, arts. 15 e 16; Lei 13.709, art. 48</td><td>Sigilo, dados pessoais de inscritos, recurso em 10 dias (Lei 12.527, art. 15)</td></tr>
<tr><td>Prestação de contas / TCU</td><td>Diligências, audiência, citação</td><td>Lei 8.443, arts. 12 e 31</td><td>Ver tema 8.7</td></tr></table></div>

<h4>Consulta jurídica: como responder</h4>
<ol><li><b>Admissibilidade</b>: quem consulta tem legitimidade? A matéria é jurídica (e não técnica de enfermagem, que cabe à Câmara Técnica)? Há processo pendente sobre o mesmo fato? Consulta de inscrito sobre caso concreto em PED não é respondida pela Procuradoria, para preservar a imparcialidade do julgamento.</li>
<li><b>Delimitação</b>: reescrever a pergunta em quesitos objetivos; registrar as premissas de fato fornecidas pelo consulente (a resposta vale para essas premissas).</li>
<li><b>Fundamentação</b>: hierarquia das fontes (CF, lei, decreto, resolução do Cofen, jurisprudência vinculante, doutrina). Indicar divergências e o entendimento do Cofen.</li>
<li><b>Conclusão</b>: resposta direta a cada quesito; recomendações; ressalva de que a resposta não vincula o Plenário nem o Judiciário.</li>
<li><b>Forma</b>: parecer (consulta formal da autoridade) ou nota jurídica/ofício-resposta (consulta externa). Linguagem clara, sem jargão desnecessário (Lei 14.133, art. 53, § 1º, II, como parâmetro de redação).</li></ol>
<p>No Cofen, a Lei 5.905 atribui ao Conselho Federal <b>dirimir as dúvidas suscitadas pelos Conselhos Regionais</b> (art. 8º, V): a consulta de um Coren ao Cofen gera parecer da Procuradoria federal, aprovado ou não pelo Plenário, e pode converter-se em <b>decisão</b> ou <b>resolução</b> para uniformizar procedimentos (art. 8º, IV).</p>

<h4>Erros que a banca explora</h4>
<ul><li>Chamar a manifestação da Procuradoria de "decisão": ela é opinativa; quem decide é a autoridade (Presidente, Diretoria ou Plenário).</li>
<li>Responder consulta sobre fato pendente em processo ético, comprometendo a imparcialidade.</li>
<li>Omitir a análise de <b>competência</b> (Coren x Cofen; Plenário x Presidência) e de <b>prazos</b> (decadência do art. 54; prescrição da Lei 9.873; prazos recursais).</li>
<li>Decidir contra o parecer <b>sem motivar</b> (Lei 9.784, art. 50, VII).</li>
<li>Usar fecho de ofício ("Atenciosamente") em parecer; o fecho correto é "É o parecer" ou "À consideração superior".</li></ul>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Alegações finais no processo administrativo: <b>10 dias</b> (Lei 9.784, art. 44). Decisão: <b>30 dias</b> após a instrução, prorrogáveis por igual período motivadamente (art. 49). Intimação para diligência: antecedência mínima de <b>3 dias úteis</b> (art. 26, § 2º). A banca troca por 5, 15 ou 60.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>O parecer que a autoridade adota como fundamento passa a <b>integrar</b> o ato (art. 50, § 1º). Logo, vício de motivação do parecer contamina a decisão; item que diga que a decisão fica imune a vícios do parecer adotado está errado.</div>
`
    },
    {
      id: "e8-06",
      tit: "Defesas e informações processuais: o mandado de segurança",
      sub: "Informações da autoridade coatora (Lei 12.016/2009, art. 7º), ingresso da pessoa jurídica e defesa do Coren",
      tags: "mandado de seguranca informacoes autoridade coatora art 7 lei 12016 dez dias pessoa juridica art 7 ii liminar art 7 iii decadencia 120 dias art 23 autoridade art 1 par 1 defesa do coren recurso autoridade art 14 par 2 honorarios art 25",
      leis: ["l12016", "cpc"],
      body: `
<h4>Em 1 minuto</h4>
<p>No mandado de segurança contra ato do Coren, há <b>duas peças de defesa</b>: as <b>informações</b> da autoridade coatora (presidente, por exemplo), prestadas em <b>10 dias</b> (Lei 12.016, art. 7º, I), e a <b>manifestação da pessoa jurídica</b> (o Coren), que recebe ciência e pode ingressar no feito (art. 7º, II). Em 48 horas da notificação da <b>liminar</b>, a autoridade remete cópia ao órgão de representação judicial (art. 9º). A estratégia de defesa inclui: decadência de 120 dias (art. 23), ausência de direito líquido e certo (necessidade de prova), inadequação da via (ato com recurso administrativo com efeito suspensivo, art. 5º, I), ilegitimidade da autoridade indicada e, no mérito, a legalidade do ato. Não há honorários (art. 25) e a autoridade pode recorrer (art. 14, § 2º).</p>

<h4>Quem é a autoridade coatora no Coren</h4>
<div class="lei"><span class="ref">Lei 12.016/2009, art. 6º, § 3º</span>Considera-se autoridade coatora aquela que tenha praticado o ato impugnado ou da qual emane a ordem para a sua prática.</div>
<p>Pelo art. 1º, § 1º, os administradores de entidades autárquicas equiparam-se a autoridades. Se o indeferimento da inscrição foi assinado pelo <b>Presidente</b>, ele é a autoridade; se a pena ética foi aplicada pelo <b>Plenário</b>, indica-se o Presidente como representante do colegiado; se o ato é de <b>chefe de setor</b> por delegação, a autoridade é o delegado (Súmula 510/STF). A indicação errônea pode levar à extinção, mas o STJ admite a <b>teoria da encampação</b> quando a autoridade superior indicada defende o mérito do ato, há vínculo hierárquico e não há modificação de competência (Súmula 628/STJ). A petição deve indicar também a <b>pessoa jurídica</b> (art. 6º, caput).</p>

<h4>As informações (art. 7º, I)</h4>
<div class="lei"><span class="ref">Lei 12.016/2009, art. 7º, I a III</span>Ao despachar a inicial, o juiz ordenará: I - que se notifique o coator do conteúdo da petição inicial, enviando-lhe a segunda via apresentada com as cópias dos documentos, a fim de que, no prazo de 10 (dez) dias, preste as informações; II - que se dê ciência do feito ao órgão de representação judicial da pessoa jurídica interessada, enviando-lhe cópia da inicial sem documentos, para que, querendo, ingresse no feito; III - que se suspenda o ato que deu motivo ao pedido, quando houver fundamento relevante e do ato impugnado puder resultar a ineficácia da medida, caso seja finalmente deferida, sendo facultado exigir do impetrante caução, fiança ou depósito, com o objetivo de assegurar o ressarcimento à pessoa jurídica.</div>
<p>As informações são <b>ato da autoridade</b>, não da parte: têm natureza de esclarecimento ao juízo sobre os fatos e o fundamento do ato. Na prática são redigidas pela Procuradoria e assinadas pelo presidente. O prazo de <b>10 dias</b> é próprio (não dobra pelo art. 183 do CPC). Estrutura: endereçamento ao juízo; identificação do MS e do impetrante; "I - Síntese da impetração"; "II - Dos fatos" (relato fiel do processo administrativo, com documentos); "III - Preliminares" (decadência, ilegitimidade da autoridade, inadequação da via, litispendência, ausência de prova pré-constituída); "IV - Do mérito" (legalidade, competência, motivação, observância do contraditório); "V - Da liminar" (ausência de fundamento relevante e de risco; vedações do art. 7º, § 2º); "VI - Conclusão" (denegação da ordem); fecho ("São as informações, que presto no prazo legal").</p>

<h4>Manifestação da pessoa jurídica (art. 7º, II)</h4>
<p>O Coren, por sua Procuradoria, <b>pode</b> ingressar como parte interessada e apresentar defesa plena, inclusive recorrer da sentença e requerer suspensão de segurança (art. 15). É nesse momento que se juntam documentos, se discute a jurisprudência e se formulam pedidos. A pessoa jurídica suporta os efeitos patrimoniais (art. 2º) e, por isso, a competência é da Justiça Federal. Diferença: as informações esclarecem; a manifestação da pessoa jurídica <b>defende</b>.</p>

<h4>Liminar e medidas contra ela</h4>
<ul><li>Requisitos (art. 7º, III): fundamento relevante e risco de ineficácia. Vedações (§ 2º): compensação de créditos tributários, entrega de mercadorias do exterior, reclassificação de servidores, aumento ou extensão de vantagens ou pagamento de qualquer natureza. Atenção: o STF, na <b>ADI 4.296</b> (2021), declarou <b>inconstitucionais</b> o § 2º do art. 7º (vedação genérica de liminar) e o § 2º do art. 22 (oitiva prévia obrigatória de 72 horas no MS coletivo); a liminar passa a depender só dos requisitos do art. 7º, III.</li>
<li>Contra a liminar: <b>agravo de instrumento</b> (art. 7º, § 1º) e <b>pedido de suspensão</b> ao presidente do tribunal por grave lesão à ordem, saúde, segurança ou economia públicas (art. 15), que não se prejudicam mutuamente (§ 3º).</li>
<li>A autoridade tem <b>48 horas</b> para remeter ao órgão de representação judicial cópia do mandado notificatório da liminar (art. 9º).</li>
<li>Perempção ou caducidade da liminar se o impetrante criar obstáculo ou deixar de promover atos por mais de 3 dias úteis (art. 8º).</li></ul>

<div class="tbwrap"><table><tr><th>Prazo</th><th>Lei 12.016</th><th>Para quem</th></tr>
<tr><td>Decadência para impetrar</td><td>120 dias (art. 23)</td><td>Impetrante</td></tr>
<tr><td>Informações</td><td>10 dias (art. 7º, I)</td><td>Autoridade coatora</td></tr>
<tr><td>Remessa da liminar ao órgão jurídico</td><td>48 horas (art. 9º)</td><td>Autoridade</td></tr>
<tr><td>Parecer do MP</td><td>10 dias improrrogáveis (art. 12)</td><td>Ministério Público</td></tr>
<tr><td>Sentença</td><td>30 dias (art. 12, p. único)</td><td>Juiz</td></tr>
<tr><td>Agravo da suspensão de segurança</td><td>5 dias (art. 15)</td><td>Partes</td></tr>
<tr><td>Manifestação em MS coletivo antes da liminar</td><td>72 horas (art. 22, § 2º), dispositivo declarado inconstitucional na ADI 4.296</td><td>Pessoa jurídica de direito público</td></tr></table></div>

<h4>Pós-sentença</h4>
<p>Sentença concessiva: <b>remessa necessária</b> (art. 14, § 1º), apelação pela pessoa jurídica e pela <b>autoridade</b> (§ 2º), execução provisória salvo vedações de liminar (§ 3º). Sentença denegatória: apelação; se denegada em única instância por tribunal, <b>recurso ordinário</b> (art. 18). Sem honorários (art. 25; Súmulas 512/STF e 105/STJ), mas com litigância de má-fé possível. Descumprir decisão em MS é crime de desobediência (art. 26). A denegação sem mérito não impede ação própria (art. 19).</p>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Informações em <b>10 dias</b> pela <b>autoridade</b>; ciência à <b>pessoa jurídica</b> para, <b>querendo</b>, ingressar (ingresso facultativo). Trocar os papéis ou dizer que a pessoa jurídica é obrigada a contestar: ERRADO. Dizer que a autoridade coatora <b>não</b> pode recorrer: ERRADO (art. 14, § 2º).</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>O prazo das informações é <b>próprio</b> e não se dobra (CPC, art. 183, § 2º). O MS coletivo não exige autorização especial dos membros (art. 21); a exigência de ouvir a pessoa jurídica em 72 horas antes da liminar (art. 22, § 2º) foi declarada inconstitucional na ADI 4.296, assim como a vedação genérica de liminares do art. 7º, § 2º.</div>
`
    },
    {
      id: "e8-07",
      tit: "Respostas a órgãos de controle: TCU e Lei 8.443/1992",
      sub: "Diligências, audiência, citação, tomada de contas especial e recursos no processo de contas do Coren",
      tags: "tcu lei 8443 resposta diligencia audiencia citacao tomada de contas especial art 8 julgamento art 16 debito multa art 57 58 recurso reconsideracao embargos revisao art 32 33 34 35 sv 3 tema 899 prescricao resolucao tcu 344",
      leis: ["cf88", "l9784"],
      body: `
<h4>Em 1 minuto</h4>
<p>O Coren responde ao TCU em três situações: <b>diligência</b> (pedido de documentos e esclarecimentos, sem imputação), <b>audiência</b> (para justificar ato irregular sem débito, art. 12, III, da Lei 8.443) e <b>citação</b> (para defesa ou recolhimento de débito, art. 12, II). A peça é a <b>resposta</b>, <b>razões de justificativa</b> ou <b>alegações de defesa</b>, com estrutura de relatório, análise item a item dos achados e conclusão. Garante-se contraditório e ampla defesa (CF, art. 5º, LV; Lei 8.443, art. 31; SV 3). O julgamento resulta em contas <b>regulares</b>, <b>regulares com ressalva</b> ou <b>irregulares</b> (art. 16), com débito e multa (arts. 19, 57 e 58). Recursos: <b>reconsideração</b> (15 dias, efeito suspensivo), <b>embargos</b> (10 dias) e <b>revisão</b> (5 anos, sem efeito suspensivo), arts. 32 a 35.</p>

<h4>Jurisdição do TCU sobre o Coren</h4>
<div class="lei"><span class="ref">Lei 8.443/1992, art. 5º (trechos)</span>A jurisdição do Tribunal abrange: I - qualquer pessoa física, órgão ou entidade a que se refere o inciso I do art. 1º desta Lei, que utilize, arrecade, guarde, gerencie ou administre dinheiros, bens e valores públicos ou pelos quais a União responda, ou que, em nome desta assuma obrigações de natureza pecuniária; II - aqueles que derem causa a perda, extravio ou outra irregularidade de que resulte dano ao Erário; (...) VIII - os sucessores dos administradores e responsáveis a que se refere este artigo, até o limite do valor do patrimônio transferido, nos termos do inciso XLV do art. 5º da Constituição Federal.</div>
<p>Com base no MS 21.797 e no art. 70, parágrafo único, da CF, os dirigentes do Cofen e dos Corens prestam contas anuais e podem ser chamados em processos de fiscalização (auditorias, representações, denúncias) e de <b>tomada de contas especial</b> (TCE).</p>

<h4>Tomada de contas especial (art. 8º)</h4>
<p>Instaura-se diante de <b>omissão no dever de prestar contas</b>, não comprovação da aplicação de recursos, desfalque, desvio ou prática de ato ilegal de que resulte dano ao erário. A autoridade administrativa competente (o presidente do Coren, no caso de dano causado por gestor subordinado), sob pena de responsabilidade solidária, deve <b>imediatamente</b> adotar providências para apurar fatos, identificar responsáveis, quantificar o dano e obter o ressarcimento; só se frustradas, instaura a TCE e a remete ao TCU quando o valor supera o limite anual fixado pelo Tribunal (§ 2º). A Procuradoria assessora a comissão de TCE e redige o relatório.</p>

<h4>A resposta ao TCU: estrutura</h4>
<div class="tbwrap"><table><tr><th>Chamamento</th><th>Peça</th><th>Finalidade</th><th>Fundamento</th></tr>
<tr><td>Diligência / oitiva</td><td>Ofício-resposta com documentos</td><td>Esclarecer e documentar; pode evitar audiência</td><td>Lei 8.443, art. 11; RI/TCU</td></tr>
<tr><td>Audiência</td><td>Razões de justificativa</td><td>Justificar ato irregular sem débito; evitar multa do art. 58</td><td>Art. 12, III</td></tr>
<tr><td>Citação</td><td>Alegações de defesa ou recolhimento do débito</td><td>Afastar débito; comprovar boa-fé para contas regulares com ressalva</td><td>Art. 12, II e § 2º</td></tr>
<tr><td>Oitiva prévia em medida cautelar</td><td>Manifestação em prazo curto</td><td>Evitar suspensão de licitação ou de pagamento</td><td>RI/TCU; CF, art. 71, IX</td></tr></table></div>
<p>Roteiro da peça: (1) endereçamento ao Ministro-Relator ou à unidade técnica, número do TC e do ofício de chamamento; (2) tempestividade (prazo fixado no ofício, em regra <b>15 dias</b> conforme o Regimento Interno, prorrogável uma vez a pedido); (3) síntese dos achados numerados exatamente como no ofício; (4) para cada achado: fatos, documentos, fundamento legal, jurisprudência do TCU (acórdãos, súmulas do TCU), argumentos de boa-fé, ausência de dolo ou erro grosseiro (LINDB, art. 28), providências corretivas adotadas; (5) preliminares: prescrição (Resolução TCU 344/2022: cinco anos, com interrupções; Tema 899/STF: prescritível o ressarcimento fundado em decisão do TCU), ilegitimidade (gestor não ordenador), ausência de nexo; (6) pedidos: acolhimento das razões, julgamento pela regularidade ou regularidade com ressalva, não aplicação de multa, ou subsidiariamente redução; (7) documentos anexos e assinatura do responsável com advogado.</p>
<div class="lei"><span class="ref">Lei 8.443/1992, art. 12, § 2º</span>Reconhecida pelo Tribunal a boa-fé, a liquidação tempestiva do débito atualizado monetariamente sanará o processo, se não houver sido observada outra irregularidade nas contas.</div>

<h4>Julgamento, sanções e recursos</h4>
<ul><li><b>Art. 16</b>: regulares (quitação plena, art. 17); regulares com ressalva (impropriedade formal sem dano; quitação com determinações, art. 18); irregulares (omissão, ato ilegal ou antieconômico, dano, desfalque).</li>
<li><b>Art. 19</b>: contas irregulares com débito: condenação ao pagamento atualizado com juros, podendo cumular multa do <b>art. 57</b> (até 100% do dano); sem débito: multa do <b>art. 58</b>.</li>
<li><b>Art. 60</b>: inabilitação de 5 a 8 anos para cargo em comissão ou função de confiança; <b>art. 46</b>: inidoneidade de licitante por até 5 anos; <b>art. 44</b>: afastamento provisório e indisponibilidade de bens por até 1 ano.</li>
<li><b>Título executivo</b> (CF, art. 71, § 3º; Lei 8.443, art. 23, III, b): a cobrança judicial é promovida pela AGU, não pelo TCU.</li>
<li><b>Recursos</b> (arts. 32 a 35): <b>reconsideração</b> em 15 dias, efeito suspensivo, uma só vez; <b>embargos de declaração</b> em 10 dias para obscuridade, omissão ou contradição; <b>revisão</b> em 5 anos, sem efeito suspensivo, por erro de cálculo, falsidade de documento ou documentos novos. Nos processos de fiscalização (não de contas) cabe <b>pedido de reexame</b> (art. 48).</li>
<li>A decisão definitiva do TCU é controlável pelo <b>Judiciário</b> quanto à legalidade e ao devido processo, não quanto ao mérito técnico (MS no STF, CF, art. 102, I, d).</li></ul>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Trocar os prazos: reconsideração <b>15 dias</b> (com efeito suspensivo), embargos <b>10 dias</b>, revisão <b>5 anos</b> (sem efeito suspensivo). Dizer que o TCU <b>executa</b> suas próprias decisões: ERRADO (título executivo cobrado pela AGU na Justiça Federal). Dizer que a pretensão de ressarcimento fundada em decisão do TCU é imprescritível: ERRADO (Tema 899).</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Audiência é para ato irregular <b>sem débito</b> (razões de justificativa); citação é para <b>débito</b> (alegações de defesa ou pagamento). SV 3: contraditório e ampla defesa perante o TCU quando a decisão puder anular ato que beneficie o interessado, exceto apreciação inicial de aposentadoria.</div>
`
    },
    {
      id: "e8-08",
      tit: "Redação oficial: Manual de Redação da Presidência da República",
      sub: "Padrão ofício, pronomes de tratamento, fechos, atributos da redação oficial e e-mail institucional",
      tags: "redacao oficial manual de redacao presidencia 3 edicao padrao oficio pronomes de tratamento vossa excelencia vossa senhoria fechos respeitosamente atenciosamente impessoalidade clareza concisao formalidade uniformidade e-mail oficio circular",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>A redação oficial é a maneira pela qual o Poder Público redige comunicações e atos normativos. Pelo <b>Manual de Redação da Presidência da República (3ª edição, 2018)</b>, seus atributos são <b>clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, e uso da norma padrão</b>. A 3ª edição unificou aviso, ofício e memorando no <b>padrão ofício</b>, aboliu "Digníssimo" e "Ilustríssimo" e reduziu os fechos a dois: <b>Respeitosamente</b> (autoridade superior, inclusive o Presidente da República) e <b>Atenciosamente</b> (autoridade de mesma hierarquia, inferior ou particulares). "Vossa Excelência" é usado para as altas autoridades listadas no Manual; "Vossa Senhoria" para as demais e para particulares; "Doutor" não é forma de tratamento.</p>

<h4>Atributos e impessoalidade</h4>
<div class="lei"><span class="ref">CF/88, art. 37, caput</span>A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência e, também, ao seguinte: (...)</div>
<p>A impessoalidade decorre do art. 37 da CF: quem comunica é o <b>serviço público</b> (o Coren), não a pessoa; evita-se o tom pessoal, impressões subjetivas e o uso da primeira pessoa fora das fórmulas padronizadas. A formalidade exige polidez e civilidade; a padronização, uniformidade de diagramação; a concisão, transmitir o máximo de informação com o mínimo de palavras, sem redundâncias. A clareza exige vocabulário comum, frases na ordem direta, períodos curtos, e <b>linguagem simples</b> compatível com o leitor.</p>

<h4>Padrão ofício: partes</h4>
<div class="tbwrap"><table><tr><th>Parte</th><th>Regra do Manual</th></tr>
<tr><td>Cabeçalho</td><td>Brasão da República (ou logomarca institucional), nome do órgão e da unidade, endereço. Só na primeira página</td></tr>
<tr><td>Identificação do expediente</td><td>Nome do documento (OFÍCIO), indicação de numeração (Nº), informações do documento (número, ano e siglas da unidade, separados por barras): OFÍCIO Nº 123/2026/PROJUR/COREN-SP</td></tr>
<tr><td>Local e data</td><td>Por extenso, alinhado à direita: Brasília, 10 de março de 2026. Nome do mês em minúscula; ponto final</td></tr>
<tr><td>Endereçamento</td><td>Vocativo + nome + cargo + endereço, alinhado à esquerda: A Sua Excelência o Senhor / Nome / Ministro de Estado da Saúde / Esplanada... (não se usa "Ao Senhor" nem "Ilmo.")</td></tr>
<tr><td>Assunto</td><td>Resumo do teor em poucas palavras, em negrito, com ponto final: Assunto: Fiscalização conjunta de serviços de enfermagem.</td></tr>
<tr><td>Texto</td><td>Introdução, desenvolvimento e conclusão; parágrafos numerados, exceto quando organizados em itens ou títulos; o vocativo não é numerado. Fonte Calibri ou Carlito 12, espaçamento simples, 6 pt entre parágrafos, margens de 3 cm à esquerda e 1,5 cm à direita</td></tr>
<tr><td>Fecho</td><td>Respeitosamente, ou Atenciosamente, seguido de vírgula</td></tr>
<tr><td>Identificação do signatário</td><td>Nome em maiúsculas e cargo abaixo; não se usa o nome quando o signatário é o Presidente da República</td></tr>
<tr><td>Numeração de páginas</td><td>A partir da segunda página</td></tr></table></div>
<p>Ofício <b>circular</b> é o mesmo expediente dirigido a vários destinatários. Correio eletrônico: usa-se o padrão ofício quando o e-mail é o próprio documento ou o ofício vai anexo; linguagem formal, assunto claro, assinatura com nome, cargo, órgão e telefone; a validade como documento depende de certificação digital.</p>

<h4>Pronomes de tratamento</h4>
<div class="tbwrap"><table><tr><th>Autoridade</th><th>Tratamento</th><th>Vocativo</th><th>Endereçamento</th></tr>
<tr><td>Presidente da República, Presidentes do Congresso, Senado, Câmara e STF</td><td>Vossa Excelência</td><td>Excelentíssimo Senhor Presidente da República</td><td>A Sua Excelência o Senhor</td></tr>
<tr><td>Ministros de Estado, Governadores, Prefeitos, Senadores, Deputados, Ministros de tribunais superiores, Juízes, Membros do MP, Oficiais-generais, Embaixadores</td><td>Vossa Excelência</td><td>Senhor + cargo (Senhor Ministro, Senhora Juíza)</td><td>A Sua Excelência o Senhor</td></tr>
<tr><td>Demais autoridades e particulares (inclusive presidente de Coren)</td><td>Vossa Senhoria</td><td>Senhor + cargo (Senhor Presidente)</td><td>Ao Senhor / À Senhora</td></tr>
<tr><td>Reitores</td><td>Vossa Magnificência (admitido também Vossa Excelência)</td><td>Magnífico Reitor</td><td>A Sua Magnificência o Senhor</td></tr>
<tr><td>Autoridades eclesiásticas</td><td>Vossa Santidade, Vossa Eminência, Vossa Excelência Reverendíssima</td><td>Conforme a dignidade</td><td>Idem</td></tr></table></div>
<p>Regras de concordância: o verbo e os pronomes concordam na <b>terceira pessoa</b> (Vossa Excelência <b>decidiu</b> ... <b>seu</b> pedido); o adjetivo concorda com o <b>sexo</b> da pessoa (Vossa Excelência está <b>ocupada</b>, se mulher). "Vossa" refere-se a quem se fala; "Sua" a quem se fala a respeito. Abreviaturas (V. Exa., V. Sa.) são admitidas, mas não no vocativo. Fica abolido o uso de <b>Digníssimo (DD)</b> e <b>Ilustríssimo (Ilmo.)</b>; <b>Doutor</b> é título acadêmico, não tratamento, e não deve ser usado indiscriminadamente.</p>

<h4>Fechos</h4>
<p><b>Respeitosamente,</b> para autoridades de hierarquia superior à do remetente, inclusive o Presidente da República. <b>Atenciosamente,</b> para autoridades de mesma hierarquia, de hierarquia inferior e para particulares. Excluem-se dessas regras as comunicações a autoridades estrangeiras e as de caráter diplomático. O presidente do Coren, ao escrever ao Ministro da Saúde, usa "Respeitosamente"; ao escrever a um hospital, "Atenciosamente".</p>

<h4>Outros expedientes</h4>
<ul><li><b>Exposição de motivos</b>: dirigida ao Presidente da República por Ministro para propor medida, submeter projeto de ato normativo ou informar; tem anexo com síntese do problema, soluções, alternativas, custos e impactos.</li>
<li><b>Mensagem</b>: comunicação entre Chefes de Poder (ex.: envio de projeto de lei ao Congresso).</li>
<li><b>Portaria, resolução, instrução normativa</b>: atos normativos internos, estruturados pela LC 95 (tema 8.3).</li>
<li><b>Ata, memorando interno (hoje ofício), despacho, certidão, declaração, relatório</b>: documentos de expediente, com linguagem oficial.</li></ul>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Só existem <b>dois</b> fechos: Respeitosamente (superior) e Atenciosamente (igual, inferior ou particular). "Cordialmente", "Sem mais para o momento" e "Digníssimo" estão <b>errados</b>. Ministro de Estado e Juiz recebem <b>Vossa Excelência</b>; presidente de autarquia (como o Coren) recebe <b>Vossa Senhoria</b>.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>O vocativo para o Presidente da República é "Excelentíssimo Senhor Presidente da República"; para as demais autoridades com Vossa Excelência usa-se apenas "Senhor + cargo" (Senhor Ministro), sem "Excelentíssimo". O endereçamento é "A Sua Excelência o Senhor", nunca "A Vossa Excelência".</div>
`
    },
    {
      id: "e8-09",
      tit: "Fundamentação legal, doutrinária e jurisprudencial",
      sub: "Hierarquia das fontes, uso de precedentes vinculantes, citação correta e os deveres de motivação do CPC e da LINDB",
      tags: "fundamentacao legal doutrinaria jurisprudencial hierarquia fontes precedentes vinculantes art 927 cpc art 489 motivacao lindb art 20 art 30 sumula vinculante tema repercussao geral repetitivo citacao abnt distinguishing overruling",
      leis: ["cpc", "lindb", "cf88", "rc564", "rc706"],
      body: `
<h4>Em 1 minuto</h4>
<p>Fundamentar é mostrar <b>por que</b> a conclusão decorre das fontes: primeiro a <b>lei</b> (Constituição, leis, decretos, resoluções do Cofen), depois a <b>jurisprudência</b> (prioridade para precedentes <b>vinculantes</b> do art. 927 do CPC: controle concentrado, súmulas vinculantes, repercussão geral, repetitivos, IRDR, súmulas do STF e STJ) e, por fim, a <b>doutrina</b> (autoridade persuasiva, não vinculante). O art. 489, § 1º, do CPC e os arts. 20 a 30 da LINDB fixam o padrão mínimo de motivação, que vale para decisões administrativas por analogia e pela Lei 9.784, art. 50. Citar errado ou citar sem aplicar é o erro que a prova discursiva mais pune.</p>

<h4>Hierarquia das fontes no Sistema Cofen</h4>
<ol><li><b>Constituição</b> (arts. 5º, XIII; 21, XXIV; 22, XVI; 37; 70; 109; 149; 150; 196 a 200).</li>
<li><b>Leis</b>: Lei 5.905/1973 (criação), Lei 7.498/1986 (exercício), Lei 12.514/2011 (anuidades), Lei 9.784/1999, Lei 14.133/2021, Lei 8.429/1992, Lei 12.527/2011, Lei 13.709/2018, Lei 8.443/1992, Lei 9.873/1999, Lei 6.830/1980, CPC, CLT.</li>
<li><b>Decretos</b>: Decreto 94.406/1987 (regulamenta a Lei 7.498); Decreto-Lei 968/1969.</li>
<li><b>Atos normativos do Cofen</b>: resoluções (Código de Ética, Res. 564/2017; Código de Processo Ético), decisões, regimentos. Valem dentro da lei (controle de legalidade).</li>
<li><b>Jurisprudência vinculante</b> (CPC, art. 927) e <b>persuasiva</b>.</li>
<li><b>Doutrina</b>, princípios gerais, analogia e costumes (LINDB, art. 4º).</li></ol>

<h4>Precedentes: o que vincula</h4>
<div class="lei"><span class="ref">CPC, art. 927</span>Os juízes e os tribunais observarão: I - as decisões do Supremo Tribunal Federal em controle concentrado de constitucionalidade; II - os enunciados de súmula vinculante; III - os acórdãos em incidente de assunção de competência ou de resolução de demandas repetitivas e em julgamento de recursos extraordinário e especial repetitivos; IV - os enunciados das súmulas do Supremo Tribunal Federal em matéria constitucional e do Superior Tribunal de Justiça em matéria infraconstitucional; V - a orientação do plenário ou do órgão especial aos quais estiverem vinculados.</div>
<div class="tbwrap"><table><tr><th>Fonte</th><th>Grau de vinculação</th><th>Como citar</th><th>Exemplo</th></tr>
<tr><td>ADI, ADC, ADPF</td><td>Vinculante erga omnes (CF, art. 102, § 2º)</td><td>Classe, número, relator, data</td><td>ADI 1.717, Rel. Min. Sydney Sanches, j. 7/11/2002</td></tr>
<tr><td>Súmula vinculante</td><td>Vincula Judiciário e Administração (CF, art. 103-A)</td><td>SV + número</td><td>SV 5 (defesa técnica no PAD)</td></tr>
<tr><td>Repercussão geral</td><td>Vinculante (art. 927, III); tese numerada</td><td>RE número, Tema número</td><td>RE 938.837, Tema 877</td></tr>
<tr><td>Repetitivo STJ</td><td>Vinculante (art. 927, III)</td><td>REsp número, Tema número</td><td>REsp 1.404.796, Tema 696</td></tr>
<tr><td>Súmula STF/STJ</td><td>Observância obrigatória (art. 927, IV)</td><td>Súmula número/Tribunal</td><td>Súmula 66/STJ</td></tr>
<tr><td>Acórdão isolado</td><td>Persuasivo</td><td>Tribunal, classe, número, órgão, relator, data</td><td>STJ, AgInt no REsp ..., 2ª Turma</td></tr>
<tr><td>Doutrina</td><td>Persuasiva</td><td>Autor, obra, edição, ano, página</td><td>Celso Antônio Bandeira de Mello, Curso de Direito Administrativo</td></tr></table></div>
<p>O art. 489, § 1º, do CPC considera <b>não fundamentada</b> a decisão que: se limita a indicar ato normativo sem explicar sua relação com o caso (I); emprega conceitos indeterminados sem explicar a incidência (II); invoca motivos que serviriam a qualquer decisão (III); não enfrenta todos os argumentos capazes de infirmar a conclusão (IV); invoca precedente ou súmula sem identificar seus fundamentos determinantes e a adequação ao caso (V); deixa de seguir precedente invocado pela parte sem demonstrar <b>distinção</b> (distinguishing) ou <b>superação</b> (overruling) (VI). Esses incisos são o roteiro para avaliar uma fundamentação jurídica também no parecer administrativo.</p>

<h4>LINDB: deveres do decisor público</h4>
<ul><li><b>Art. 20</b>: não se decide com base em valores jurídicos abstratos sem considerar as <b>consequências práticas</b>; a motivação deve demonstrar necessidade e adequação da medida, inclusive em face das alternativas.</li>
<li><b>Art. 21</b>: decisão que invalida ato deve indicar expressamente suas consequências e, se for o caso, condições para regularização.</li>
<li><b>Art. 22</b>: na interpretação de normas de gestão pública, consideram-se os obstáculos e dificuldades reais do gestor.</li>
<li><b>Art. 23</b>: nova interpretação que imponha dever novo exige <b>regime de transição</b>.</li>
<li><b>Art. 24</b>: a revisão de ato considera as orientações gerais da época; vedada a retroação de nova interpretação.</li>
<li><b>Art. 28</b>: responsabilidade pessoal só por dolo ou erro grosseiro.</li>
<li><b>Art. 30</b>: autoridades devem aumentar a segurança jurídica por regulamentos, súmulas administrativas e <b>respostas a consultas</b>, com caráter vinculante para o órgão.</li></ul>

<h4>Técnica de citação e redação da fundamentação</h4>
<ol><li>Transcreva o dispositivo <b>literalmente</b> só quando a redação importa; caso contrário, parafraseie e indique "art. X, § Y, da Lei nº Z, de ano".</li>
<li>Cite a jurisprudência pelo <b>número do tema ou da súmula</b>; se não tiver certeza, descreva a tese e indique o tribunal, sem inventar número.</li>
<li>Explique o <b>nexo</b> entre a norma e o fato (subsunção); não encadeie citações sem análise.</li>
<li>Enfrente o <b>argumento contrário</b> mais forte e demonstre a distinção.</li>
<li>Use a doutrina para <b>conceitos</b> (poder de polícia, autarquia, ato vinculado), não como fundamento único.</li>
<li>Padronize referências (ABNT NBR 6023 ou padrão do órgão) e mantenha a <b>mesma</b> forma ao longo da peça.</li>
<li>Conclua respondendo <b>exatamente</b> à questão posta, com a norma aplicada.</li></ol>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Súmula <b>não vinculante</b> do STJ é de observância obrigatória pelos juízes (art. 927, IV), mas <b>não</b> vincula a Administração; só a <b>súmula vinculante</b> (CF, art. 103-A) obriga o Coren diretamente. Dizer que doutrina majoritária <b>vincula</b> o julgador: ERRADO.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>CPC, art. 489, § 1º, V e VI: invocar precedente sem demonstrar a adequação ao caso é falta de fundamentação; afastar precedente invocado pela parte sem distinção ou superação também. Item que diga que basta "citar o número do tema" para fundamentar está errado.</div>
`
    }
  ],
  mapas: [
    ["me8-01", "#37474F", "Parecer jurídico", "Estrutura, espécies e responsabilidade", [
      ["Estrutura", "Ementa: palavras-chave em caixa alta + tese|Relatório: fatos e consulta, sem opinar|Fundamentação: preliminares, mérito, caso concreto|Conclusão: resposta a cada quesito|Fecho: é o parecer, à consideração superior"],
      ["Espécies (MS 24.631 / 24.584)", "Facultativo: autoridade decide livremente|Obrigatório: ouve, pode divergir motivando|Vinculante: não pode decidir diversamente; parecerista corresponsável"],
      ["Prazos (Lei 9.784, art. 42)", "Parecer obrigatório: <b>15 dias</b>|Vinculante ausente: processo não segue|Não vinculante ausente: pode seguir, com responsabilidade do omisso"],
      ["Lei 14.133, art. 53", "Controle prévio de legalidade ao fim da fase preparatória|Linguagem simples, clara e objetiva|§ 4º: alcança aditivos, convênios, adesões|§ 5º: dispensa por baixo valor ou minuta padrão"],
      ["Responsabilidade", "LINDB, art. 28: dolo ou erro grosseiro|CF, art. 133 e Lei 8.906, art. 2º, § 3º: inviolabilidade|Decidir contra parecer exige motivação (Lei 9.784, art. 50, VII)"]
    ]],
    ["me8-02", "#1565C0", "Contratos e aditivos (Lei 14.133)", "Do art. 92 ao apostilamento", [
      ["Cláusulas necessárias (art. 92)", "Objeto, vinculação ao edital, legislação aplicável|Preço, reajuste, medição, prazos, crédito orçamentário|Matriz de risco, garantias, penalidades, extinção|Modelo de gestão; reserva de cargos PcD e aprendiz|§ 1º: foro da sede da Administração"],
      ["Forma e publicidade", "Instrumento obrigatório, salvo art. 95|Verbal nulo, salvo até R$ 10 mil (art. 95, § 2º)|PNCP: 20 dias úteis (licitação) / 10 (direta), art. 94"],
      ["Alteração (arts. 124-126)", "Unilateral: projeto ou quantidade|Acordo: garantia, regime, pagamento, reequilíbrio|Limites: <b>25%</b> e <b>50%</b> (reforma)|Vedado transfigurar o objeto"],
      ["Apostila (art. 136)", "Reajuste ou repactuação previstos|Atualizações e penalizações financeiras|Empenho de dotações|Não exige aditivo"],
      ["Convênios", "Art. 184: Lei 14.133 no que couber|Decreto 6.170/2007: repasses federais|Lei 13.019/2014: colaboração e fomento|Acordo de cooperação técnica: sem repasse"]
    ]],
    ["me8-03", "#6A1B9A", "Técnica legislativa (LC 95/1998)", "Como escrever uma resolução do Cofen", [
      ["Partes", "Preliminar: epígrafe, ementa, preâmbulo, objeto|Normativa: conteúdo substantivo|Final: transitórias, vigência, revogação"],
      ["Articulação (art. 10)", "Art.: ordinal até 9º, cardinal do 10 em diante|§: ordinal até 9º; parágrafo único por extenso|Incisos: romanos; alíneas: letras minúsculas; itens: arábicos|Capítulo, Título, Livro, Parte"],
      ["Redação (art. 11)", "Clareza: frases curtas, ordem direta|Precisão: mesma palavra para a mesma ideia; números por extenso|Ordem lógica: um assunto por artigo; regra no caput, exceção no parágrafo"],
      ["Vigência e revogação", "Art. 8º: vigência expressa; data da publicação só se pequena repercussão|Art. 9º: revogação expressa e enumerada|Art. 18: defeito formal não autoriza descumprir"],
      ["Alteração (art. 12)", "Vedada renumeração|Acréscimo: Art. 15-A|Alterado: (NR)|Revogado: mantém número com (Revogado)"]
    ]],
    ["me8-04", "#AD1457", "Peças de defesa e redação oficial", "MS, TCU e padrão ofício", [
      ["MS: Lei 12.016", "Autoridade: informações em <b>10 dias</b> (art. 7º, I)|Pessoa jurídica: ciência e ingresso facultativo (art. 7º, II)|Liminar: art. 7º, III; remessa em 48h (art. 9º)|Decadência 120 dias; sem honorários; autoridade recorre"],
      ["TCU: Lei 8.443", "Diligência, audiência (sem débito), citação (débito)|Art. 16: regular, com ressalva, irregular|Multas arts. 57 e 58; inabilitação art. 60|Reconsideração 15 dias; embargos 10; revisão 5 anos"],
      ["Padrão ofício", "Cabeçalho, identificação, data, endereçamento, assunto, texto, fecho, assinatura|Calibri ou Carlito 12|Parágrafos numerados, salvo único"],
      ["Tratamento e fechos", "Vossa Excelência: altas autoridades, juízes, MP|Vossa Senhoria: demais (presidente de Coren)|Respeitosamente (superior) / Atenciosamente (demais)|Abolidos DD e Ilmo.; Doutor não é tratamento"],
      ["Fundamentação", "CPC, art. 927: precedentes vinculantes|CPC, art. 489, § 1º: o que não é fundamentar|LINDB, arts. 20-30: consequências, transição, consultas vinculantes"]
    ]]
  ],
  cartoes: [
    ["e8-01", "Quais são as partes essenciais de um parecer jurídico?", "Ementa, relatório (fatos e consulta), fundamentação (preliminares, mérito e análise do caso) e conclusão (resposta aos quesitos), com fecho 'é o parecer'."],
    ["e8-01", "Diferencie parecer facultativo, obrigatório e vinculante quanto à responsabilidade (MS 24.631 e 24.584/STF).", "Facultativo e obrigatório: autoridade decide, parecerista só responde por dolo ou culpa grave. Vinculante: autoridade não pode divergir; parecerista responde solidariamente."],
    ["e8-01", "Prazo do parecer obrigatório na Lei 9.784 e efeito da omissão?", "15 dias (art. 42). Vinculante ausente: processo não segue. Não vinculante ausente: processo pode seguir, com responsabilidade de quem se omitiu."],
    ["e8-01", "O que exige o art. 53 da Lei 14.133/2021 do parecer jurídico?", "Controle prévio de legalidade ao fim da fase preparatória, com linguagem simples, clara e objetiva e exposição dos pressupostos de fato e de direito; alcança aditivos e convênios (§ 4º)."],
    ["e8-01", "Qual o padrão de responsabilidade do parecerista na LINDB?", "Art. 28: o agente público responde pessoalmente por decisões ou opiniões técnicas apenas em caso de dolo ou erro grosseiro."],
    ["e8-01", "Qual a diferença entre nota técnica e parecer jurídico?", "Parecer responde consulta em caso concreto para orientar decisão; nota técnica traz orientação geral, análise de impacto ou posicionamento institucional, de forma mais enxuta."],
    ["e8-02", "Cite cinco cláusulas necessárias do art. 92 da Lei 14.133/2021.", "Objeto; vinculação ao edital e à proposta; legislação aplicável; preço e reajuste; crédito orçamentário; garantias; penalidades; modelo de gestão; casos de extinção (19 incisos)."],
    ["e8-02", "Qual o foro obrigatório nos contratos administrativos do Coren?", "O foro da sede da Administração (Lei 14.133, art. 92, § 1º), ressalvadas licitações internacionais com financiamento externo e unidades no exterior."],
    ["e8-02", "Quais os limites de acréscimo e supressão unilateral nos contratos?", "Até 25% do valor inicial atualizado; até 50% para acréscimos em reforma de edifício ou equipamento (Lei 14.133, art. 125)."],
    ["e8-02", "Quando se usa apostila em vez de termo aditivo?", "Reajuste ou repactuação pelo critério previsto, atualizações, compensações ou penalizações financeiras e empenho de dotações (Lei 14.133, art. 136)."],
    ["e8-02", "Prazos de divulgação do contrato no PNCP e sua natureza?", "20 dias úteis da assinatura na licitação e 10 dias úteis na contratação direta; condição de eficácia (Lei 14.133, art. 94)."],
    ["e8-02", "Como a Lei 14.133 trata os convênios?", "Art. 184: aplica-se no que couber e na ausência de norma específica aos convênios, acordos e ajustes; repasses federais seguem o Decreto 6.170/2007."],
    ["e8-03", "Como se numeram artigos e parágrafos pela LC 95/1998?", "Ordinais até o nono (Art. 9º, § 9º) e cardinais a partir do décimo (Art. 10, § 10); parágrafo único grafado por extenso (art. 10)."],
    ["e8-03", "Como se indicam incisos, alíneas e itens?", "Incisos: algarismos romanos com travessão; alíneas: letras minúsculas com parêntese; itens: algarismos arábicos (LC 95, art. 10, III)."],
    ["e8-03", "Quando se admite a cláusula 'esta lei entra em vigor na data de sua publicação'?", "Apenas para leis de pequena repercussão (LC 95, art. 8º); as demais devem ter vacância com prazo razoável de divulgação."],
    ["e8-03", "Como deve ser a cláusula de revogação segundo a LC 95?", "Expressa, enumerando as leis ou disposições revogadas (art. 9º). 'Revogam-se as disposições em contrário' não atende à norma."],
    ["e8-03", "Quais as marcas de alteração legislativa previstas na LC 95, art. 12?", "Vedada a renumeração; dispositivo acrescido recebe número do anterior com letra (Art. 15-A); alterado leva '(NR)'; revogado mantém o número com '(Revogado)'."],
    ["e8-04", "Quais os requisitos da petição inicial no CPC, art. 319?", "Juízo; qualificação das partes; fatos e fundamentos jurídicos; pedido com especificações; valor da causa; provas; opção por audiência de conciliação."],
    ["e8-04", "Prazos recursais gerais do CPC e sua aplicação ao Coren?", "15 dias para os recursos (art. 1.003, § 5º) e 5 dias para embargos de declaração (art. 1.023); em dobro para a autarquia (art. 183): 30 e 10 dias."],
    ["e8-04", "O Coren precisa recolher preparo ao recorrer?", "Não. CPC, art. 1.007, § 1º: dispensados União, Estados, DF, Municípios, respectivas autarquias e Ministério Público."],
    ["e8-05", "Qual o prazo para alegações finais e para a decisão na Lei 9.784?", "Alegações finais em 10 dias após a instrução (art. 44); decisão em 30 dias, prorrogáveis por igual período motivadamente (art. 49)."],
    ["e8-05", "Qual a base legal para o Coren consultar o Cofen sobre dúvidas?", "Lei 5.905/1973, art. 8º, V: compete ao Cofen dirimir as dúvidas suscitadas pelos Conselhos Regionais."],
    ["e8-06", "Qual o prazo e quem presta as informações no mandado de segurança?", "A autoridade coatora, em 10 dias da notificação (Lei 12.016, art. 7º, I); a pessoa jurídica recebe ciência para, querendo, ingressar (art. 7º, II)."],
    ["e8-06", "Em quanto tempo a autoridade notificada de liminar deve comunicar o órgão jurídico?", "48 horas, remetendo cópia autenticada do mandado notificatório e elementos para a defesa (Lei 12.016, art. 9º)."],
    ["e8-06", "Qual o prazo decadencial do mandado de segurança e há honorários?", "120 dias da ciência do ato (art. 23); não há condenação em honorários advocatícios (art. 25), salvo litigância de má-fé."],
    ["e8-07", "Qual a diferença entre audiência e citação no processo do TCU?", "Audiência: justificar ato irregular sem débito (razões de justificativa, art. 12, III). Citação: defesa ou recolhimento de débito (alegações de defesa, art. 12, II)."],
    ["e8-07", "Quais os três resultados do julgamento de contas pelo TCU?", "Regulares, regulares com ressalva e irregulares (Lei 8.443, art. 16)."],
    ["e8-07", "Prazos dos recursos no TCU (Lei 8.443, arts. 32 a 35)?", "Reconsideração: 15 dias, efeito suspensivo; embargos de declaração: 10 dias; revisão: 5 anos, sem efeito suspensivo."],
    ["e8-08", "Quais os dois fechos admitidos pelo Manual de Redação da Presidência?", "Respeitosamente (autoridade superior, inclusive o Presidente da República) e Atenciosamente (mesma hierarquia, inferior ou particulares)."],
    ["e8-08", "Que tratamento recebem Ministro de Estado, Juiz Federal e presidente de Coren?", "Ministro e Juiz: Vossa Excelência; presidente de Coren e demais autoridades: Vossa Senhoria. Doutor não é forma de tratamento."],
    ["e8-08", "Quais as partes do padrão ofício na 3ª edição do Manual?", "Cabeçalho, identificação do expediente, local e data, endereçamento, assunto, texto, fecho e identificação do signatário; numeração de páginas a partir da segunda."],
    ["e8-09", "Quais precedentes vinculam juízes e tribunais pelo art. 927 do CPC?", "Controle concentrado do STF; súmulas vinculantes; IAC, IRDR e repetitivos; súmulas do STF (constitucional) e STJ (infraconstitucional); orientação do plenário ou órgão especial."],
    ["e8-09", "Quando a decisão não se considera fundamentada ao usar precedente (CPC, art. 489, § 1º, V e VI)?", "Quando invoca precedente sem identificar fundamentos determinantes e adequação ao caso, ou afasta precedente da parte sem demonstrar distinção ou superação."],
    ["e8-09", "O que exige o art. 20 da LINDB na fundamentação de decisões públicas?", "Não decidir com base em valores abstratos sem considerar as consequências práticas; demonstrar necessidade e adequação da medida, inclusive frente às alternativas."]
  ],
  questoes: [
    { t: "e8-01", q: "No parecer jurídico, o relatório deve conter a narrativa neutra dos fatos e da consulta formulada, reservando-se a análise valorativa para a fundamentação.", g: true, e: "Estrutura clássica do parecer: ementa, relatório (descritivo), fundamentação (analítica) e conclusão. Opinar no relatório é erro de técnica." },
    { t: "e8-01", q: "Segundo o STF, o advogado público que emite parecer facultativo responde solidariamente com a autoridade pelo ato administrativo praticado com base em sua opinião.", g: false, e: "MS 24.631: no parecer facultativo e no obrigatório não vinculante, a responsabilidade do parecerista exige dolo ou culpa grave; a solidariedade só ocorre no parecer vinculante (MS 24.584)." },
    { t: "e8-01", q: "Pela Lei 9.784/1999, quando deva ser obrigatoriamente ouvido órgão consultivo, o parecer deverá ser emitido no prazo máximo de quinze dias, salvo norma especial ou comprovada necessidade de maior prazo.", g: true, e: "Lei 9.784, art. 42, caput." },
    { t: "e8-01", q: "Se o parecer obrigatório e vinculante não for emitido no prazo legal, o processo administrativo poderá ter prosseguimento e ser decidido com sua dispensa.", g: false, e: "Lei 9.784, art. 42, § 1º: vinculante ausente, o processo não tem seguimento. A dispensa do § 2º aplica-se ao parecer obrigatório e não vinculante." },
    { t: "e8-01", q: "A Lei 14.133/2021 exige que o parecer jurídico sobre a contratação seja redigido em linguagem simples e compreensível, de forma clara e objetiva, com exposição dos pressupostos de fato e de direito considerados.", g: true, e: "Lei 14.133, art. 53, § 1º, II." },
    { t: "e8-01", q: "O controle prévio de legalidade pelo órgão de assessoramento jurídico, previsto na Lei 14.133/2021, restringe-se aos processos licitatórios, não alcançando termos aditivos e convênios.", g: false, e: "Art. 53, § 4º: o controle prévio alcança contratações diretas, acordos, termos de cooperação, convênios, adesões a atas e seus termos aditivos." },
    { t: "e8-01", q: "Pela LINDB, o advogado do Coren que emite opinião técnica responde pessoalmente apenas em caso de dolo ou erro grosseiro.", g: true, e: "LINDB (Decreto-Lei 4.657/1942), art. 28, incluído pela Lei 13.655/2018." },
    { t: "e8-02", q: "Entre as cláusulas necessárias em todo contrato administrativo, a Lei 14.133/2021 inclui o modelo de gestão do contrato e a obrigação do contratado de cumprir a reserva de cargos para pessoa com deficiência, reabilitado da Previdência Social e aprendiz.", g: true, e: "Lei 14.133, art. 92, XVII e XVIII." },
    { t: "e8-02", q: "Os contratos celebrados pelo Coren devem conter cláusula que declare competente o foro do domicílio do contratado para dirimir questões contratuais.", g: false, e: "Art. 92, § 1º: foro da sede da Administração, com exceções restritas a licitações internacionais, compras no exterior e unidades sediadas no exterior." },
    { t: "e8-02", q: "Nas alterações unilaterais, o contratado é obrigado a aceitar acréscimos ou supressões de até vinte e cinco por cento do valor inicial atualizado do contrato, limite elevado a cinquenta por cento para acréscimos no caso de reforma de edifício ou de equipamento.", g: true, e: "Lei 14.133, art. 125." },
    { t: "e8-02", q: "A variação do valor contratual decorrente de reajuste previsto no próprio contrato exige a celebração de termo aditivo.", g: false, e: "Lei 14.133, art. 136, I: pode ser registrada por simples apostila, dispensado o aditivo." },
    { t: "e8-02", q: "A divulgação do contrato no Portal Nacional de Contratações Públicas é condição de validade do ajuste e deve ocorrer em até trinta dias corridos da assinatura.", g: false, e: "Art. 94: condição indispensável para a eficácia (não validade), em 20 dias úteis (licitação) ou 10 dias úteis (contratação direta)." },
    { t: "e8-02", q: "As cláusulas econômico-financeiras e monetárias dos contratos administrativos não podem ser alteradas sem prévia concordância do contratado.", g: true, e: "Lei 14.133, art. 104, § 1º." },
    { t: "e8-02", q: "A Lei 14.133/2021 aplica-se integralmente aos convênios celebrados pelo Coren, prevalecendo sobre eventual norma específica que os regule.", g: false, e: "Lei 14.133, art. 184: aplica-se aos convênios, acordos e ajustes apenas no que couber e na ausência de norma específica, na forma de regulamento do Executivo federal." },
    { t: "e8-03", q: "De acordo com a LC 95/1998, a numeração dos artigos é ordinal até o nono e cardinal a partir do décimo.", g: true, e: "LC 95, art. 10, I." },
    { t: "e8-03", q: "Na técnica legislativa da LC 95/1998, os incisos são representados por letras minúsculas e as alíneas por algarismos romanos.", g: false, e: "Inversão: incisos em algarismos romanos; alíneas em letras minúsculas; itens em algarismos arábicos (art. 10, III)." },
    { t: "e8-03", q: "A cláusula de vigência 'esta lei entra em vigor na data de sua publicação' é reservada, pela LC 95/1998, às leis de pequena repercussão.", g: true, e: "LC 95, art. 8º, caput." },
    { t: "e8-03", q: "Segundo a LC 95/1998, a cláusula de revogação pode ser genérica, bastando a expressão 'revogam-se as disposições em contrário'.", g: false, e: "Art. 9º: a cláusula de revogação deverá enumerar expressamente as leis ou disposições legais revogadas." },
    { t: "e8-03", q: "Ao alterar uma resolução, é permitida a renumeração dos artigos subsequentes ao dispositivo acrescido, para manter a sequência numérica.", g: false, e: "LC 95, art. 12, III, b: é vedada a renumeração de artigos e unidades superiores; o acréscimo usa número do anterior seguido de letra maiúscula (Art. 15-A)." },
    { t: "e8-03", q: "A LC 95/1998 determina que o primeiro artigo do texto indique o objeto da lei e o respectivo âmbito de aplicação.", g: true, e: "LC 95, art. 7º, I." },
    { t: "e8-04", q: "Interposto embargos de declaração contra sentença desfavorável ao Coren, o prazo para a apelação fica interrompido.", g: true, e: "CPC, art. 1.026: os embargos de declaração interrompem o prazo para a interposição de recurso. Prazo dos embargos: 5 dias (art. 1.023)." },
    { t: "e8-04", q: "O Coren, ao apelar de sentença proferida em ação anulatória de pena ética, deve comprovar o recolhimento do preparo no ato de interposição, sob pena de deserção.", g: false, e: "CPC, art. 1.007, § 1º: dispensados de preparo a União, os Estados, o DF, os Municípios e respectivas autarquias e o MP." },
    { t: "e8-04", q: "O prazo para o Coren contestar ação ordinária na Justiça Federal é de trinta dias, em razão da contagem em dobro prevista no CPC.", g: true, e: "CPC, art. 335 (15 dias) combinado com o art. 183 (prazo em dobro para autarquias, contado da intimação pessoal)." },
    { t: "e8-04", q: "O rol de hipóteses de agravo de instrumento do art. 1.015 do CPC é taxativo em sentido estrito, não admitindo interpretação extensiva.", g: false, e: "STJ, Tema 988: taxatividade mitigada; cabe agravo quando verificada urgência decorrente da inutilidade do julgamento da questão na apelação." },
    { t: "e8-05", q: "Encerrada a instrução do processo administrativo, o interessado tem o direito de manifestar-se no prazo máximo de dez dias, salvo se outro prazo for legalmente fixado.", g: true, e: "Lei 9.784, art. 44." },
    { t: "e8-05", q: "Compete aos Conselhos Regionais de Enfermagem dirimir as dúvidas suscitadas pelo Conselho Federal acerca da aplicação da legislação profissional.", g: false, e: "Inversão: compete ao Cofen dirimir as dúvidas suscitadas pelos Conselhos Regionais (Lei 5.905, art. 8º, V)." },
    { t: "e8-05", q: "A decisão do Plenário do Coren que diverge de parecer da Procuradoria Jurídica deve ser motivada, com indicação dos fatos e fundamentos jurídicos.", g: true, e: "Lei 9.784, art. 50, VII: motivação obrigatória quando o ato discrepa de pareceres, laudos, propostas e relatórios oficiais." },
    { t: "e8-05", q: "A manifestação da Procuradoria Jurídica em processo administrativo tem natureza decisória, vinculando a autoridade competente.", g: false, e: "A manifestação é opinativa; a decisão cabe à autoridade (Lei 9.784, art. 1º, § 2º, III). Só o parecer vinculante por lei obriga a autoridade." },
    { t: "e8-06", q: "No mandado de segurança impetrado contra ato do presidente do Coren, o juiz ordenará a notificação da autoridade coatora para prestar informações no prazo de dez dias e dará ciência ao órgão de representação judicial da autarquia para que, querendo, ingresse no feito.", g: true, e: "Lei 12.016/2009, art. 7º, I e II." },
    { t: "e8-06", q: "O prazo para a autoridade coatora prestar informações no mandado de segurança é contado em dobro quando a autoridade integra autarquia federal.", g: false, e: "O prazo de 10 dias do art. 7º, I, é prazo próprio fixado em lei; não se aplica a dobra do CPC, art. 183 (§ 2º)." },
    { t: "e8-06", q: "Notificada da concessão de liminar em mandado de segurança, a autoridade administrativa remeterá, em 48 horas, cópia autenticada do mandado notificatório ao órgão ou ente a que se vincula e a quem detenha a representação judicial da entidade.", g: true, e: "Lei 12.016, art. 9º." },
    { t: "e8-06", q: "A autoridade coatora não tem legitimidade para recorrer da sentença que concede o mandado de segurança, cabendo o recurso exclusivamente à pessoa jurídica interessada.", g: false, e: "Lei 12.016, art. 14, § 2º: estende-se à autoridade coatora o direito de recorrer." },
    { t: "e8-06", q: "O direito de requerer mandado de segurança contra ato do Coren extingue-se decorridos cento e vinte dias, contados da publicação do ato impugnado, ainda que o interessado dele não tenha tido ciência.", g: false, e: "Lei 12.016, art. 23: o prazo decadencial de 120 dias conta-se da ciência, pelo interessado, do ato impugnado." },
    { t: "e8-07", q: "Verificada irregularidade nas contas do Coren sem apuração de débito, o Relator ou o TCU ordenará a audiência do responsável para, no prazo estabelecido no Regimento Interno, apresentar razões de justificativa.", g: true, e: "Lei 8.443, art. 12, III." },
    { t: "e8-07", q: "Do acórdão do TCU que julga irregulares as contas do presidente do Coren cabe recurso de reconsideração no prazo de trinta dias, sem efeito suspensivo.", g: false, e: "Lei 8.443, art. 33: recurso de reconsideração em 15 dias, com efeito suspensivo, uma só vez. O recurso sem efeito suspensivo e prazo de 5 anos é a revisão (art. 35)." },
    { t: "e8-07", q: "Reconhecida pelo TCU a boa-fé do responsável, a liquidação tempestiva do débito atualizado monetariamente saneará o processo, se não houver outra irregularidade nas contas.", g: true, e: "Lei 8.443, art. 12, § 2º." },
    { t: "e8-07", q: "A decisão do TCU que imputa débito ao dirigente do Coren tem eficácia de título executivo, cabendo ao próprio Tribunal promover a execução judicial.", g: false, e: "CF, art. 71, § 3º: eficácia de título executivo; a cobrança judicial, porém, é promovida pela AGU (ou pelo ente lesado), não pelo TCU, que não tem capacidade postulatória." },
    { t: "e8-08", q: "De acordo com o Manual de Redação da Presidência da República, o fecho 'Respeitosamente' destina-se a autoridades de hierarquia superior à do remetente, inclusive o Presidente da República, e o fecho 'Atenciosamente' às autoridades de mesma hierarquia ou de hierarquia inferior e aos particulares.", g: true, e: "MRPR, 3ª edição, item sobre fechos para comunicações." },
    { t: "e8-08", q: "Pelo Manual de Redação da Presidência da República, o presidente de um Conselho Regional de Enfermagem deve ser tratado por Vossa Excelência, com o vocativo 'Excelentíssimo Senhor Presidente'.", g: false, e: "Vossa Excelência é reservado às autoridades listadas no Manual (chefes de Poder, ministros, parlamentares, magistrados, membros do MP, oficiais-generais etc.); dirigentes de autarquias recebem Vossa Senhoria, vocativo 'Senhor Presidente'." },
    { t: "e8-09", q: "Pelo CPC, não se considera fundamentada a decisão que se limita a invocar precedente ou enunciado de súmula sem identificar seus fundamentos determinantes nem demonstrar que o caso sob julgamento se ajusta a eles.", g: true, e: "CPC, art. 489, § 1º, V." }
  ],
  simulado: [
    { t: "e8-01", q: "O parecer jurídico emitido pela Procuradoria do Coren a pedido do Plenário, sem exigência legal de consulta, vincula a decisão do colegiado, que não poderá deliberar em sentido contrário.", g: false, e: "Parecer facultativo é opinativo: a autoridade pode decidir em sentido diverso, motivando (Lei 9.784, art. 50, VII). Só o parecer vinculante por lei obriga (MS 24.584)." },
    { t: "e8-02", q: "O instrumento de contrato é obrigatório nas contratações do Coren, salvo nas hipóteses legais em que pode ser substituído por carta-contrato, nota de empenho, autorização de compra ou ordem de execução de serviço, sendo nulo o contrato verbal, ressalvadas as pequenas compras ou serviços de pronto pagamento até dez mil reais.", g: true, e: "Lei 14.133, art. 95, caput e § 2º." },
    { t: "e8-03", q: "A LC 95/1998 determina que, na redação de atos normativos, os números sejam grafados por extenso, salvo datas, números de leis e casos em que haja prejuízo para a compreensão do texto.", g: true, e: "LC 95, art. 11, II, f (redação da LC 107/2001)." },
    { t: "e8-06", q: "Em mandado de segurança, não cabe condenação ao pagamento de honorários advocatícios, sem prejuízo da aplicação de sanções por litigância de má-fé.", g: true, e: "Lei 12.016, art. 25; Súmulas 512/STF e 105/STJ." },
    { t: "e8-08", q: "Segundo o Manual de Redação da Presidência da República, no padrão ofício o endereçamento ao Ministro de Estado inicia-se pela expressão 'A Vossa Excelência o Senhor', seguida do nome e do cargo.", g: false, e: "O endereçamento usa 'A Sua Excelência o Senhor' (terceira pessoa, de quem se fala); 'Vossa Excelência' é usado no texto, dirigindo-se ao destinatário." }
  ],
  discursiva: [
    {
      tema: "Parecer jurídico: estrutura e aplicação a caso do Coren",
      comando: "A Diretoria do Coren-XX consulta a Procuradoria Jurídica sobre a possibilidade de suspender a inscrição de profissionais com três anuidades em atraso e de negar-lhes certidão de regularidade. Redija texto dissertativo em que: (1) apresente a estrutura formal do parecer jurídico (partes e função de cada uma) e a natureza de seus efeitos; (2) desenvolva a fundamentação aplicável à consulta, com base na Lei 12.514/2011 e na jurisprudência do STF; (3) formule a conclusão com as providências recomendadas; (4) indique o padrão de responsabilidade do parecerista.",
      padrao: [
        "Estrutura do parecer (modelo): EMENTA (palavras-chave em caixa alta e tese: 'ANUIDADES. INADIMPLÊNCIA. SUSPENSÃO DE INSCRIÇÃO. VEDAÇÃO. LEI 12.514/2011, ART. 4º, PARÁGRAFO ÚNICO. TEMA 732/STF. Impossibilidade de suspensão do registro ou de impedimento do exercício por débito de anuidade. Possibilidade de cobrança administrativa e judicial. Certidão com ressalva.'); RELATÓRIO (consulta da Diretoria, número do processo, fatos: três anuidades em atraso, pedido de certidão; narrativa neutra); FUNDAMENTAÇÃO (preliminares: competência da Procuradoria e natureza opinativa; mérito); CONCLUSÃO (resposta objetiva a cada quesito e providências); FECHO ('É o parecer, que submeto à consideração superior', local, data, nome, OAB). Natureza: parecer facultativo ou obrigatório é opinativo; a Diretoria decide, motivando se divergir (Lei 9.784, art. 50, VII e § 1º).",
        "Fundamentação: anuidade é contribuição de interesse de categoria profissional (CF, art. 149), tributo; Lei 12.514/2011, art. 4º, parágrafo único (Lei 14.195/2021): inadimplemento não enseja suspensão do registro nem impedimento do exercício; Tema 732/STF (RE 647.885): suspensão por inadimplência é sanção política inconstitucional; art. 9º: débito não impede cancelamento a pedido; vias legítimas: notificação, protesto de CDA, cadastros de inadimplentes (art. 8º, § 1º), execução fiscal na Justiça Federal (Súmula 66/STJ) observado o piso do art. 8º (5 vezes o art. 6º, I), parcelamento mínimo em 5 vezes (art. 6º, § 2º). Certidão: o Coren pode expedir certidão que registre a existência do débito (certidão positiva), mas não pode negar documento indispensável ao exercício (CF, art. 5º, XXXIV, b).",
        "Conclusão: (i) é juridicamente inviável suspender a inscrição por inadimplência; (ii) recomenda-se notificação extrajudicial, inscrição em dívida ativa, protesto e, atingido o piso legal, execução fiscal; (iii) a certidão de regularidade deve ser expedida com anotação do débito, sem impedir o exercício; (iv) sugerir ao Plenário norma interna de parcelamento e cobrança conforme resolução do Cofen (art. 7º da Lei 12.514).",
        "Responsabilidade do parecerista: LINDB, art. 28 (dolo ou erro grosseiro); MS 24.631 e MS 24.584/STF (parecer facultativo e obrigatório: responsabilidade só por culpa grave; vinculante: solidária); inviolabilidade do advogado (CF, art. 133; Lei 8.906, art. 2º, § 3º).",
        "Qualidade redacional: linguagem clara e objetiva (Lei 14.133, art. 53, § 1º, II, como parâmetro), impessoalidade, citação correta dos dispositivos e dos temas, resposta a todos os quesitos."
      ],
      dicas: "Escreva como se fosse o próprio parecer em miniatura: 1 linha de ementa, 3-4 linhas de relatório, 12-15 linhas de fundamentação divididas por tópicos (natureza tributária; vedação legal; jurisprudência; vias de cobrança), 4-5 linhas de conclusão com providências numeradas e 2 linhas sobre responsabilidade. Não ultrapasse 30 linhas. O examinador verifica a presença das quatro partes e a citação do art. 4º, parágrafo único, da Lei 12.514 e do Tema 732."
    },
    {
      tema: "Nota técnica sobre alteração legislativa com impacto no Sistema Cofen/Corens",
      comando: "O Cofen pretende orientar os Conselhos Regionais sobre os efeitos da Lei 14.195/2021 na cobrança de anuidades. Redija texto dissertativo em que: (1) diferencie nota técnica, parecer jurídico e estudo jurídico; (2) apresente a estrutura recomendada para a nota técnica; (3) desenvolva o conteúdo mínimo da nota, indicando as alterações nos arts. 4º, 7º e 8º da Lei 12.514/2011 e suas consequências práticas para os Corens; (4) aponte os cuidados de técnica redacional e de fundamentação.",
      padrao: [
        "Distinção: parecer responde a consulta em caso concreto e orienta decisão, com ementa, relatório, fundamentação e conclusão; nota técnica é instrumento de orientação geral, análise de impacto ou posicionamento institucional, mais enxuta, sem caso concreto necessariamente; estudo jurídico é exame aprofundado e exploratório de tema controverso, com cenários e riscos, sem conclusão decisória obrigatória. Todos são opinativos.",
        "Estrutura da nota técnica (modelo): 1. Identificação (NOTA TÉCNICA Nº 00/2026/PROJUR/COFEN; assunto; destinatários: Conselhos Regionais; data); 2. Objeto e contexto (publicação da Lei 14.195/2021 e necessidade de uniformização, Lei 5.905, art. 8º, IV e V); 3. Análise (dispositivos alterados e interpretação); 4. Impactos e orientações (procedimentos de cobrança, sistemas, prazos); 5. Conclusão ou recomendações (numeradas); 6. Referências normativas e jurisprudenciais; assinatura do procurador e aprovação da autoridade.",
        "Conteúdo mínimo: art. 4º, parágrafo único: inadimplemento não suspende registro nem impede exercício (adequação às rotinas de suspensão e às certidões; conformidade com o Tema 732/STF); art. 7º: possibilidade de, nos termos de norma do Conselho Federal, deixar de cobrar administrativamente valores irrisórios e judicialmente valores irrecuperáveis ou de custo superior, sem renúncia (necessidade de resolução do Cofen fixando parâmetros); art. 8º: vedação de execução quando o valor total das dívidas (anuidades, multas e outras obrigações) for inferior a 5 vezes o teto do art. 6º, I, atualizado pelo INPC; § 1º: medidas administrativas permitidas (notificação, cadastros, protesto de CDA); § 2º: arquivamento sem baixa e art. 40 da LEF (prescrição intercorrente, REsp 1.340.553). Consequências: revisão das execuções em curso, consolidação de débitos por devedor, controle da prescrição quinquenal (CTN, art. 174), protesto como alternativa, parcelamento mínimo em 5 vezes (art. 6º, § 2º).",
        "Técnica redacional e fundamentação: linguagem clara e impessoal (MRPR); hierarquia das fontes (CF, art. 149; Lei 12.514; resoluções do Cofen); precedentes vinculantes citados pelo número do tema (Tema 540, Tema 732, Tema 877, Súmula 66/STJ) e descrição da tese quando o número for incerto; distinção entre texto revogado e vigente; indicação das consequências práticas (LINDB, art. 20) e regime de transição para procedimentos em curso (LINDB, art. 23); numeração de parágrafos e recomendações; revisão da coerência interna.",
        "Conclusão: a nota técnica consolida a orientação institucional (LINDB, art. 30: respostas a consultas e orientações gerais com caráter vinculante para o órgão) e pode fundamentar resolução do Cofen (Lei 5.905, art. 8º, IV)."
      ],
      dicas: "Dedique 4 linhas à distinção entre as peças, 5 linhas à estrutura (pode listar os itens em uma frase longa), 12 a 14 linhas ao conteúdo dos arts. 4º, 7º e 8º com as consequências para os Corens e 4 linhas aos cuidados de redação e fundamentação. Cite a redação vigente (5 vezes o art. 6º, I; valor total) e não a revogada (4 anuidades)."
    },
    {
      tema: "Informações em mandado de segurança contra ato do presidente do Coren",
      comando: "Um técnico de enfermagem impetrou mandado de segurança contra o presidente do Coren-XX por indeferimento de inscrição fundado em resolução do Cofen que exige documento não previsto na Lei 7.498/1986. Redija texto dissertativo em que: (1) identifique as peças de defesa cabíveis, seus autores e prazos segundo a Lei 12.016/2009; (2) apresente a estrutura das informações da autoridade coatora; (3) analise as preliminares e o mérito que podem ser sustentados pelo Coren, considerando a natureza vinculada da inscrição e os limites do poder normativo do Cofen; (4) indique os recursos e medidas cabíveis contra eventual liminar e sentença concessiva.",
      padrao: [
        "Peças e prazos: informações da autoridade coatora em 10 dias (Lei 12.016, art. 7º, I), prazo próprio não dobrado (CPC, art. 183, § 2º); ciência à pessoa jurídica (Coren) para, querendo, ingressar no feito (art. 7º, II), com defesa plena pela Procuradoria; em caso de liminar, remessa de cópia ao órgão de representação judicial em 48 horas (art. 9º); MP opina em 10 dias (art. 12); sentença em 30 dias. Autoridade coatora: quem praticou o ato ou de quem emanou a ordem (art. 6º, § 3º); administradores de autarquia equiparam-se a autoridade (art. 1º, § 1º).",
        "Estrutura das informações: endereçamento ao juízo federal (CF, art. 109, I); identificação do MS, impetrante e autoridade; síntese da impetração; fatos (histórico do requerimento de inscrição, fundamentos do indeferimento, documentos); preliminares; mérito; manifestação sobre a liminar; conclusão pela denegação; fecho ('São as informações'); assinatura do presidente, com elaboração pela Procuradoria.",
        "Preliminares: decadência de 120 dias (art. 23); ausência de direito líquido e certo se houver controvérsia fática que exija prova (Súmula 625/STF não impede controvérsia de direito); inadequação se cabível recurso administrativo com efeito suspensivo (art. 5º, I); ilegitimidade se o ato é de outra autoridade (teoria da encampação, Súmula 628/STJ). Mérito: a inscrição é ato vinculado (Lei 7.498, art. 2º; Lei 5.905, art. 15, I); o poder normativo do Cofen (Lei 5.905, art. 8º) é secundário e não pode criar requisito não previsto em lei (CF, art. 5º, II e XIII; reserva legal); se a resolução apenas detalha a comprovação de requisito legal (por exemplo, registro do diploma), é legítima; a defesa deve demonstrar que a exigência decorre da lei; caso contrário, o advogado deve recomendar à autoridade a revisão do ato (autotutela, Lei 9.784, art. 53), evitando litígio inútil e sucumbência.",
        "Contra a liminar: agravo de instrumento (art. 7º, § 1º) e pedido de suspensão ao presidente do tribunal por grave lesão à ordem ou saúde públicas (art. 15), independentes entre si (§ 3º). Contra a sentença concessiva: apelação pela pessoa jurídica e pela autoridade (art. 14, § 2º); remessa necessária (art. 14, § 1º); execução provisória possível (§ 3º). Sem honorários (art. 25). Denegada em única instância por tribunal: recurso ordinário (art. 18).",
        "Conclusão: a defesa em MS exige coordenação entre a autoridade (informações) e a Procuradoria (manifestação da pessoa jurídica), com atenção aos prazos próprios e à avaliação honesta da legalidade do ato impugnado."
      ],
      dicas: "Responda na ordem do comando. No item 3, mostre as duas faces: argumentos de defesa e dever de recomendar a revisão se o ato for ilegal (isso rende pontos de maturidade institucional). Cite artigos da Lei 12.016 (1º, § 1º; 6º, § 3º; 7º; 9º; 14; 15; 23; 25) e as Súmulas 510/STF, 625/STF e 628/STJ apenas se souber o conteúdo."
    }
  ]
});

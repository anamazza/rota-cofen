ROTA.add({
  bloco: "E2",
  nome: "Direito Administrativo",
  temas: [
    { id: "e2-01", nome: "Regime jurídico-administrativo e princípios expressos e implícitos", edital: "2.1" },
    { id: "e2-02", nome: "Organização administrativa: centralização, descentralização, Administração direta e indireta", edital: "2.2" },
    { id: "e2-03", nome: "Atos administrativos: requisitos, atributos, classificação e extinção", edital: "2.3" },
    { id: "e2-04", nome: "Processo administrativo federal (Lei 9.784/1999)", edital: "2.4" },
    { id: "e2-05", nome: "Licitações e contratos administrativos (Lei 14.133/2021)", edital: "2.5" },
    { id: "e2-06", nome: "Agentes públicos: espécies, cargo, emprego e função, direitos, deveres e responsabilidades", edital: "2.6" },
    { id: "e2-07", nome: "Responsabilidade civil do Estado", edital: "2.7" }
  ],
  resumos: [
    {
      id: "e2-01",
      tit: "Regime jurídico-administrativo e princípios",
      sub: "Prerrogativas e sujeições; princípios do art. 37 da CF e os implícitos cobrados pela Quadrix",
      tags: "regime juridico administrativo principios legalidade impessoalidade moralidade publicidade eficiencia supremacia indisponibilidade razoabilidade proporcionalidade autotutela seguranca juridica",
      leis: ["cf88", "l9784", "lindb", "l4717"],
      body: `
<h4>Em 1 minuto</h4>
<p>O regime jurídico-administrativo é o conjunto de normas de direito público que dá à Administração <b>prerrogativas</b> que o particular não tem (autoexecutoriedade, presunção de legitimidade, cláusulas exorbitantes) e, ao mesmo tempo, impõe <b>sujeições</b> que o particular não sofre (licitação, concurso, motivação, publicidade). Esse binômio é explicado por dois superprincípios: <b>supremacia do interesse público</b> (fundamenta as prerrogativas) e <b>indisponibilidade do interesse público</b> (fundamenta as sujeições). O Cofen e os Corens, por serem autarquias federais, estão integralmente submetidos a esse regime, ainda que seus empregados sejam celetistas.</p>

<h4>Princípios expressos (CF, art. 37, caput) - LIMPE</h4>
<div class="lei"><span class="ref">CF/88, art. 37, caput</span>A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência.</div>
<ul>
<li><b>Legalidade:</b> a Administração só faz o que a lei autoriza (vinculação positiva), diferentemente do particular, que faz tudo o que a lei não proíbe (CF, art. 5º, II). A Lei 9.784/1999 fala em atuação conforme a lei <b>e o Direito</b> (art. 2º, parágrafo único, I), o que inclui princípios e Constituição - a chamada juridicidade.</li>
<li><b>Impessoalidade:</b> dupla face. (a) Finalidade pública: vedação de favorecimentos e perseguições - daí o concurso público (art. 37, II) e a licitação (art. 37, XXI). (b) Vedação de promoção pessoal: a publicidade oficial não pode conter nomes, símbolos ou imagens de autoridades (art. 37, § 1º). Também fundamenta a Súmula Vinculante 13 (nepotismo), aplicável às autarquias, inclusive aos Conselhos Regionais.</li>
<li><b>Moralidade:</b> honestidade, boa-fé, lealdade e probidade. Violá-la gera improbidade (art. 37, § 4º) e legitima ação popular (art. 5º, LXXIII).</li>
<li><b>Publicidade:</b> transparência e condição de eficácia dos atos externos. Comporta sigilo quando imprescindível à segurança da sociedade e do Estado ou à intimidade (art. 5º, XXXIII e LX). A Lei 12.527/2011 regula o acesso.</li>
<li><b>Eficiência:</b> incluída pela EC 19/1998; resultados com economicidade, rapidez e qualidade. Fundamenta a avaliação de desempenho (art. 41, § 1º, III).</li>
</ul>

<h4>Princípios implícitos mais cobrados</h4>
<div class="lei"><span class="ref">Lei 9.784/1999, art. 2º, caput</span>A Administração Pública obedecerá, dentre outros, aos princípios da legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência.</div>
<ul>
<li><b>Razoabilidade e proporcionalidade:</b> adequação entre meios e fins, vedada a imposição de obrigações, restrições e sanções em medida superior às estritamente necessárias (Lei 9.784, art. 2º, p. ún., VI). Um Coren que cassa a inscrição por falta leve viola a proporcionalidade.</li>
<li><b>Motivação:</b> indicação dos pressupostos de fato e de direito. O art. 50 da Lei 9.784 lista hipóteses obrigatórias (negar direitos, impor sanções, decidir recursos, dispensar licitação, anular, revogar ou convalidar atos etc.).</li>
<li><b>Autotutela:</b> a Administração anula seus atos ilegais e revoga os inconvenientes sem precisar do Judiciário (Súmula 473 do STF; Lei 9.784, art. 53).</li>
<li><b>Segurança jurídica:</b> veda aplicação retroativa de nova interpretação (Lei 9.784, art. 2º, p. ún., XIII) e fundamenta a decadência de cinco anos para anular atos favoráveis (art. 54). A LINDB, arts. 20 a 30, reforça: decisões devem considerar consequências práticas e regimes de transição.</li>
<li><b>Continuidade do serviço público, especialidade, presunção de legitimidade, hierarquia, tutela (controle finalístico sobre a Administração indireta).</b></li>
</ul>

<h4>Tabela: supremacia x indisponibilidade</h4>
<div class="tbwrap"><table><tr><th>Superprincípio</th><th>O que fundamenta</th><th>Exemplo no Sistema Cofen/Corens</th></tr>
<tr><td>Supremacia do interesse público</td><td>Prerrogativas: imperatividade, autoexecutoriedade, cláusulas exorbitantes, poder de polícia</td><td>Coren interdita eticamente profissional que exerce a enfermagem sem inscrição; aplica multa com força executiva</td></tr>
<tr><td>Indisponibilidade do interesse público</td><td>Sujeições: licitação, concurso, motivação, prestação de contas, vedação de renúncia de receita</td><td>Coren não pode perdoar anuidades sem lei; precisa licitar reformas da sede; só contrata empregados por concurso</td></tr></table></div>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>A banca costuma afirmar que a eficiência foi incluída pela EC 45/2004 ou que a motivação e a razoabilidade são princípios expressos no art. 37 da CF. Errado: eficiência veio com a EC 19/1998; motivação, razoabilidade, proporcionalidade e segurança jurídica são expressos apenas na Lei 9.784/1999, não no texto constitucional do art. 37.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Outra inversão comum: dizer que a publicidade é requisito de validade do ato. Para a doutrina majoritária e para a Lei 9.784 (art. 2º, p. ún., V), a publicidade é condição de <b>eficácia</b>, não de validade.</div>

<h4>Interesse público primário x secundário</h4>
<p>O interesse público <b>primário</b> é o da coletividade (fiscalizar a enfermagem com qualidade); o <b>secundário</b> é o interesse patrimonial da pessoa jurídica estatal (arrecadar anuidades, vencer uma ação judicial). Só o primário goza de supremacia. Quando um Coren cobra anuidade indevida para reforçar o caixa, invoca interesse secundário e viola o primário.</p>
`
    },
    {
      id: "e2-02",
      tit: "Organização administrativa",
      sub: "Centralização e descentralização, concentração e desconcentração, Administração direta e indireta",
      tags: "organizacao administrativa descentralizacao desconcentracao autarquia fundacao empresa publica sociedade de economia mista orgao entidade cofen autarquia corporativa",
      leis: ["cf88", "l5905", "l9784", "l13303"],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Centralização</b>: a atividade é prestada pela própria pessoa política (União) por meio de seus órgãos. <b>Descentralização</b>: a atividade é transferida a outra pessoa jurídica, por lei (outorga, para a Administração indireta) ou por contrato/ato (delegação, para concessionários e permissionários). <b>Desconcentração</b>: distribuição interna de competências entre órgãos da mesma pessoa jurídica, criando hierarquia. <b>Concentração</b>: o inverso, extinção de órgãos. O Cofen é fruto de descentralização por outorga legal (Lei 5.905/1973); dentro dele, os departamentos e câmaras técnicas são fruto de desconcentração.</p>

<h4>Órgão x entidade</h4>
<div class="lei"><span class="ref">Lei 9.784/1999, art. 1º, § 2º</span>Para os fins desta Lei, consideram-se: I - órgão - a unidade de atuação integrante da estrutura da Administração direta e da estrutura da Administração indireta; II - entidade - a unidade de atuação dotada de personalidade jurídica; III - autoridade - o servidor ou agente público dotado de poder de decisão.</div>
<p>Órgão não tem personalidade jurídica (teoria do órgão, de Otto Gierke: a vontade do agente é imputada à pessoa jurídica). Pode, porém, ter capacidade processual para defender prerrogativas institucionais (órgãos independentes e autônomos, como Mesa de Câmara e Tribunal de Contas). A classificação de Hely Lopes Meirelles quanto à posição: independentes, autônomos, superiores e subalternos.</p>

<h4>Administração indireta (CF, art. 37, XIX e XX)</h4>
<p>Compõe-se de autarquias, fundações públicas, empresas públicas e sociedades de economia mista (DL 200/1967, art. 4º, II). Autarquia é criada diretamente por <b>lei específica</b>; as demais são <b>autorizadas</b> por lei específica e nascem com o registro dos atos constitutivos; lei complementar define as áreas de atuação das fundações.</p>
<div class="tbwrap"><table><tr><th>Entidade</th><th>Personalidade</th><th>Criação</th><th>Regime de pessoal</th><th>Exemplos</th></tr>
<tr><td>Autarquia</td><td>Direito público</td><td>Lei específica cria</td><td>Estatutário em regra; CLT nos conselhos (Lei 5.905, art. 19)</td><td>INSS, Ibama, Cofen e Corens, agências reguladoras</td></tr>
<tr><td>Fundação pública</td><td>Público ou privado, conforme a lei instituidora</td><td>Lei autoriza; LC define áreas</td><td>Estatutário (direito público) ou CLT (direito privado)</td><td>Funai, Fiocruz, IBGE</td></tr>
<tr><td>Empresa pública</td><td>Direito privado; capital 100% público</td><td>Lei autoriza</td><td>CLT (empregados públicos)</td><td>Correios, Caixa, BNDES</td></tr>
<tr><td>Sociedade de economia mista</td><td>Direito privado; S.A. com maioria do capital votante público</td><td>Lei autoriza</td><td>CLT</td><td>Petrobras, Banco do Brasil</td></tr></table></div>

<h4>Autarquias: traços essenciais</h4>
<ul>
<li>Executam <b>atividades típicas de Estado</b> com gestão descentralizada (DL 200/1967, art. 5º, I).</li>
<li>Gozam de <b>imunidade tributária recíproca</b> quanto a impostos sobre patrimônio, renda e serviços vinculados às finalidades essenciais (CF, art. 150, § 2º).</li>
<li>Bens públicos: impenhoráveis e imprescritíveis; débitos judiciais em regra pagos por <b>precatório</b> (CF, art. 100) - com a exceção dos conselhos profissionais (RE 938.837, Tema 877).</li>
<li>Prazos processuais em dobro e remessa necessária (CPC, arts. 183 e 496).</li>
<li>Foro: Justiça Federal para autarquias federais (CF, art. 109, I), salvo causas trabalhistas, que vão à Justiça do Trabalho (art. 114, I).</li>
<li>Controle: tutela ou supervisão ministerial (finalística, não hierárquica), controle do TCU (art. 71, II) e controle judicial.</li>
</ul>
<div class="lei"><span class="ref">Lei 5.905/1973, art. 1º</span>São criados o Conselho Federal de Enfermagem (COFEN) e os Conselhos Regionais de Enfermagem (COREN), constituindo em seu conjunto uma autarquia, vinculada ao Ministério do Trabalho e Previdência Social.</div>
<p>Os conselhos de fiscalização são <b>autarquias corporativas</b> (ou profissionais): pessoas jurídicas de direito público (ADI 1.717), com autonomia administrativa e financeira, sustentadas por anuidades que são tributos (contribuições de interesse das categorias profissionais, CF, art. 149). Há subordinação hierárquica interna entre Cofen e Corens (Lei 5.905, art. 3º), algo atípico, pois entre entidades distintas a regra é a mera vinculação.</p>

<h4>Empresas estatais</h4>
<p>Regem-se pela Lei 13.303/2016. Têm personalidade de direito privado, mas sofrem derrogações públicas: concurso (art. 37, II), licitação própria, teto remuneratório quando dependentes (art. 37, § 9º), controle do TCU, vedação de privilégios fiscais não extensivos ao setor privado (art. 173, § 2º). Diferenças entre EP e SEM: forma societária (qualquer forma x S.A.), composição do capital (integralmente público x maioria votante pública) e foro das federais (Justiça Federal para EP; Justiça Estadual para SEM, Súmula 556 do STF).</p>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>A banca troca criar por autorizar: só a <b>autarquia</b> é criada por lei; EP, SEM e fundação são <b>autorizadas</b> por lei (CF, art. 37, XIX). Outra troca frequente: chamar o Cofen de órgão do Ministério da Saúde ou do Trabalho. O Cofen é entidade (pessoa jurídica própria), apenas <b>vinculada</b>, sem subordinação ministerial.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Desconcentração não cria pessoa jurídica nova. Se o item fala em criação de departamento de fiscalização dentro do Coren-SP e chama isso de descentralização, está errado: é desconcentração.</div>

<h4>Entidades paraestatais e terceiro setor</h4>
<p>Não integram a Administração: serviços sociais autônomos (Sesi, Senai), organizações sociais (Lei 9.637/1998, contrato de gestão), OSCIPs (Lei 9.790/1999, termo de parceria) e organizações da sociedade civil (Lei 13.019/2014). Colaboram com o Estado, recebem recursos públicos e, por isso, prestam contas ao TCU (CF, art. 70, parágrafo único).</p>
`
    },
    {
      id: "e2-03",
      tit: "Atos administrativos",
      sub: "Conceito, requisitos, atributos, classificação, extinção, anulação, revogação e convalidação",
      tags: "ato administrativo requisitos competencia finalidade forma motivo objeto atributos presuncao legitimidade imperatividade autoexecutoriedade tipicidade revogacao anulacao convalidacao sumula 473 teoria motivos determinantes",
      leis: ["l9784", "cf88", "l4717"],
      body: `
<h4>Em 1 minuto</h4>
<p>Ato administrativo é a declaração unilateral do Estado (ou de quem lhe faça as vezes), no exercício de prerrogativas públicas, sob regime de direito público e sujeita a controle judicial, que produz efeitos jurídicos imediatos. Distingue-se do fato administrativo (evento material, como a demolição) e do ato de direito privado da Administração (locação de imóvel pelo Coren).</p>

<h4>Requisitos ou elementos (Lei 4.717/1965, art. 2º) - COM FI FOR MO OB</h4>
<div class="tbwrap"><table><tr><th>Elemento</th><th>Conteúdo</th><th>Vício típico</th><th>Convalidável?</th></tr>
<tr><td><b>Competência</b></td><td>Poder legal de praticar o ato; irrenunciável, mas delegável e avocável (Lei 9.784, arts. 11 a 15)</td><td>Excesso de poder; usurpação de função; função de fato</td><td>Sim, se não exclusiva (ratificação)</td></tr>
<tr><td><b>Finalidade</b></td><td>Resultado de interesse público previsto na lei (geral e específica)</td><td>Desvio de poder ou de finalidade</td><td>Não</td></tr>
<tr><td><b>Forma</b></td><td>Exteriorização; em regra escrita (Lei 9.784, art. 22)</td><td>Vício de forma</td><td>Sim, se não essencial</td></tr>
<tr><td><b>Motivo</b></td><td>Situação de fato e de direito que autoriza o ato</td><td>Inexistência ou falsidade do motivo</td><td>Não</td></tr>
<tr><td><b>Objeto</b></td><td>Efeito jurídico produzido; deve ser lícito, possível, certo e moral</td><td>Objeto ilegal</td><td>Não</td></tr></table></div>
<p><b>Competência, finalidade e forma</b> são sempre vinculados. <b>Motivo e objeto</b> podem ser discricionários (mérito administrativo). <b>Motivo</b> (pressuposto) não se confunde com <b>motivação</b> (exposição escrita do motivo). Pela <b>teoria dos motivos determinantes</b>, se o agente motiva um ato - mesmo quando a motivação era dispensável -, o ato fica vinculado à veracidade daqueles motivos: exoneração ad nutum de cargo em comissão motivada por corte de despesas é nula se, no dia seguinte, outra pessoa é nomeada para o mesmo cargo.</p>

<h4>Atributos - PATI</h4>
<ul>
<li><b>Presunção de legitimidade e veracidade:</b> relativa (iuris tantum); inverte o ônus da prova para o administrado. Todo ato a tem.</li>
<li><b>Imperatividade:</b> impõe obrigações independentemente da concordância. Não existe nos atos enunciativos (certidões) nem nos negociais (autorização, licença).</li>
<li><b>Autoexecutoriedade:</b> execução direta, sem o Judiciário, quando a lei prevê ou em situação de urgência. Não há autoexecutoriedade para cobrar multa: o Coren precisa de execução fiscal.</li>
<li><b>Tipicidade:</b> o ato deve corresponder a figura prevista em lei (Di Pietro).</li>
</ul>

<h4>Classificações mais cobradas</h4>
<ul>
<li>Quanto à liberdade: <b>vinculado</b> (inscrição de profissional que preenche os requisitos legais) x <b>discricionário</b> (autorização de uso de bem público).</li>
<li>Quanto aos destinatários: <b>gerais</b> (resoluções normativas do Cofen) x <b>individuais</b>.</li>
<li>Quanto à formação: <b>simples</b> (uma vontade, singular ou colegiada - a decisão do Plenário do Coren é ato simples colegiado), <b>composto</b> (um ato principal e outro acessório que o ratifica ou aprova) e <b>complexo</b> (duas vontades de órgãos distintos que se fundem - aposentadoria, que só se aperfeiçoa com o registro no TCU).</li>
<li>Quanto aos efeitos: constitutivos, declaratórios, enunciativos; ampliativos e restritivos.</li>
<li>Espécies: normativos (decreto, resolução), ordinatórios (portaria, ordem de serviço), negociais (licença, autorização, permissão), enunciativos (certidão, atestado, parecer) e punitivos (multa, interdição, cassação).</li>
</ul>

<h4>Extinção do ato</h4>
<div class="lei"><span class="ref">Lei 9.784/1999, art. 53</span>A Administração deve anular seus próprios atos, quando eivados de vício de legalidade, e pode revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos.</div>
<div class="tbwrap"><table><tr><th></th><th>Anulação</th><th>Revogação</th><th>Convalidação</th><th>Cassação</th><th>Caducidade</th></tr>
<tr><td>Causa</td><td>Ilegalidade</td><td>Inconveniência superveniente</td><td>Vício sanável sem lesão ao interesse público ou a terceiros</td><td>Descumprimento de condição pelo beneficiário</td><td>Lei nova torna o ato incompatível</td></tr>
<tr><td>Quem faz</td><td>Administração (dever) ou Judiciário</td><td>Só a Administração que praticou o ato</td><td>Administração (art. 55)</td><td>Administração</td><td>Administração</td></tr>
<tr><td>Efeitos</td><td>Ex tunc</td><td>Ex nunc</td><td>Ex tunc</td><td>Ex nunc</td><td>Ex nunc</td></tr>
<tr><td>Prazo</td><td>5 anos para atos favoráveis, salvo má-fé (art. 54)</td><td>Enquanto houver conveniência; não revoga ato vinculado, exaurido, consumado ou que gerou direito adquirido</td><td>-</td><td>-</td><td>-</td></tr></table></div>
<div class="lei"><span class="ref">Lei 9.784/1999, art. 54</span>O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.</div>
<p>A <b>Súmula 473 do STF</b> consolida: a Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais, porque deles não se originam direitos, ou revogá-los por conveniência ou oportunidade, respeitados os direitos adquiridos e ressalvada, em todos os casos, a apreciação judicial. A anulação de ato que afete interesses exige contraditório prévio (Lei 9.784, arts. 2º, p. ún., X, e 50, VIII).</p>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>O Judiciário <b>não revoga</b> ato administrativo de outro Poder; apenas anula. Itens que digam que o juiz pode revogar ato do Coren por inconveniência estão errados. Também é errado dizer que a anulação é facultativa: a lei diz que a Administração <b>deve</b> anular (art. 53), ressalvada a decadência e a possibilidade de convalidar.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Convalidação não alcança vício de finalidade, motivo ou objeto, nem competência exclusiva ou forma essencial. Se o item diz que ato com desvio de finalidade pode ser convalidado, marque errado.</div>
`
    },
    {
      id: "e2-04",
      tit: "Processo administrativo federal - Lei 9.784/1999",
      sub: "Princípios, direitos do administrado, competência, impedimentos, fases, prazos, recurso e revisão",
      tags: "lei 9784 processo administrativo prazos recurso administrativo tres instancias revisao decadencia cinco anos intimacao tres dias uteis delegacao avocacao impedimento suspeicao",
      leis: ["l9784", "cf88"],
      body: `
<h4>Em 1 minuto</h4>
<p>A Lei 9.784/1999 estabelece normas básicas do processo administrativo na Administração <b>federal direta e indireta</b> (logo, aplica-se ao Cofen e aos Corens) e também aos órgãos do Legislativo e do Judiciário da União no exercício de função administrativa (art. 1º, § 1º). É lei <b>subsidiária</b>: processos específicos (como o processo ético-disciplinar da enfermagem e o processo da Lei 14.133) seguem a lei própria, aplicando-se a Lei 9.784 apenas supletivamente (art. 69). O STJ admite sua aplicação subsidiária também a Estados e Municípios sem lei própria.</p>

<h4>Princípios e critérios (art. 2º)</h4>
<p>Expressos no caput: legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência. O parágrafo único traz critérios: atuação conforme a lei e o Direito; vedação de renúncia de competências salvo autorização legal; objetividade; probidade, decoro e boa-fé; divulgação oficial; adequação entre meios e fins; indicação de pressupostos de fato e de direito; formalismo moderado (formas simples); garantia de comunicação, alegações finais, provas e recursos; proibição de cobrança de despesas processuais salvo lei; <b>impulsão de ofício</b>; interpretação que melhor garanta o fim público, <b>vedada a aplicação retroativa de nova interpretação</b>.</p>

<h4>Direitos e deveres do administrado (arts. 3º e 4º)</h4>
<p>Direitos: ser tratado com respeito; ter ciência da tramitação, vista dos autos, cópias e conhecer decisões; formular alegações e juntar documentos antes da decisão; <b>fazer-se assistir, facultativamente, por advogado</b>, salvo quando a lei exigir representação. Deveres: expor os fatos conforme a verdade, lealdade, urbanidade e boa-fé, não agir de modo temerário, prestar informações.</p>
<div class="lei"><span class="ref">Lei 9.784/1999, art. 3º, IV</span>fazer-se assistir, facultativamente, por advogado, salvo quando obrigatória a representação, por força de lei.</div>

<h4>Competência, delegação e avocação (arts. 11 a 17)</h4>
<ul>
<li>Competência é <b>irrenunciável</b>; exerce-se pelo órgão a que foi atribuída, salvo delegação e avocação legalmente admitidas.</li>
<li>Delegação pode ser feita a órgão <b>não subordinado</b> hierarquicamente (art. 12), por motivos técnicos, sociais, econômicos, jurídicos ou territoriais; o colegiado pode delegar ao presidente. Ato de delegação e sua revogação são publicados; a delegação é revogável a qualquer tempo; o ato praticado considera-se editado pelo <b>delegado</b> (art. 14, § 3º).</li>
<li><b>Não se delega</b> (art. 13): edição de atos normativos, decisão de recursos administrativos e matérias de competência exclusiva - o mnemônico NO-RE-EX.</li>
<li>Avocação: excepcional, temporária, de competência de órgão hierarquicamente <b>inferior</b>, por motivos relevantes justificados (art. 15).</li>
<li>Sem competência específica, o processo inicia-se perante a autoridade de <b>menor</b> grau hierárquico (art. 17).</li>
</ul>

<h4>Impedimento e suspeição (arts. 18 a 21)</h4>
<p><b>Impedido</b> (objetivo): interesse direto ou indireto na matéria; participação como perito, testemunha ou representante, inclusive de cônjuge, companheiro ou parente até o 3º grau; litígio judicial ou administrativo com o interessado. Omitir o impedimento é <b>falta grave</b> (art. 19). <b>Suspeição</b> (subjetiva): amizade íntima ou inimizade notória; seu indeferimento cabe recurso <b>sem efeito suspensivo</b> (art. 21).</p>

<h4>Fases e prazos - a tabela que a Quadrix cobra</h4>
<div class="tbwrap"><table><tr><th>Ato</th><th>Prazo</th><th>Artigo</th></tr>
<tr><td>Prática de atos sem prazo específico</td><td>5 dias, prorrogável até o dobro com justificativa</td><td>24</td></tr>
<tr><td>Antecedência mínima da intimação para comparecer ou para prova/diligência</td><td>3 dias úteis</td><td>26, § 2º, e 41</td></tr>
<tr><td>Manifestação do interessado após encerrada a instrução (alegações finais)</td><td>10 dias, salvo outro prazo legal</td><td>44</td></tr>
<tr><td>Parecer de órgão consultivo obrigatório</td><td>15 dias, salvo norma especial</td><td>42</td></tr>
<tr><td>Decisão após concluída a instrução</td><td>30 dias, prorrogável por igual período com motivação</td><td>49</td></tr>
<tr><td>Interposição de recurso</td><td>10 dias da ciência</td><td>59</td></tr>
<tr><td>Reconsideração pela autoridade recorrida</td><td>5 dias</td><td>56, § 1º</td></tr>
<tr><td>Alegações dos demais interessados após recurso</td><td>5 dias úteis</td><td>62</td></tr>
<tr><td>Decisão do recurso</td><td>30 dias do recebimento, prorrogável por igual período</td><td>59, § 1º</td></tr>
<tr><td>Decadência para anular ato favorável</td><td>5 anos, salvo má-fé</td><td>54</td></tr></table></div>
<p>Contagem (art. 66): exclui-se o dia do começo e inclui-se o do vencimento; prazos em dias são <b>contínuos</b> (não só dias úteis, diferentemente do CPC); prorrogam-se para o primeiro dia útil se o vencimento cair em dia sem expediente. Salvo força maior, os prazos <b>não se suspendem</b> (art. 67).</p>

<h4>Instrução, decisão e motivação</h4>
<p>Provas ilícitas são inadmissíveis (art. 30). Cabe ao interessado provar o que alega, mas a Administração busca de ofício documentos que já estejam em seus arquivos (arts. 36 e 37). Admitem-se consulta pública e audiência pública (arts. 31 e 32). Parecer obrigatório e <b>vinculante</b> não emitido paralisa o processo; parecer obrigatório <b>não vinculante</b> não emitido permite decidir sem ele (art. 42). A Administração tem o <b>dever de decidir</b> (art. 48). Motivação obrigatória nas hipóteses do art. 50, podendo consistir em concordância com pareceres anteriores (motivação aliunde, § 1º).</p>

<h4>Recurso e revisão (arts. 56 a 65)</h4>
<p>Cabe recurso por razões de <b>legalidade e de mérito</b>; é dirigido à autoridade que decidiu, que pode reconsiderar em 5 dias ou encaminhá-lo à superior. Independe de <b>caução</b> (art. 56, § 2º; Súmula Vinculante 21: inconstitucional exigir depósito ou arrolamento prévios). Tramita por no máximo <b>três instâncias</b>, salvo lei (art. 57). Em regra <b>não tem efeito suspensivo</b>, que pode ser dado de ofício ou a pedido (art. 61). Não é conhecido se intempestivo, perante órgão incompetente, por quem não é legitimado ou após exaurida a esfera administrativa; mas o não conhecimento não impede a revisão de ofício do ato ilegal (art. 63). A autoridade pode confirmar, modificar, anular ou revogar a decisão; se houver <b>gravame</b> (reformatio in pejus), o recorrente deve ser ouvido antes (art. 64, p. ún.). A <b>revisão</b> de processo com sanção pode ocorrer a qualquer tempo, por fatos novos, e dela <b>não pode resultar agravamento</b> (art. 65).</p>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>No recurso é possível agravar a situação do recorrente (com prévia oitiva); na <b>revisão</b>, nunca. A banca inverte os dois. Também costuma trocar os prazos de 10 dias (recurso) e 5 dias (reconsideração) e afirmar que o recurso tem efeito suspensivo automático.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Item que diga que a defesa técnica por advogado é obrigatória no processo administrativo está errado: é facultativa (art. 3º, IV), e a Súmula Vinculante 5 afirma que a falta de defesa técnica por advogado no PAD não ofende a Constituição.</div>
`
    },
    {
      id: "e2-05",
      tit: "Licitações e contratos - Lei 14.133/2021",
      sub: "Princípios, fases, modalidades, critérios de julgamento, contratação direta, contratos, cláusulas exorbitantes, alteração, extinção, sanções",
      tags: "lei 14133 licitacao pregao concorrencia concurso leilao dialogo competitivo dispensa inexigibilidade clausulas exorbitantes 25 por cento 50 por cento reforma alteracao contrato extincao sancoes fiscal de contrato pncp",
      leis: ["l14133", "cf88", "l13303"],
      body: `
<h4>Em 1 minuto</h4>
<p>A Lei 14.133/2021 é a lei geral de licitações e contratos para as Administrações diretas, <b>autárquicas</b> e fundacionais de todos os entes (art. 1º). O Cofen e os Corens, autarquias federais, submetem-se a ela integralmente; a Lei 8.666/1993 foi revogada ao final da transição (30/12/2023). Empresas estatais seguem a Lei 13.303/2016, salvo os crimes (art. 178).</p>

<h4>Princípios e objetivos</h4>
<div class="lei"><span class="ref">Lei 14.133/2021, art. 5º</span>Na aplicação desta Lei, serão observados os princípios da legalidade, da impessoalidade, da moralidade, da publicidade, da eficiência, do interesse público, da probidade administrativa, da igualdade, do planejamento, da transparência, da eficácia, da segregação de funções, da motivação, da vinculação ao edital, do julgamento objetivo, da segurança jurídica, da razoabilidade, da competitividade, da proporcionalidade, da celeridade, da economicidade e do desenvolvimento nacional sustentável, assim como as disposições da LINDB.</div>
<p>Objetivos (art. 11): proposta mais vantajosa considerando o <b>ciclo de vida</b>; isonomia; evitar sobrepreço, preços inexequíveis e superfaturamento; incentivar inovação e desenvolvimento sustentável.</p>

<h4>Agentes e fases</h4>
<p>A licitação é conduzida pelo <b>agente de contratação</b>, servidor efetivo ou empregado público do quadro permanente (art. 8º) - no Coren, um empregado celetista concursado. Para bens ou serviços especiais, pode ser substituído por <b>comissão de contratação</b> de no mínimo 3 membros, com responsabilidade solidária, ressalvado o voto divergente registrado em ata.</p>
<div class="lei"><span class="ref">Lei 14.133/2021, art. 17</span>O processo de licitação observará as seguintes fases, em sequência: I - preparatória; II - de divulgação do edital de licitação; III - de apresentação de propostas e lances, quando for o caso; IV - de julgamento; V - de habilitação; VI - recursal; VII - de homologação.</div>
<p>A habilitação, em regra, vem <b>depois</b> do julgamento; pode antecedê-lo por ato motivado previsto no edital (§ 1º). Forma <b>eletrônica preferencial</b>; a presencial exige motivação, ata e gravação em áudio e vídeo (§ 2º). A fase preparatória (art. 18) inclui estudo técnico preliminar, termo de referência ou projeto, orçamento estimado, edital e minuta de contrato. Publicidade do edital no <b>PNCP</b> (art. 54).</p>

<h4>Modalidades (art. 28) e critérios de julgamento (art. 33)</h4>
<div class="tbwrap"><table><tr><th>Modalidade</th><th>Objeto</th><th>Critérios admitidos</th></tr>
<tr><td><b>Pregão</b></td><td>Bens e serviços <b>comuns</b> (obrigatório); não cabe para serviços intelectuais nem obras e serviços de engenharia, exceto serviços comuns de engenharia</td><td>Menor preço ou maior desconto</td></tr>
<tr><td><b>Concorrência</b></td><td>Bens e serviços <b>especiais</b>; obras e serviços de engenharia comuns e especiais</td><td>Menor preço, melhor técnica ou conteúdo artístico, técnica e preço, maior retorno econômico, maior desconto</td></tr>
<tr><td><b>Concurso</b></td><td>Trabalho técnico, científico ou artístico, com prêmio ou remuneração</td><td>Melhor técnica ou conteúdo artístico</td></tr>
<tr><td><b>Leilão</b></td><td>Alienação de imóveis e de móveis inservíveis ou apreendidos</td><td>Maior lance</td></tr>
<tr><td><b>Diálogo competitivo</b></td><td>Inovação tecnológica ou técnica; impossibilidade de definir especificações com precisão</td><td>Definido após a fase de diálogo</td></tr></table></div>
<p>É <b>vedado</b> criar outras modalidades ou combiná-las (art. 28, § 2º); tomada de preços e convite deixaram de existir. Procedimentos auxiliares (art. 78): credenciamento, pré-qualificação, manifestação de interesse, registro de preços e registro cadastral.</p>

<h4>Contratação direta: inexigibilidade x dispensa</h4>
<div class="tbwrap"><table><tr><th></th><th>Inexigibilidade (art. 74)</th><th>Dispensa (art. 75)</th></tr>
<tr><td>Fundamento</td><td>Competição <b>inviável</b>; rol exemplificativo (em especial)</td><td>Competição viável, mas a lei permite não licitar; rol taxativo</td></tr>
<tr><td>Hipóteses</td><td>Fornecedor exclusivo; artista consagrado; serviços técnicos intelectuais com <b>notória especialização</b> (vedada para publicidade); credenciamento; imóvel singular</td><td>Baixo valor (R$ 100 mil para obras, serviços de engenharia e manutenção de veículos; R$ 50 mil para outros serviços e compras, atualizados por decreto, art. 182); licitação deserta ou fracassada há menos de 1 ano; emergência ou calamidade (até 1 ano, vedada prorrogação); entre outras</td></tr></table></div>
<p>O processo de contratação direta (art. 72) exige parecer jurídico, razão da escolha, <b>justificativa de preço</b> e autorização da autoridade. Contratação direta indevida com dolo, fraude ou erro grosseiro gera responsabilidade <b>solidária</b> do contratado e do agente (art. 73). Na dispensa por valor somam-se as despesas da unidade gestora no exercício com objetos de mesma natureza (art. 75, § 1º): um Coren não pode fracionar a compra de computadores.</p>

<h4>Contratos: formalização e cláusulas exorbitantes</h4>
<p>Regem-se por suas cláusulas e pelo direito público, com aplicação supletiva do direito privado (art. 89). O instrumento de contrato é obrigatório, salvo dispensa por valor e compras com entrega imediata e integral (art. 95). Divulgação no PNCP é condição de <b>eficácia</b>: 20 dias úteis (licitação) ou 10 dias úteis (contratação direta) da assinatura (art. 94).</p>
<div class="lei"><span class="ref">Lei 14.133/2021, art. 104</span>(...) prerrogativas de: I - modificá-los, unilateralmente, para melhor adequação às finalidades de interesse público, respeitados os direitos do contratado; II - extingui-los, unilateralmente, nos casos especificados nesta Lei; III - fiscalizar sua execução; IV - aplicar sanções motivadas pela inexecução total ou parcial do ajuste; V - ocupar provisoriamente bens móveis e imóveis e utilizar pessoal e serviços vinculados ao objeto do contrato (...).</div>
<p>As cláusulas econômico-financeiras <b>não</b> podem ser alteradas sem concordância do contratado (art. 104, § 1º). Duração: serviços e fornecimentos contínuos até <b>5 anos</b> (art. 106), prorrogáveis até o limite <b>decenal</b> (art. 107).</p>

<h4>Alteração e equilíbrio</h4>
<div class="lei"><span class="ref">Lei 14.133/2021, art. 125</span>Nas alterações unilaterais a que se refere o inciso I do caput do art. 124 desta Lei, o contratado será obrigado a aceitar, nas mesmas condições contratuais, acréscimos ou supressões de até 25% (vinte e cinco por cento) do valor inicial atualizado do contrato que se fizerem nas obras, nos serviços ou nas compras, e, no caso de reforma de edifício ou de equipamento, o limite para os acréscimos será de 50% (cinquenta por cento).</div>
<p>Alteração unilateral: qualitativa (projeto) ou quantitativa (valor), sem transfigurar o objeto (art. 126), restabelecendo-se o equilíbrio no mesmo aditivo (art. 130). Por acordo: garantia, regime de execução, forma de pagamento e reequilíbrio por força maior, caso fortuito, fato do príncipe ou álea extraordinária, respeitada a matriz de riscos (art. 124, II). Reajuste previsto no contrato se faz por <b>apostila</b>, sem aditivo (art. 136).</p>

<h4>Execução, fiscalização e extinção</h4>
<p>A fiscalização é feita por <b>fiscais do contrato</b> designados, auxiliados pela assessoria jurídica e pelo controle interno; admite-se contratar terceiros para assisti-los, sem eximir o fiscal (art. 117). O contratado responde por danos a terceiros, e a fiscalização não reduz essa responsabilidade (art. 120). Encargos trabalhistas são do contratado; só em serviços contínuos com dedicação exclusiva de mão de obra a Administração responde <b>solidariamente</b> pelos previdenciários e <b>subsidiariamente</b> pelos trabalhistas, se comprovada falha na fiscalização (art. 121, § 2º). O contratado tem direito à extinção se houver suspensão por mais de 3 meses ou atraso de pagamento superior a <b>2 meses</b> da nota fiscal (art. 137, § 2º).</p>

<h4>Sanções (arts. 155 a 163)</h4>
<p>Advertência, multa (0,5% a 30% do valor), impedimento de licitar e contratar (até 3 anos, restrito ao <b>ente</b> sancionador) e declaração de inidoneidade (3 a 6 anos, todos os entes). Impedimento e inidoneidade exigem processo de responsabilização por comissão de 2 ou mais servidores estáveis - ou <b>empregados públicos</b> do quadro permanente, como nos conselhos (art. 158, § 1º). Defesa e recurso em 15 dias úteis; prescrição em 5 anos.</p>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Os 50% da alteração unilateral valem apenas para <b>acréscimos</b> em <b>reforma</b> de edifício ou equipamento; supressões seguem o limite de 25%. A banca também afirma que o impedimento de licitar vale para toda a Administração nacional (não: só o ente que aplicou).</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Inexigibilidade para advocacia exige notória especialização; não é automática. E é <b>vedada</b> para publicidade e divulgação (art. 74, III).</div>
`
    },
    {
      id: "e2-06",
      tit: "Agentes públicos",
      sub: "Espécies; cargo, emprego e função; acesso, acumulação, estabilidade; direitos, deveres e responsabilidades",
      tags: "agentes publicos agentes politicos servidores empregados publicos cargo emprego funcao concurso estabilidade acumulacao teto remuneratorio responsabilidade civil penal administrativa independencia das instancias",
      leis: ["cf88", "clt", "l5905", "l605"],
      body: `
<h4>Em 1 minuto</h4>
<p>Agente público é toda pessoa física que exerce função pública, ainda que transitoriamente e sem remuneração. A classificação de Celso Antônio Bandeira de Mello: <b>agentes políticos</b> (chefes do Executivo, ministros, parlamentares, magistrados e membros do MP para parte da doutrina); <b>servidores estatais</b>, divididos em servidores públicos estatutários (cargo), empregados públicos celetistas (emprego) e temporários (função, CF, art. 37, IX); <b>particulares em colaboração</b> (mesários, jurados, concessionários, conselheiros do Cofen no exercício de mandato honorífico). Os conselheiros dos Corens, eleitos e não remunerados (Lei 5.905, art. 14), são agentes públicos honoríficos; os empregados concursados do Coren são empregados públicos.</p>

<h4>Cargo, emprego e função</h4>
<div class="tbwrap"><table><tr><th></th><th>Cargo público</th><th>Emprego público</th><th>Função pública</th></tr>
<tr><td>Vínculo</td><td>Estatutário, legal, alterável unilateralmente por lei</td><td>Contratual, CLT, com derrogações públicas</td><td>Temporário (art. 37, IX) ou função de confiança</td></tr>
<tr><td>Criação</td><td>Lei</td><td>Lei</td><td>Lei (temporário) ou lei de estrutura (confiança)</td></tr>
<tr><td>Acesso</td><td>Concurso (efetivo) ou livre nomeação (comissão)</td><td>Concurso público (art. 37, II)</td><td>Processo seletivo simplificado; função de confiança só para efetivos (art. 37, V)</td></tr>
<tr><td>Estabilidade art. 41</td><td>Sim, após 3 anos e avaliação especial</td><td>Não para EP e SEM (Súmula 390, II, TST); sim para celetistas da Administração direta, autárquica e fundacional (Súmula 390, I)</td><td>Não</td></tr>
<tr><td>Justiça</td><td>Comum (Federal ou Estadual)</td><td>Trabalho (art. 114, I)</td><td>Comum (vínculo jurídico-administrativo)</td></tr></table></div>
<div class="lei"><span class="ref">CF/88, art. 37, II</span>a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.</div>

<h4>Regras constitucionais de acesso e remuneração</h4>
<ul>
<li>Validade do concurso: até <b>2 anos</b>, prorrogável <b>uma vez</b> por igual período (art. 37, III); aprovado dentro das vagas tem direito subjetivo à nomeação (RE 598.099); prioridade sobre novos concursados durante o prazo (art. 37, IV).</li>
<li>Cargos em comissão e funções de confiança: só direção, chefia e assessoramento (art. 37, V). Nepotismo: Súmula Vinculante 13.</li>
<li>Reserva de vagas para pessoas com deficiência (art. 37, VIII) e cotas raciais (Lei 15.142/2025).</li>
<li><b>Teto</b> (art. 37, XI): subsídio de Ministro do STF; aplica-se às autarquias, logo aos empregados do Cofen e dos Corens. Irredutibilidade de vencimentos (XV).</li>
<li><b>Acumulação</b> (art. 37, XVI e XVII): vedada, salvo com compatibilidade de horários: dois cargos de professor; um de professor com outro <b>de qualquer natureza</b> (redação da EC 138/2025; antes: "técnico ou científico"); dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas. A vedação alcança empregos e funções em autarquias, EP, SEM e subsidiárias. Enfermeiro empregado de hospital público pode acumular com emprego de fiscal do Coren? Fiscal do Coren é emprego privativo de enfermeiro (profissão de saúde regulamentada), então a hipótese da alínea c pode ser aplicável, exigida compatibilidade de horários.</li>
<li>Greve e sindicalização: art. 37, VI e VII; para servidores estatutários aplica-se por analogia a Lei 7.783/1989 (MI 708); celetistas seguem a própria Lei 7.783.</li>
<li>Direitos sociais estendidos aos ocupantes de cargo (art. 39, § 3º): salário mínimo, 13º, adicional noturno, salário-família, jornada de 8h/44h, repouso semanal, hora extra, férias com 1/3, licenças, proteção da mulher no mercado de trabalho etc.</li>
</ul>

<h4>Estabilidade e perda do cargo</h4>
<p>Estabilidade após <b>3 anos</b> de efetivo exercício para nomeados em cargo efetivo por concurso, com avaliação especial de desempenho obrigatória (art. 41). O estável só perde o cargo por sentença transitada em julgado, PAD com ampla defesa, avaliação periódica de desempenho (lei complementar) ou excesso de despesa com pessoal (art. 169, § 4º). Invalidada a demissão, há <b>reintegração</b>; o ocupante da vaga, se estável, é reconduzido, aproveitado ou posto em disponibilidade com remuneração proporcional. Estabilidade não se confunde com <b>efetividade</b> (atributo do cargo) nem com <b>vitaliciedade</b> (magistrados, membros do MP e dos Tribunais de Contas, perda só por sentença).</p>

<h4>Deveres e responsabilidades</h4>
<p>Deveres típicos (Lei 8.112/1990, art. 116, e Código de Ética do Decreto 1.171/1994, aplicáveis como parâmetro): zelo, lealdade, observância das normas, cumprimento de ordens <b>exceto as manifestamente ilegais</b>, sigilo, urbanidade, assiduidade, representar contra ilegalidade. O agente responde nas três esferas - <b>civil, penal e administrativa</b> -, independentes e cumuláveis (Lei 8.112, arts. 121 e 125). A absolvição criminal só repercute nas demais quando nega a existência do fato ou a autoria (art. 126); absolvição por falta de provas não impede a punição disciplinar. A responsabilidade civil do agente perante o Estado é <b>subjetiva</b> (dolo ou culpa), via ação regressiva (CF, art. 37, § 6º). A LINDB (art. 28) só responsabiliza pessoalmente o agente por opiniões técnicas em caso de dolo ou <b>erro grosseiro</b>.</p>

<h4>Empregados dos conselhos</h4>
<div class="lei"><span class="ref">Lei 5.905/1973, art. 19</span>O Conselho Federal e os Conselhos Regionais terão tabela própria de pessoal, cujo regime será o da Consolidação das Leis do Trabalho.</div>
<p>Os empregados do Cofen e dos Corens são contratados pela CLT, mas somente após concurso público (CF, art. 37, II), submetem-se ao teto, à vedação de acumulação, à improbidade e ao controle do TCU. A dispensa deve ser <b>motivada</b>: o STF, no Tema 1022 (RE 688.267), fixou que empresas públicas e sociedades de economia mista devem motivar formalmente a dispensa de empregados concursados, sem necessidade de processo administrativo; para autarquias, o TST vai além e reconhece a estabilidade do art. 41 ao celetista da Administração direta, autárquica e fundacional (Súmula 390, I), de modo que a dispensa do empregado estável do Coren exige processo administrativo com ampla defesa.</p>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>A banca afirma que o empregado público de autarquia não precisa de concurso por ser celetista, ou que não se submete ao teto remuneratório. Ambas erradas: o art. 37, II e XI, alcança cargos, <b>empregos</b> e funções da Administração direta, autárquica e fundacional. Também cuidado com o prazo da estabilidade (3 anos, não 2) e com a validade do concurso (até 2 anos, prorrogável uma vez).</div>
`
    },
    {
      id: "e2-07",
      tit: "Responsabilidade civil do Estado",
      sub: "Teorias, art. 37, § 6º, conduta comissiva e omissiva, excludentes e atenuantes, ação regressiva",
      tags: "responsabilidade civil estado risco administrativo risco integral culpa administrativa faute du service omissao tema 592 tema 940 dupla garantia excludentes culpa exclusiva vitima forca maior regresso prescricao cinco anos",
      leis: ["cf88", "cc"],
      body: `
<h4>Em 1 minuto</h4>
<p>O Estado responde <b>objetivamente</b> (sem necessidade de provar culpa) pelos danos que seus agentes, nessa qualidade, causem a terceiros, com base na <b>teoria do risco administrativo</b>, que admite excludentes. O agente responde perante o Estado em ação regressiva, de forma subjetiva (dolo ou culpa). O Cofen e os Corens, pessoas jurídicas de direito público, respondem por atos de seus fiscais, conselheiros e empregados: uma interdição ética publicada indevidamente ou um ato de fiscalização abusivo geram dever de indenizar o profissional.</p>
<div class="lei"><span class="ref">CF/88, art. 37, § 6º</span>As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.</div>
<div class="lei"><span class="ref">Código Civil, art. 43</span>As pessoas jurídicas de direito público interno são civilmente responsáveis por atos dos seus agentes que nessa qualidade causem danos a terceiros, ressalvado direito regressivo contra os causadores do dano, se houver, por parte destes, culpa ou dolo.</div>

<h4>Evolução das teorias</h4>
<div class="tbwrap"><table><tr><th>Teoria</th><th>Conteúdo</th><th>Situação no Brasil</th></tr>
<tr><td>Irresponsabilidade</td><td>O rei não erra; Estado não indeniza</td><td>Superada</td></tr>
<tr><td>Civilista (culpa comum)</td><td>Distinção entre atos de império e de gestão; culpa do agente provada pela vítima</td><td>Superada (CC/1916, art. 15)</td></tr>
<tr><td>Culpa administrativa / culpa anônima / faute du service</td><td>Basta provar que o serviço não funcionou, funcionou mal ou atrasou; não se identifica o agente</td><td>Ainda aplicada por parte da doutrina para omissões genéricas</td></tr>
<tr><td><b>Risco administrativo</b></td><td>Objetiva: conduta, dano e nexo; admite excludentes</td><td><b>Regra geral</b> (art. 37, § 6º)</td></tr>
<tr><td>Risco integral</td><td>Objetiva sem excludentes</td><td>Exceções: dano nuclear (art. 21, XXIII, d), dano ambiental (para o STJ), atentado terrorista a aeronave (Leis 10.309 e 10.744/2003), seguro DPVAT</td></tr></table></div>

<h4>Elementos e alcance</h4>
<ul>
<li><b>Conduta de agente público nessa qualidade:</b> inclui agentes de fato e pessoas jurídicas de direito privado prestadoras de serviço público (concessionárias, permissionárias, EP e SEM prestadoras de serviço), mesmo em relação a <b>não usuários</b> (RE 591.874). Estatais exploradoras de atividade econômica respondem pelo Código Civil.</li>
<li><b>Dano</b> jurídico, material ou moral, certo.</li>
<li><b>Nexo causal.</b> Para o STF, a vítima deve ajuizar a ação <b>contra a pessoa jurídica</b>, não contra o agente (teoria da dupla garantia, RE 1.027.633, Tema 940).</li>
<li>Responsabilidade por <b>atos lícitos</b>: também cabe, quando o ato legítimo impõe sacrifício anormal e específico (ex.: fechamento de rua para obra que inviabiliza comércio).</li>
<li>Prescrição: <b>5 anos</b> (Decreto 20.910/1932, art. 1º), prevalecendo sobre o prazo de 3 anos do CC, conforme o STJ. O ressarcimento ao erário por ato de improbidade <b>doloso</b> é imprescritível (RE 852.475, Tema 897); por ilícito civil comum, prescreve (RE 669.069, Tema 666).</li>
</ul>

<h4>Omissão: genérica x específica</h4>
<p>A doutrina clássica (Celso Antônio) sustenta que na omissão a responsabilidade é <b>subjetiva</b>, pela culpa do serviço. O STF, porém, no RE 841.526 (Tema 592, morte de detento), fixou que a responsabilidade do Estado é objetiva também na omissão quando houver <b>dever específico de agir</b> e o Estado podia e devia evitar o dano. Assim, distingue-se:</p>
<ul>
<li><b>Omissão específica</b>: o Estado tinha dever jurídico concreto de agir (custódia de preso, aluno em escola pública, paciente internado em hospital público) - responsabilidade objetiva.</li>
<li><b>Omissão genérica</b>: dever geral de segurança ou fiscalização (assalto em via pública, enchente) - exige demonstração de culpa do serviço (faute du service) e previsibilidade.</li>
</ul>
<p>Exemplo institucional: se um Coren deixa de fiscalizar um estabelecimento e um paciente é lesado por técnico sem inscrição, trata-se em princípio de omissão genérica; a responsabilidade exigirá prova de que o serviço de fiscalização funcionou mal diante de denúncia concreta.</p>

<h4>Excludentes e atenuantes</h4>
<div class="tbwrap"><table><tr><th>Situação</th><th>Efeito</th></tr>
<tr><td>Culpa <b>exclusiva</b> da vítima</td><td>Exclui (rompe o nexo)</td></tr>
<tr><td>Culpa <b>concorrente</b> da vítima</td><td>Atenua (reduz proporcionalmente a indenização, CC, art. 945)</td></tr>
<tr><td>Fato exclusivo de terceiro</td><td>Exclui, salvo quando havia dever específico de proteção (ex.: preso morto por outro preso: Estado responde)</td></tr>
<tr><td>Caso fortuito e força maior</td><td>Excluem quando rompem o nexo; não excluem se o dano decorreu de omissão específica do Estado (bueiro sem manutenção em chuva previsível)</td></tr>
<tr><td>Estado de necessidade / legítima defesa do agente</td><td>Não excluem a responsabilidade estatal perante terceiro inocente atingido</td></tr></table></div>

<h4>Ação regressiva e denunciação da lide</h4>
<p>O Estado tem o <b>dever</b> (indisponibilidade) de regredir contra o agente que agiu com dolo ou culpa, após o trânsito em julgado da condenação e o pagamento. A denunciação da lide ao agente é controvertida: o STJ a considera facultativa e, para muitos, incompatível com a objetividade, pois introduz discussão de culpa. Nas estatais e concessionárias, o regresso segue a mesma lógica. A responsabilidade do Estado por atos <b>jurisdicionais</b> é excepcional (erro judiciário e excesso de prisão, art. 5º, LXXV); por atos <b>legislativos</b>, só em leis inconstitucionais ou de efeitos concretos; por atos de notários, o Estado responde objetivamente e o tabelião subjetivamente em regresso (RE 842.846, Tema 777).</p>

<div class="pega"><span class="ref">Pegadinha Quadrix</span>Itens que afirmam que o Brasil adota a teoria do risco integral como regra, ou que a culpa concorrente exclui a responsabilidade, estão errados. Também é errado dizer que a vítima pode escolher processar diretamente o agente: pelo Tema 940, a ação é contra a pessoa jurídica. E a ação regressiva exige dolo <b>ou</b> culpa, não apenas dolo.</div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Pessoa jurídica de direito privado prestadora de serviço público responde objetivamente inclusive perante não usuários; EP e SEM que exploram atividade econômica <b>não</b> se enquadram no art. 37, § 6º.</div>
`
    }
  ],
  mapas: [
    ["me2-01", "#234E77", "Princípios da Administração", "Expressos, implícitos e superprincípios", [
      ["Expressos (CF, art. 37)", "<b>L</b>egalidade|<b>I</b>mpessoalidade|<b>M</b>oralidade|<b>P</b>ublicidade|<b>E</b>ficiência (EC 19/1998)"],
      ["Lei 9.784, art. 2º", "Finalidade e motivação|Razoabilidade e proporcionalidade|Ampla defesa e contraditório|Segurança jurídica e interesse público"],
      ["Superprincípios", "Supremacia do interesse público: prerrogativas|Indisponibilidade: sujeições|Interesse primário x secundário"],
      ["Implícitos", "Autotutela (Súmula 473)|Continuidade do serviço|Presunção de legitimidade|Especialidade e tutela"]
    ]],
    ["me2-02", "#0E7B5B", "Administração indireta", "Quem é quem no art. 37, XIX", [
      ["Autarquia", "Criada por lei específica|Direito público|Atividade típica de Estado|Cofen e Corens: autarquia corporativa"],
      ["Fundação pública", "Autorizada por lei|LC define áreas|Pode ser de direito público ou privado"],
      ["Empresa pública", "Autorizada por lei|Capital 100% público|Qualquer forma societária|Federais: Justiça Federal"],
      ["Sociedade de economia mista", "Autorizada por lei|Maioria do capital votante público|Sempre S.A.|Federais: Justiça Estadual"],
      ["Traços comuns", "Concurso público|Licitação (14.133 ou 13.303)|Controle do TCU|Vinculação, não subordinação"]
    ]],
    ["me2-03", "#A96F1C", "Ato administrativo", "Elementos, atributos e extinção", [
      ["Elementos", "<b>Com</b>petência|<b>Fi</b>nalidade|<b>For</b>ma|<b>Mo</b>tivo|<b>Ob</b>jeto"],
      ["Atributos", "<b>P</b>resunção de legitimidade|<b>A</b>utoexecutoriedade|<b>T</b>ipicidade|<b>I</b>mperatividade"],
      ["Anulação", "Ilegalidade|Ex tunc|Administração ou Judiciário|Decadência: 5 anos, salvo má-fé"],
      ["Revogação", "Inconveniência|Ex nunc|Só a Administração|Respeita direitos adquiridos"],
      ["Convalidação", "Vício sanável|Competência não exclusiva e forma não essencial|Sem lesão ao interesse público ou a terceiros"]
    ]],
    ["me2-04", "#C04232", "Lei 14.133/2021", "Mapa do processo licitatório", [
      ["Fases (art. 17)", "Preparatória e divulgação do edital|Propostas e lances|Julgamento, depois habilitação|Recursal|Homologação"],
      ["Modalidades (art. 28)", "Pregão: bens e serviços comuns|Concorrência: especiais e engenharia|Concurso|Leilão|Diálogo competitivo"],
      ["Critérios (art. 33)", "Menor preço ou maior desconto|Melhor técnica ou conteúdo artístico|Técnica e preço|Maior lance (leilão)|Maior retorno econômico"],
      ["Contratação direta", "Inexigibilidade: competição inviável (art. 74)|Dispensa: rol taxativo (art. 75)|Processo do art. 72|Responsabilidade solidária (art. 73)"],
      ["Contratos", "Cláusulas exorbitantes (art. 104)|Alteração 25% / 50% reforma (art. 125)|Contínuos: 5 anos, até 10 (arts. 106-107)|PNCP: eficácia (art. 94)"]
    ]],
    ["me2-05", "#23628F", "Responsabilidade civil do Estado", "Art. 37, § 6º, da CF", [
      ["Teoria adotada", "Risco administrativo|Objetiva: conduta, dano, nexo|Admite excludentes|Risco integral só em exceções"],
      ["Quem responde", "Pessoas jurídicas de direito público|Privadas prestadoras de serviço público|Inclusive perante não usuários|Ação contra a pessoa jurídica (Tema 940)"],
      ["Omissão", "Específica: objetiva (Tema 592)|Genérica: culpa do serviço|Dever concreto de agir"],
      ["Excludentes e atenuantes", "Culpa exclusiva da vítima exclui|Culpa concorrente atenua|Força maior e fato de terceiro rompem o nexo"],
      ["Regresso", "Contra o agente com dolo ou culpa|Subjetiva|Prescrição da ação da vítima: 5 anos"]
    ]]
  ],
  cartoes: [
    ["e2-01", "Quais são os princípios expressos no art. 37, caput, da CF?", "Legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE); a eficiência foi incluída pela EC 19/1998."],
    ["e2-01", "Qual a diferença entre legalidade para o particular e para a Administração?", "Particular: pode tudo o que a lei não proíbe (art. 5º, II). Administração: só pode o que a lei autoriza (vinculação positiva)."],
    ["e2-01", "O que fundamenta as prerrogativas e o que fundamenta as sujeições da Administração?", "Prerrogativas: supremacia do interesse público. Sujeições: indisponibilidade do interesse público."],
    ["e2-01", "A publicidade é requisito de validade ou de eficácia do ato administrativo?", "De eficácia. O ato existe e é válido antes da publicação, mas só produz efeitos externos depois dela (Lei 9.784, art. 2º, p. ún., V)."],
    ["e2-01", "A Lei 9.784 permite aplicação retroativa de nova interpretação administrativa?", "Não. Art. 2º, p. ún., XIII: vedada a aplicação retroativa de nova interpretação (segurança jurídica)."],
    ["e2-02", "Qual a diferença entre descentralização e desconcentração?", "Descentralização: transfere atividade a outra pessoa jurídica (outorga ou delegação). Desconcentração: distribui competências entre órgãos da mesma pessoa, com hierarquia."],
    ["e2-02", "Quais entidades da Administração indireta são criadas e quais são autorizadas por lei?", "Autarquia: criada por lei específica. Fundação, empresa pública e sociedade de economia mista: autorizadas por lei específica (CF, art. 37, XIX)."],
    ["e2-02", "Qual é a natureza jurídica do Cofen e dos Corens segundo a Lei 5.905/1973?", "Constituem em seu conjunto uma autarquia (art. 1º), vinculada ao Ministério do Trabalho; o Cofen tem os Corens a ele subordinados (art. 3º)."],
    ["e2-02", "Qual o foro das causas de empresa pública federal e de sociedade de economia mista federal?", "Empresa pública federal: Justiça Federal (CF, art. 109, I). Sociedade de economia mista: Justiça Estadual (Súmula 556 do STF)."],
    ["e2-02", "A imunidade tributária recíproca alcança as autarquias?", "Sim, quanto a impostos sobre patrimônio, renda e serviços vinculados às finalidades essenciais (CF, art. 150, § 2º)."],
    ["e2-03", "Quais são os cinco elementos do ato administrativo (Lei 4.717/1965, art. 2º)?", "Competência, finalidade, forma, motivo e objeto."],
    ["e2-03", "Quais elementos do ato são sempre vinculados?", "Competência, finalidade e forma. Motivo e objeto podem ser discricionários (mérito)."],
    ["e2-03", "O que diz a teoria dos motivos determinantes?", "Motivado o ato, mesmo sem obrigação, sua validade fica vinculada à existência e veracidade dos motivos declarados."],
    ["e2-03", "Qual o prazo decadencial para a Administração anular ato com efeitos favoráveis?", "Cinco anos da prática do ato, salvo comprovada má-fé (Lei 9.784, art. 54); efeitos patrimoniais contínuos: do primeiro pagamento."],
    ["e2-03", "Quais vícios admitem convalidação?", "Competência (não exclusiva) e forma (não essencial), sem lesão ao interesse público nem a terceiros (art. 55). Motivo, objeto e finalidade não se convalidam."],
    ["e2-03", "Quais os efeitos da anulação e da revogação?", "Anulação: ex tunc (retroage). Revogação: ex nunc (prospectivos), respeitados direitos adquiridos."],
    ["e2-04", "Quais competências não podem ser delegadas segundo a Lei 9.784?", "Edição de atos normativos, decisão de recursos administrativos e matérias de competência exclusiva (art. 13)."],
    ["e2-04", "Qual o prazo para interpor recurso administrativo e para a autoridade decidir?", "Interposição: 10 dias da ciência. Decisão: 30 dias do recebimento, prorrogáveis por igual período (art. 59)."],
    ["e2-04", "O recurso administrativo tem efeito suspensivo?", "Em regra, não (art. 61). A autoridade pode dar efeito suspensivo de ofício ou a pedido se houver justo receio de prejuízo de difícil reparação."],
    ["e2-04", "Por quantas instâncias tramita o recurso administrativo?", "No máximo três instâncias administrativas, salvo disposição legal diversa (art. 57)."],
    ["e2-04", "Da revisão de processo com sanção pode resultar agravamento?", "Não (art. 65, p. ún.). No recurso pode haver agravamento, desde que o recorrente seja previamente ouvido (art. 64, p. ún.)."],
    ["e2-05", "Quais são as modalidades de licitação da Lei 14.133/2021?", "Pregão, concorrência, concurso, leilão e diálogo competitivo (art. 28). Vedado criar ou combinar modalidades."],
    ["e2-05", "Quais são os critérios de julgamento do art. 33?", "Menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance (leilão) e maior retorno econômico."],
    ["e2-05", "Quais os limites da alteração unilateral quantitativa dos contratos?", "Acréscimos ou supressões de até 25% do valor inicial atualizado; em reforma de edifício ou equipamento, acréscimos até 50% (art. 125)."],
    ["e2-05", "Qual a diferença essencial entre dispensa e inexigibilidade?", "Inexigibilidade: competição inviável (art. 74, rol exemplificativo). Dispensa: competição possível, mas a lei autoriza não licitar (art. 75, rol taxativo)."],
    ["e2-05", "Qual o prazo máximo do impedimento de licitar e contratar e seu alcance?", "Até 3 anos, restrito à Administração direta e indireta do ente federativo que aplicou a sanção (art. 156, § 4º)."],
    ["e2-06", "Qual o prazo de validade do concurso público?", "Até dois anos, prorrogável uma vez por igual período (CF, art. 37, III)."],
    ["e2-06", "Empregado celetista de autarquia tem estabilidade do art. 41?", "Para o TST (Súmula 390, I), sim: o celetista da Administração direta, autárquica ou fundacional admitido por concurso é estável; o de EP e SEM, não (item II)."],
    ["e2-07", "Qual teoria de responsabilidade civil o Brasil adota como regra?", "Risco administrativo: responsabilidade objetiva com excludentes (culpa exclusiva da vítima, força maior, fato de terceiro). Risco integral só em exceções legais."],
    ["e2-07", "A vítima pode ajuizar ação diretamente contra o agente público?", "Não. Pelo Tema 940 (RE 1.027.633), a ação deve ser proposta contra a pessoa jurídica; o agente responde em regresso por dolo ou culpa."]
  ],
  questoes: [
    { t: "e2-01", q: "O princípio da eficiência passou a constar expressamente do art. 37 da Constituição Federal com a Emenda Constitucional n.º 19/1998.", g: true, e: "Certo. A EC 19/1998 (reforma administrativa) incluiu a eficiência entre os princípios expressos do art. 37, caput, da CF." },
    { t: "e2-01", q: "Os princípios da motivação, da razoabilidade e da proporcionalidade constam expressamente do caput do art. 37 da Constituição Federal.", g: false, e: "Errado. O caput do art. 37 traz apenas legalidade, impessoalidade, moralidade, publicidade e eficiência. Motivação, razoabilidade e proporcionalidade são expressos na Lei 9.784/1999, art. 2º, e implícitos na CF." },
    { t: "e2-01", q: "Segundo a Lei n.º 9.784/1999, a Administração deve atuar conforme a lei e o Direito, sendo vedada a aplicação retroativa de nova interpretação.", g: true, e: "Certo. Lei 9.784/1999, art. 2º, parágrafo único, I e XIII." },
    { t: "e2-01", q: "O princípio da supremacia do interesse público autoriza um Conselho Regional de Enfermagem a renunciar à cobrança de anuidades em atraso quando entender conveniente, independentemente de lei.", g: false, e: "Errado. A renúncia de receita viola a indisponibilidade do interesse público; a Lei 9.784, art. 2º, p. ún., II, veda renúncia de poderes salvo autorização em lei, e a Lei 12.514/2011 reserva aos conselhos federais a definição de isenções e descontos." },
    { t: "e2-01", q: "Pelo princípio da impessoalidade, a publicidade institucional de um Conselho Regional de Enfermagem não pode conter nomes, símbolos ou imagens que caracterizem promoção pessoal de seus dirigentes.", g: true, e: "Certo. CF, art. 37, § 1º, aplicável às autarquias." },
    { t: "e2-01", q: "A publicidade é requisito de validade do ato administrativo, de modo que o ato não publicado é nulo.", g: false, e: "Errado. A publicidade é condição de eficácia, não de validade; o ato não publicado é válido, mas não produz efeitos externos (Lei 9.784, art. 2º, p. ún., V)." },
    { t: "e2-02", q: "A criação de uma nova câmara técnica na estrutura interna do Cofen configura hipótese de descentralização administrativa.", g: false, e: "Errado. Distribuição interna de competências entre órgãos da mesma pessoa jurídica é desconcentração. Descentralização pressupõe outra pessoa jurídica." },
    { t: "e2-02", q: "Nos termos da Constituição Federal, somente por lei específica poderá ser criada autarquia e autorizada a instituição de empresa pública, de sociedade de economia mista e de fundação.", g: true, e: "Certo. CF, art. 37, XIX. A autarquia é criada diretamente pela lei; as demais são autorizadas." },
    { t: "e2-02", q: "O Conselho Federal de Enfermagem é órgão integrante da estrutura do Ministério da Saúde, sem personalidade jurídica própria.", g: false, e: "Errado. A Lei 5.905/1973, art. 1º, constitui o Cofen e os Corens como autarquia, pessoa jurídica de direito público, vinculada (não subordinada) ao Ministério do Trabalho." },
    { t: "e2-02", q: "As sociedades de economia mista federais têm suas causas julgadas, em regra, pela Justiça Federal, por serem integrantes da Administração indireta da União.", g: false, e: "Errado. A regra do art. 109, I, da CF alcança a União, autarquias e empresas públicas federais, não as sociedades de economia mista, cujas causas vão à Justiça Estadual (Súmula 556 do STF)." },
    { t: "e2-02", q: "A relação entre o Ministério ao qual uma autarquia é vinculada e a autarquia é de tutela ou supervisão finalística, e não de subordinação hierárquica.", g: true, e: "Certo. Entre pessoas jurídicas distintas não há hierarquia; há controle finalístico (tutela), nos limites da lei." },
    { t: "e2-02", q: "A imunidade tributária recíproca não alcança as autarquias, aplicando-se exclusivamente à União, aos Estados, ao Distrito Federal e aos Municípios.", g: false, e: "Errado. CF, art. 150, § 2º: a vedação é extensiva às autarquias e fundações instituídas e mantidas pelo poder público, quanto ao patrimônio, renda e serviços vinculados às finalidades essenciais." },
    { t: "e2-03", q: "Competência, finalidade e forma são elementos sempre vinculados do ato administrativo, ainda que o ato seja discricionário.", g: true, e: "Certo. A discricionariedade recai apenas sobre motivo e objeto (mérito). Competência, finalidade e forma decorrem da lei." },
    { t: "e2-03", q: "A presunção de legitimidade dos atos administrativos é absoluta, não admitindo prova em contrário pelo administrado.", g: false, e: "Errado. A presunção é relativa (iuris tantum): apenas inverte o ônus da prova, podendo ser afastada." },
    { t: "e2-03", q: "Ao exonerar ocupante de cargo em comissão sob o fundamento de contenção de despesas, a autoridade vincula a validade do ato à veracidade desse motivo, ainda que a motivação fosse dispensável.", g: true, e: "Certo. Teoria dos motivos determinantes: declarado o motivo, o ato a ele se vincula; nomeação de outro no dia seguinte revela falsidade do motivo e nulidade." },
    { t: "e2-03", q: "O Poder Judiciário pode revogar ato administrativo discricionário praticado por autarquia federal quando o considerar inconveniente ao interesse público.", g: false, e: "Errado. O Judiciário controla apenas a legalidade e anula atos; a revogação por conveniência e oportunidade é privativa da Administração que praticou o ato." },
    { t: "e2-03", q: "Segundo a Lei n.º 9.784/1999, o direito da Administração de anular atos de que decorram efeitos favoráveis aos destinatários decai em cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.", g: true, e: "Certo. Lei 9.784/1999, art. 54, caput." },
    { t: "e2-03", q: "Ato administrativo praticado com desvio de finalidade pode ser convalidado pela própria Administração, desde que não acarrete lesão ao interesse público nem prejuízo a terceiros.", g: false, e: "Errado. Só se convalidam vícios sanáveis de competência (não exclusiva) e forma (não essencial). Desvio de finalidade é vício insanável e impõe anulação (Lei 9.784, arts. 53 e 55)." },
    { t: "e2-03", q: "A aposentadoria de servidor público, que depende de registro pelo Tribunal de Contas, é exemplo de ato administrativo complexo.", g: true, e: "Certo. Ato complexo resulta da fusão de vontades de órgãos distintos; o STF (Tema 445) fixou prazo de 5 anos para o TCU apreciar o ato, contado da chegada do processo ao tribunal." },
    { t: "e2-04", q: "A Lei n.º 9.784/1999 aplica-se ao processo administrativo no âmbito da Administração federal direta e indireta e também aos órgãos dos Poderes Legislativo e Judiciário da União, quando no desempenho de função administrativa.", g: true, e: "Certo. Lei 9.784/1999, art. 1º, caput e § 1º." },
    { t: "e2-04", q: "Um órgão administrativo somente pode delegar parte de sua competência a órgãos que lhe sejam hierarquicamente subordinados.", g: false, e: "Errado. O art. 12 admite delegação a órgãos ou titulares ainda que não hierarquicamente subordinados, quando conveniente por razões técnicas, sociais, econômicas, jurídicas ou territoriais." },
    { t: "e2-04", q: "A decisão de recursos administrativos e a edição de atos de caráter normativo não podem ser objeto de delegação.", g: true, e: "Certo. Lei 9.784/1999, art. 13, I a III (atos normativos, decisão de recursos e competência exclusiva)." },
    { t: "e2-04", q: "A intimação do interessado para comparecimento deve observar antecedência mínima de cinco dias úteis quanto à data designada.", g: false, e: "Errado. A antecedência mínima é de três dias úteis (Lei 9.784, art. 26, § 2º; art. 41)." },
    { t: "e2-04", q: "Salvo disposição legal específica, o prazo para interposição de recurso administrativo é de dez dias, contado da ciência ou divulgação oficial da decisão recorrida.", g: true, e: "Certo. Lei 9.784/1999, art. 59, caput." },
    { t: "e2-04", q: "O recurso administrativo previsto na Lei n.º 9.784/1999 tem, em regra, efeito suspensivo, impedindo a execução da decisão recorrida até o julgamento.", g: false, e: "Errado. Art. 61: salvo disposição legal em contrário, o recurso não tem efeito suspensivo; a autoridade pode concedê-lo de ofício ou a pedido." },
    { t: "e2-04", q: "Concluída a instrução, a Administração tem o prazo de até trinta dias para decidir, salvo prorrogação por igual período expressamente motivada.", g: true, e: "Certo. Lei 9.784/1999, art. 49." },
    { t: "e2-04", q: "Na revisão de processo administrativo de que resultou sanção, admite-se o agravamento da penalidade quando surgirem fatos novos que revelem maior gravidade da conduta.", g: false, e: "Errado. Art. 65, parágrafo único: da revisão não poderá resultar agravamento da sanção." },
    { t: "e2-05", q: "A Lei n.º 14.133/2021 aplica-se às licitações e contratações realizadas pelos Conselhos Regionais de Enfermagem, por se tratar de autarquias federais.", g: true, e: "Certo. Art. 1º: a lei alcança as Administrações diretas, autárquicas e fundacionais de todos os entes." },
    { t: "e2-05", q: "Na Lei n.º 14.133/2021, a fase de habilitação antecede, em regra, a fase de julgamento das propostas, podendo o edital prever a inversão.", g: false, e: "Errado. A regra é julgamento antes da habilitação (art. 17, IV e V); a habilitação pode antecedê-lo por ato motivado previsto no edital (§ 1º)." },
    { t: "e2-05", q: "O pregão é a modalidade obrigatória para a aquisição de bens e serviços comuns, não se aplicando, porém, à contratação de serviços técnicos especializados de natureza predominantemente intelectual.", g: true, e: "Certo. Lei 14.133/2021, art. 6º, XLI, e art. 29, parágrafo único." },
    { t: "e2-05", q: "A Lei n.º 14.133/2021 admite que o ente federativo, por regulamento, crie modalidades de licitação adicionais ou combine as modalidades legais, desde que motivadamente.", g: false, e: "Errado. Art. 28, § 2º: é vedada a criação de outras modalidades ou a combinação das previstas no caput." },
    { t: "e2-05", q: "É inexigível a licitação para a contratação de serviços técnicos especializados de natureza predominantemente intelectual com profissionais de notória especialização, inclusive para serviços de publicidade e divulgação.", g: false, e: "Errado. O art. 74, III, veda expressamente a inexigibilidade para serviços de publicidade e divulgação." },
    { t: "e2-05", q: "Na hipótese de contratação direta indevida ocorrida com dolo, fraude ou erro grosseiro, o contratado e o agente público responsável responderão solidariamente pelo dano causado ao erário.", g: true, e: "Certo. Lei 14.133/2021, art. 73." },
    { t: "e2-05", q: "Nas alterações unilaterais do contrato, o contratado é obrigado a aceitar acréscimos ou supressões de até cinquenta por cento do valor inicial atualizado, no caso de obras, serviços ou compras.", g: false, e: "Errado. O limite geral é de 25% para acréscimos ou supressões; 50% aplica-se apenas aos acréscimos em reforma de edifício ou de equipamento (art. 125)." },
    { t: "e2-05", q: "Os contratos de serviços e fornecimentos contínuos podem ser celebrados por até cinco anos e prorrogados sucessivamente, respeitada a vigência máxima decenal.", g: true, e: "Certo. Lei 14.133/2021, arts. 106 e 107." },
    { t: "e2-05", q: "A divulgação do contrato no Portal Nacional de Contratações Públicas é condição indispensável para a sua eficácia e deve ocorrer em até vinte dias úteis da assinatura, no caso de licitação.", g: true, e: "Certo. Lei 14.133/2021, art. 94, caput e inciso I (10 dias úteis na contratação direta)." },
    { t: "e2-06", q: "A investidura em emprego público de um Conselho Regional de Enfermagem depende de aprovação prévia em concurso público, ainda que o regime de pessoal seja o da CLT.", g: true, e: "Certo. CF, art. 37, II, exige concurso para cargo ou emprego público na Administração direta, autárquica e fundacional; Lei 5.905/1973, art. 19, fixa o regime celetista." },
    { t: "e2-06", q: "O prazo de validade do concurso público é de até dois anos, prorrogável uma vez por igual período, e o aprovado tem prioridade sobre novos concursados durante o prazo improrrogável previsto no edital.", g: true, e: "Certo. CF, art. 37, III e IV." },
    { t: "e2-06", q: "A estabilidade do servidor nomeado para cargo efetivo em virtude de concurso público é adquirida após dois anos de efetivo exercício.", g: false, e: "Errado. Desde a EC 19/1998, o prazo é de três anos de efetivo exercício, com avaliação especial de desempenho obrigatória (CF, art. 41, caput e § 4º)." },
    { t: "e2-07", q: "As pessoas jurídicas de direito privado prestadoras de serviços públicos respondem objetivamente pelos danos que seus agentes, nessa qualidade, causarem a terceiros, inclusive a não usuários do serviço.", g: true, e: "Certo. CF, art. 37, § 6º, e RE 591.874 (STF): a responsabilidade objetiva alcança usuários e não usuários." },
    { t: "e2-07", q: "O Estado responde pelos danos causados por seus agentes com base na teoria do risco integral, que não admite excludentes de responsabilidade.", g: false, e: "Errado. A regra é o risco administrativo, que admite excludentes (culpa exclusiva da vítima, força maior, fato de terceiro). O risco integral é excepcional (dano nuclear, por exemplo)." },
    { t: "e2-07", q: "Segundo o STF, a vítima de dano causado por agente público pode optar por ajuizar a ação indenizatória diretamente contra o agente, contra a pessoa jurídica ou contra ambos.", g: false, e: "Errado. Tema 940 (RE 1.027.633): a ação deve ser ajuizada contra a pessoa jurídica de direito público ou prestadora de serviço público; o agente responde apenas em regresso (dupla garantia)." },
    { t: "e2-07", q: "A culpa concorrente da vítima não exclui a responsabilidade civil do Estado, mas pode reduzir o valor da indenização.", g: true, e: "Certo. Só a culpa exclusiva da vítima rompe o nexo; a concorrente atenua (CC, art. 945)." }
  ],
  simulado: [
    { t: "e2-01", q: "De acordo com a Lei n.º 9.784/1999, nos processos administrativos é vedada a imposição de obrigações, restrições e sanções em medida superior àquelas estritamente necessárias ao atendimento do interesse público.", g: true, e: "Certo. Lei 9.784/1999, art. 2º, parágrafo único, VI (proporcionalidade)." },
    { t: "e2-02", q: "As fundações instituídas pelo poder público serão sempre pessoas jurídicas de direito privado, sendo vedada a criação de fundação pública com personalidade de direito público.", g: false, e: "Errado. Admite-se fundação pública de direito público (fundação autárquica) ou de direito privado, conforme a lei instituidora e as atividades desempenhadas (STF, RE 716.378, Tema 545)." },
    { t: "e2-03", q: "A revogação de ato administrativo produz efeitos retroativos, desfazendo-se as consequências já produzidas desde a sua edição.", g: false, e: "Errado. A revogação opera ex nunc, respeitados os direitos adquiridos (Lei 9.784, art. 53; Súmula 473 do STF). Efeitos retroativos são próprios da anulação." },
    { t: "e2-04", q: "Nos termos da Lei n.º 9.784/1999, o recurso administrativo tramitará por, no máximo, três instâncias administrativas, salvo disposição legal diversa.", g: true, e: "Certo. Lei 9.784/1999, art. 57." },
    { t: "e2-05", q: "A declaração de inidoneidade para licitar ou contratar impede o sancionado de licitar e contratar apenas no âmbito do ente federativo que aplicou a sanção, pelo prazo máximo de três anos.", g: false, e: "Errado. Essa descrição é do impedimento de licitar e contratar (art. 156, § 4º). A inidoneidade alcança todos os entes federativos, por prazo mínimo de 3 e máximo de 6 anos (art. 156, § 5º)." },
    { t: "e2-05", q: "Para fins de aferição dos limites de dispensa de licitação em razão do valor, deve ser considerado o somatório do que for despendido no exercício financeiro pela unidade gestora com objetos de mesma natureza.", g: true, e: "Certo. Lei 14.133/2021, art. 75, § 1º, I e II, que veda o fracionamento de despesas." },
    { t: "e2-06", q: "É vedada a acumulação remunerada de cargos públicos, salvo, havendo compatibilidade de horários, a de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas.", g: true, e: "Certo. CF, art. 37, XVI, alínea c." },
    { t: "e2-07", q: "Segundo o STF, a responsabilidade civil do Estado por morte de detento sob sua custódia é objetiva, por se tratar de omissão específica decorrente do dever constitucional de proteção.", g: true, e: "Certo. RE 841.526 (Tema 592): o Estado responde objetivamente pela morte de detento quando podia e devia evitar o dano, inclusive em caso de omissão." }
  ],
  discursiva: [
    {
      tema: "Dispensa e inexigibilidade de licitação na Lei 14.133/2021 e sua aplicação pelos conselhos de fiscalização profissional",
      comando: "Redija texto dissertativo, em 20 a 30 linhas, sobre a contratação direta na Lei n.º 14.133/2021, abordando: (1) a distinção conceitual entre dispensa e inexigibilidade e a natureza dos respectivos róis; (2) os requisitos do processo de contratação direta e a responsabilidade por contratação direta indevida; (3) a hipótese de inexigibilidade para contratação de serviços advocatícios e os cuidados exigidos de um Conselho Regional de Enfermagem.",
      padrao: [
        "Distinguir inexigibilidade (competição inviável, art. 74, rol exemplificativo, expressão em especial) de dispensa (competição viável mas afastada por lei, art. 75, rol taxativo), citando exemplos: fornecedor exclusivo, notória especialização, imóvel singular; baixo valor, emergência, licitação deserta ou fracassada.",
        "Indicar que a Lei 14.133 aplica-se aos conselhos por serem autarquias federais (art. 1º) e que a dispensa por valor exige observar o somatório anual por unidade gestora e por objetos de mesma natureza (art. 75, § 1º), vedado o fracionamento.",
        "Descrever o processo do art. 72: documento de formalização de demanda, estudo técnico preliminar quando cabível, estimativa de despesa, parecer jurídico, razão da escolha do contratado, justificativa de preço, autorização da autoridade e divulgação em sítio oficial; motivação obrigatória também pela Lei 9.784, art. 50, IV.",
        "Responsabilidade: contratação direta indevida com dolo, fraude ou erro grosseiro gera responsabilidade solidária do contratado e do agente pelo dano ao erário (art. 73); além de sanções da Lei 14.133 (arts. 155 e seguintes), improbidade (Lei 8.429, art. 10, VIII) e crime (CP, art. 337-E).",
        "Serviços advocatícios: art. 74, III, alínea e (patrocínio ou defesa de causas), exige natureza predominantemente intelectual e notória especialização (§ 3º), vedada a subcontratação (§ 4º) e a inexigibilidade para publicidade; o Coren, que possui procuradoria própria, deve demonstrar a singularidade do objeto e a inadequação do corpo jurídico interno, sob pena de nulidade e responsabilização dos dirigentes perante o TCU."
      ],
      dicas: "Introdução (3-4 linhas): licitação como regra constitucional (art. 37, XXI) e contratação direta como exceção. Um parágrafo por ponto do comando, sempre citando o artigo. Conclusão (2-3 linhas): contratação direta não dispensa processo, motivação e publicidade. Evite listar todas as hipóteses do art. 75; escolha três e explique."
    },
    {
      tema: "Responsabilidade civil do Estado por omissão e sua aplicação à atividade de fiscalização dos conselhos profissionais",
      comando: "Redija texto dissertativo, em 20 a 30 linhas, sobre a responsabilidade civil do Estado por conduta omissiva, abordando: (1) a teoria adotada pelo art. 37, § 6º, da CF e a posição do STF no Tema 592; (2) a distinção entre omissão genérica e omissão específica e suas consequências probatórias; (3) as excludentes e atenuantes; (4) um exemplo aplicado à omissão fiscalizatória de um Conselho Regional de Enfermagem.",
      padrao: [
        "Explicar que a CF adota o risco administrativo (responsabilidade objetiva com excludentes) e que a teoria do risco integral é excepcional; identificar os elementos conduta, dano e nexo e a ação regressiva subjetiva contra o agente (art. 37, § 6º; CC, art. 43).",
        "Apresentar a divergência doutrinária (Celso Antônio: omissão gera responsabilidade subjetiva pela faute du service) e a tese do STF no RE 841.526 (Tema 592): responsabilidade objetiva também na omissão quando o Estado tinha dever específico de agir e podia evitar o dano; mencionar o Tema 940 (ação contra a pessoa jurídica).",
        "Diferenciar omissão específica (dever concreto e individualizado de agir: custódia, internação, denúncia formal não apurada) de omissão genérica (dever geral de fiscalização e segurança), exigindo nesta a demonstração de que o serviço não funcionou, funcionou mal ou tardiamente, com previsibilidade e evitabilidade do dano.",
        "Excludentes: culpa exclusiva da vítima, fato exclusivo de terceiro, caso fortuito e força maior que rompam o nexo; atenuante: culpa concorrente (CC, art. 945); ressalvar que força maior não exclui quando o dano decorre de omissão específica anterior do Estado.",
        "Exemplo: um Coren que recebe denúncia formal e documentada de exercício ilegal da enfermagem em clínica e nada faz por meses incorre em omissão específica, respondendo objetivamente pelo dano ao paciente lesado; se a lesão ocorre em local nunca denunciado, trata-se de omissão genérica, dependente da prova de culpa do serviço; em ambos os casos, cabe regresso contra o fiscal ou dirigente que agiu com dolo ou culpa, e a prescrição da pretensão da vítima é quinquenal (Decreto 20.910/1932)."
      ],
      dicas: "Abra com o dispositivo constitucional e a teoria do risco administrativo. Dedique um parágrafo ao Tema 592, deixando claro que a divergência doutrinária existe mas a tese do STF prevalece em prova. No exemplo, mostre que você conhece a função fiscalizatória do Coren (Lei 5.905, art. 15, II). Feche relacionando a responsabilidade estatal ao princípio da eficiência e ao dever de fiscalizar."
    }
  ]
});

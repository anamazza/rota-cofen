ROTA.add({
  bloco: "B2",
  nome: "Raciocínio Lógico e Matemática",
  temas: [
    { id: "b2-01", nome: "Conjuntos numéricos e operações", edital: "19.2.2.2" },
    { id: "b2-02", nome: "Razão, proporção, porcentagem e regra de três simples e composta", edital: "19.2.2.2" },
    { id: "b2-03", nome: "Funções e equações de 1º e 2º graus", edital: "19.2.2.2" },
    { id: "b2-04", nome: "Progressões aritmética e geométrica", edital: "19.2.2.2" },
    { id: "b2-05", nome: "Análise combinatória: arranjos, combinações e permutações", edital: "19.2.2.2" },
    { id: "b2-06", nome: "Probabilidade", edital: "19.2.2.2" },
    { id: "b2-07", nome: "Estruturas lógicas: proposições, conectivos, tabela-verdade, negação e equivalências", edital: "19.2.2.2" },
    { id: "b2-08", nome: "Argumentos dedutivos e indutivos e diagramas lógicos", edital: "19.2.2.2" },
    { id: "b2-09", nome: "Raciocínio sequencial e espacial", edital: "19.2.2.2" },
    { id: "b2-10", nome: "Estatística básica: média, moda, mediana; gráficos e tabelas", edital: "19.2.2.2" },
    { id: "b2-11", nome: "Matemática financeira: juros simples e compostos, descontos e taxas", edital: "19.2.2.2" }
  ],
  resumos: [
    {
      id: "b2-01",
      tit: "Conjuntos numéricos e operações",
      sub: "N, Z, Q, I, R; operações com conjuntos; divisibilidade, MMC e MDC; frações e decimais",
      tags: "conjuntos numericos naturais inteiros racionais irracionais reais uniao intersecao diferença mmc mdc divisibilidade fracoes potencias raizes",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>Os conjuntos numéricos se encaixam: <b>N</b> (naturais: 0, 1, 2, ...) está dentro de <b>Z</b> (inteiros: ..., -2, -1, 0, 1, ...), que está dentro de <b>Q</b> (racionais: toda fração a/b com b diferente de 0, incluindo decimais exatos e dízimas periódicas), que junto com <b>I</b> (irracionais: raiz de 2, pi, dízimas não periódicas) forma <b>R</b> (reais). A banca cobra pertinência ('0,333... é racional?' sim), operações entre conjuntos (união, interseção, diferença, complementar) e problemas de contagem com diagramas.</p>
<h4>Classificação rápida</h4>
<div class="tbwrap"><table><tr><th>Número</th><th>Conjunto mais restrito</th><th>Por quê</th></tr>
<tr><td>7</td><td>N</td><td>Natural (também Z, Q, R)</td></tr>
<tr><td>-3</td><td>Z</td><td>Inteiro negativo</td></tr>
<tr><td>0,75</td><td>Q</td><td>= 3/4, decimal exato</td></tr>
<tr><td>0,666...</td><td>Q</td><td>Dízima periódica = 2/3</td></tr>
<tr><td>raiz de 9</td><td>N</td><td>= 3</td></tr>
<tr><td>raiz de 2</td><td>I</td><td>Dízima infinita não periódica</td></tr>
<tr><td>pi</td><td>I</td><td>3,14159... não periódica</td></tr>
<tr><td>-8/4</td><td>Z</td><td>= -2</td></tr>
</table></div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Toda dízima é irracional': ERRADO, dízimas periódicas são racionais (0,333... = 1/3). 'Todo número inteiro é natural': ERRADO (-1 é inteiro, não natural). 'Todo natural é racional': CERTO (7 = 7/1). 'Entre dois racionais há sempre outro racional': CERTO (a média deles). 'A soma de dois irracionais é sempre irracional': ERRADO (raiz de 2 + (-raiz de 2) = 0).</div>
<h4>Operações com conjuntos</h4>
<ul>
<li><b>União</b> (A U B): elementos de A ou de B. <b>Interseção</b> (A inter B): elementos comuns. <b>Diferença</b> (A - B): está em A e não em B. <b>Complementar</b>: tudo do universo que não está em A.</li>
<li>Fórmula da contagem: <b>n(A U B) = n(A) + n(B) - n(A inter B)</b>. Para três conjuntos: soma os três, subtrai as três interseções duas a duas, soma a interseção tripla.</li>
<li>Exemplo Cofen: numa auditoria de 100 prontuários, 60 têm anotação do enfermeiro, 50 têm anotação do técnico e 30 têm ambas. Com pelo menos uma anotação: 60 + 50 - 30 = <b>80</b>. Sem nenhuma: 100 - 80 = <b>20</b>. Só do enfermeiro: 60 - 30 = <b>30</b>.</li>
<li>Subconjuntos: um conjunto com n elementos tem <b>2 elevado a n</b> subconjuntos (incluindo o vazio e ele mesmo). Com 4 elementos: 16 subconjuntos.</li>
</ul>
<h4>Divisibilidade, MMC e MDC</h4>
<ul>
<li>Critérios: por <b>2</b> (par), <b>3</b> (soma dos algarismos múltipla de 3), <b>4</b> (dois últimos algarismos múltiplos de 4), <b>5</b> (termina em 0 ou 5), <b>6</b> (por 2 e por 3), <b>9</b> (soma dos algarismos múltipla de 9), <b>10</b> (termina em 0), <b>11</b> (soma alternada dos algarismos múltipla de 11).</li>
<li><b>Primo</b>: só tem dois divisores (1 e ele). 1 não é primo; 2 é o único primo par. Primos até 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.</li>
<li><b>MMC</b> (mínimo múltiplo comum): problemas de 'coincidir de novo' (eventos periódicos). Fiscalização a cada 12 dias e reunião a cada 18 dias: MMC(12, 18) = 36; coincidem a cada 36 dias.</li>
<li><b>MDC</b> (máximo divisor comum): problemas de 'dividir em partes iguais, as maiores possíveis'. Lotes de 48 e 72 processos em pastas iguais e cheias: MDC(48, 72) = 24 processos por pasta.</li>
<li>Relação: <b>MMC x MDC = produto dos dois números</b> (para dois números).</li>
<li>Número de divisores: fatore e multiplique os expoentes acrescidos de 1. 72 = 2 ao cubo x 3 ao quadrado: (3+1)(2+1) = 12 divisores.</li>
</ul>
<h4>Frações, decimais e potências</h4>
<ul>
<li>Dízima para fração: 0,333... = 3/9 = 1/3; 0,2727... = 27/99 = 3/11; 0,1666... = (16 - 1)/90 = 15/90 = 1/6.</li>
<li>Potências: a elevado a m vezes a elevado a n = a elevado a (m+n); (a elevado a m) elevado a n = a elevado a (mn); a elevado a 0 = 1; a elevado a -n = 1/(a elevado a n); 2 elevado a 10 = 1.024.</li>
<li>Raízes úteis sem calculadora: raiz de 144 = 12, raiz de 169 = 13, raiz de 196 = 14, raiz de 225 = 15, raiz de 256 = 16, raiz de 625 = 25, raiz cúbica de 27 = 3, raiz cúbica de 125 = 5.</li>
<li>Ordem das operações: parênteses, potências e raízes, multiplicação e divisão (da esquerda para a direita), adição e subtração.</li>
<li>Módulo: |x| é a distância até zero; |-5| = 5; |x| = 3 implica x = 3 ou x = -3.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Ao calcular 'quantos não estão em nenhum dos dois grupos', a banca omite o total do universo ou o fornece de modo indireto. Monte sempre o diagrama começando pela interseção. Em MMC/MDC, se o problema diz 'coincidem hoje; quando coincidirão de novo?' é MMC; se diz 'o maior tamanho possível de grupos iguais' é MDC.</div>
`
    },
    {
      id: "b2-02",
      tit: "Razão, proporção, porcentagem e regra de três",
      sub: "Grandezas direta e inversamente proporcionais, divisão proporcional, aumentos e descontos sucessivos",
      tags: "razao proporcao porcentagem regra de tres simples composta grandezas diretamente inversamente proporcionais divisao proporcional aumento desconto sucessivo",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Razão</b> é o quociente entre duas grandezas (a/b). <b>Proporção</b> é a igualdade entre razões (a/b = c/d), em que o produto dos meios é igual ao produto dos extremos (ad = bc). <b>Porcentagem</b> é razão de denominador 100: 25% = 25/100 = 0,25 = 1/4. <b>Regra de três</b> resolve proporções entre grandezas: se são <b>diretamente</b> proporcionais, multiplica-se em cruz; se <b>inversamente</b>, inverte-se uma das razões antes.</p>
<h4>Porcentagem: as contas que caem</h4>
<div class="tbwrap"><table><tr><th>Operação</th><th>Fator</th><th>Exemplo</th></tr>
<tr><td>Aumento de p%</td><td>x (1 + p/100)</td><td>Anuidade de R$ 500 com aumento de 8%: 500 x 1,08 = R$ 540</td></tr>
<tr><td>Desconto de p%</td><td>x (1 - p/100)</td><td>R$ 540 com 15% de desconto: 540 x 0,85 = R$ 459</td></tr>
<tr><td>Aumentos sucessivos</td><td>Multiplicar os fatores</td><td>10% e depois 20%: 1,10 x 1,20 = 1,32 (aumento de 32%, não 30%)</td></tr>
<tr><td>Aumento seguido de desconto igual</td><td>Nunca volta ao valor original</td><td>+20% e -20%: 1,2 x 0,8 = 0,96 (perda de 4%)</td></tr>
<tr><td>Variação percentual</td><td>(final - inicial) / inicial</td><td>De 2.000 para 2.300 inscritos: 300/2.000 = 15%</td></tr>
<tr><td>Quanto por cento A é de B</td><td>A/B x 100</td><td>R$ 120 de R$ 480: 120/480 = 1/4 = 25%</td></tr>
<tr><td>Valor antes do aumento</td><td>final / fator</td><td>Anuidade passou a R$ 660 após +10%: 660/1,1 = R$ 600</td></tr>
<tr><td>Porcentagem de porcentagem</td><td>Multiplicar</td><td>30% de 40% = 0,3 x 0,4 = 0,12 = 12%</td></tr>
</table></div>
<p>Frações equivalentes a porcentagens (decore): 1/2 = 50%, 1/3 = 33,3%, 1/4 = 25%, 1/5 = 20%, 1/8 = 12,5%, 2/5 = 40%, 3/4 = 75%, 1/20 = 5%, 1/40 = 2,5%.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Um aumento de 50% seguido de um desconto de 50% retorna ao valor inicial': ERRADO (1,5 x 0,5 = 0,75; perda de 25%). 'Se a inadimplência passou de 20% para 30%, cresceu 10%': cuidado, cresceu 10 <b>pontos percentuais</b>, mas <b>50%</b> em termos relativos (10/20). A banca explora a diferença entre pontos percentuais e variação percentual.</div>
<h4>Regra de três simples</h4>
<ul>
<li><b>Direta</b>: quando uma grandeza aumenta, a outra aumenta na mesma proporção. 3 fiscais lavram 45 autos por semana; 5 fiscais lavram quantos? 3/5 = 45/x; x = 5 x 45 / 3 = <b>75</b>.</li>
<li><b>Inversa</b>: quando uma aumenta, a outra diminui. 4 servidores digitalizam um arquivo em 18 dias; 6 servidores levam quantos? Inverte: 4 x 18 = 6 x d; d = 72/6 = <b>12 dias</b>.</li>
<li>Teste de direção: pergunte 'mais X exige mais Y ou menos Y?'. Velocidade e tempo: inversa. Trabalhadores e tempo: inversa. Trabalhadores e produção: direta. Preço e quantidade (com orçamento fixo): inversa.</li>
</ul>
<h4>Regra de três composta</h4>
<p>Isole a grandeza procurada; compare cada outra grandeza com ela, uma a uma, decidindo se é direta ou inversa; monte a proporção multiplicando as razões (invertendo as inversas).</p>
<p>Exemplo: 6 fiscais vistoriam 90 estabelecimentos em 10 dias. Quantos dias 9 fiscais levam para vistoriar 135 estabelecimentos? Dias x fiscais: inversa (mais fiscais, menos dias). Dias x estabelecimentos: direta. Então 10/x = (9/6) x (90/135). 9/6 = 3/2; 90/135 = 2/3; produto = 1. Logo x = <b>10 dias</b>.</p>
<p>Outro: 8 impressoras produzem 4.000 páginas em 5 horas. 12 impressoras em 3 horas produzem quantas páginas? Páginas x impressoras: direta; páginas x horas: direta. 4.000/x = (8/12) x (5/3) = 40/36 = 10/9; x = 4.000 x 9 / 10 = <b>3.600 páginas</b>.</p>
<h4>Divisão proporcional</h4>
<ul>
<li><b>Direta</b>: dividir R$ 9.000 entre três Corens na proporção 2 : 3 : 4. Soma das partes = 9; cada parte vale 1.000; recebem 2.000, 3.000 e 4.000.</li>
<li><b>Inversa</b>: dividir 22 processos entre dois analistas inversamente proporcional a 2 e 3 (quem tem mais carga recebe menos). Inverter: 1/2 e 1/3 = 3/6 e 2/6, ou seja, proporção 3 : 2. 22/5 = 4,4; recebem 13,2 e 8,8 (se exigir inteiros, o enunciado ajusta os números).</li>
<li>Propriedade das proporções: se a/b = c/d, então (a + c)/(b + d) = a/b. Útil para 'a soma das partes é S'.</li>
</ul>
<h4>Escala e razão em problemas de prova</h4>
<p>Escala 1 : 50.000 significa que 1 cm no mapa equivale a 50.000 cm = 500 m reais. Densidade, velocidade média e consumo são razões: velocidade média = distância total / tempo total (não a média das velocidades).</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Em regra de três composta, o erro típico é tratar como direta uma grandeza inversa (dias x trabalhadores). Outro erro: em 'porcentagem de desconto', aplicar o desconto sobre o valor já descontado quando o problema diz 'sobre o valor original' (e vice-versa). Leia a base do percentual.</div>
`
    },
    {
      id: "b2-03",
      tit: "Funções e equações de 1º e 2º graus",
      sub: "Reta, raiz, sinal; parábola, Bhaskara, soma e produto, vértice, máximo e mínimo",
      tags: "funcao equacao primeiro grau segundo grau afim quadratica bhaskara delta raizes vertice maximo minimo coeficiente angular sistema",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>A <b>função de 1º grau</b> (afim) é f(x) = ax + b: gráfico é uma reta; <b>a</b> é a inclinação (a > 0 crescente, a < 0 decrescente) e <b>b</b> é onde a reta corta o eixo y. A <b>raiz</b> (zero) é x = -b/a. A <b>função de 2º grau</b> é f(x) = ax² + bx + c (a diferente de 0): gráfico é uma parábola (concavidade para cima se a > 0, para baixo se a < 0); raízes por Bhaskara ou por soma e produto; vértice em x = -b/(2a).</p>
<h4>Equação de 1º grau</h4>
<p>Isole a incógnita. Exemplo: um Coren cobra anuidade fixa de R$ 480 mais R$ 15 por certidão emitida; um profissional pagou R$ 615. Quantas certidões? 480 + 15c = 615; 15c = 135; c = <b>9</b>.</p>
<p>Sistemas 2 x 2: resolver por substituição ou adição. Exemplo: numa reunião havia 40 pessoas entre enfermeiros (e) e técnicos (t); o número de enfermeiros é o triplo do de técnicos. e + t = 40 e e = 3t; 3t + t = 40; t = 10, e = <b>30</b>.</p>
<h4>Função afim: leitura do gráfico</h4>
<div class="tbwrap"><table><tr><th>Elemento</th><th>Como obter</th><th>Exemplo f(x) = -2x + 8</th></tr>
<tr><td>Coeficiente angular a</td><td>Variação de y / variação de x entre dois pontos</td><td>a = -2 (decrescente)</td></tr>
<tr><td>Coeficiente linear b</td><td>f(0)</td><td>b = 8 (corta o eixo y em 8)</td></tr>
<tr><td>Raiz</td><td>-b/a</td><td>x = 4</td></tr>
<tr><td>Sinal</td><td>f(x) > 0 de um lado da raiz; < 0 do outro</td><td>f(x) > 0 para x < 4; f(x) < 0 para x > 4</td></tr>
<tr><td>Reta por dois pontos</td><td>a = (y2 - y1)/(x2 - x1); depois b</td><td>Pontos (1, 6) e (3, 2): a = -4/2 = -2; 6 = -2(1) + b; b = 8</td></tr>
</table></div>
<p>Aplicação típica: custo de digitalização C(p) = 200 + 0,5p (p páginas). Para orçamento de R$ 1.200: 200 + 0,5p = 1.200; p = <b>2.000 páginas</b>. Com 1.000 páginas, custo médio por página = 700/1.000 = R$ 0,70.</p>
<h4>Equação de 2º grau: ax² + bx + c = 0</h4>
<ul>
<li><b>Delta</b>: D = b² - 4ac. D > 0: duas raízes reais distintas; D = 0: uma raiz dupla; D < 0: nenhuma raiz real.</li>
<li><b>Bhaskara</b>: x = (-b mais ou menos raiz de D) / (2a).</li>
<li><b>Soma e produto</b>: soma das raízes = -b/a; produto = c/a. Para x² - 7x + 12 = 0: soma 7, produto 12: raízes <b>3 e 4</b>. Para x² + 2x - 15 = 0: soma -2, produto -15: raízes <b>3 e -5</b>.</li>
<li><b>Incompletas</b>: x² - 25 = 0 implica x = mais ou menos 5; x² - 6x = 0 implica x(x - 6) = 0, raízes 0 e 6.</li>
<li>Exemplo: 2x² - 8x + 6 = 0. Divida por 2: x² - 4x + 3 = 0. Soma 4, produto 3: raízes <b>1 e 3</b>. Conferindo por Bhaskara: D = 16 - 12 = 4; x = (4 mais ou menos 2)/2 = 3 ou 1.</li>
</ul>
<h4>Função quadrática: vértice, máximo e mínimo</h4>
<ul>
<li>Vértice: x_v = -b/(2a); y_v = -D/(4a) (ou calcule f(x_v)). Se a > 0 o vértice é <b>mínimo</b>; se a < 0, <b>máximo</b>.</li>
<li>O x do vértice é a média das raízes.</li>
<li>Exemplo: a receita de um evento do Coren em função do preço p da inscrição é R(p) = -2p² + 200p. Preço que maximiza: p = -200/(2 x (-2)) = <b>50</b>. Receita máxima: R(50) = -2(2.500) + 10.000 = <b>R$ 5.000</b>. Raízes: p = 0 e p = 100 (receita zero).</li>
<li>Sinal: entre as raízes a função tem sinal contrário ao de a; fora delas, o mesmo sinal de a. Para -2p² + 200p > 0: 0 < p < 100.</li>
<li>Interseção com o eixo y: f(0) = c.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Se D < 0, a equação não tem solução': ERRADO como afirmação geral; não tem solução <b>real</b> (tem soluções complexas). 'O vértice de f(x) = x² - 6x + 5 é ponto de máximo': ERRADO (a = 1 > 0, é mínimo; vértice (3, -4)). 'A função f(x) = 3 - x é crescente': ERRADO (a = -1). Para parábola com a < 0 e D < 0, a função é sempre negativa (nunca toca o eixo x).</div>
<h4>Inequações</h4>
<p>1º grau: resolve como equação, mas ao multiplicar ou dividir por número negativo <b>inverte-se</b> o sinal. -3x + 12 > 0 implica -3x > -12 implica x < 4. 2º grau: estude o sinal pela concavidade e pelas raízes. x² - 5x + 6 < 0 (raízes 2 e 3, a > 0): negativa entre as raízes: 2 < x < 3.</p>
`
    },
    {
      id: "b2-04",
      tit: "Progressões aritmética e geométrica",
      sub: "Termo geral, soma dos termos, propriedades e aplicações",
      tags: "progressao aritmetica geometrica pa pg razao termo geral soma dos termos media aritmetica geometrica sequencia",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>PA</b>: cada termo é o anterior <b>somado</b> a uma razão r constante (2, 5, 8, 11: r = 3). <b>PG</b>: cada termo é o anterior <b>multiplicado</b> por uma razão q constante (2, 6, 18, 54: q = 3). Fórmulas essenciais: PA: a_n = a_1 + (n - 1)r e S_n = (a_1 + a_n) x n / 2. PG: a_n = a_1 x q elevado a (n - 1) e S_n = a_1 (q elevado a n - 1) / (q - 1); soma infinita (|q| < 1): S = a_1 / (1 - q).</p>
<h4>Progressão aritmética</h4>
<div class="tbwrap"><table><tr><th>Fórmula</th><th>Expressão</th><th>Exemplo</th></tr>
<tr><td>Termo geral</td><td>a_n = a_1 + (n - 1) r</td><td>PA (7, 11, 15, ...): a_20 = 7 + 19 x 4 = 83</td></tr>
<tr><td>Termo a partir de outro</td><td>a_n = a_k + (n - k) r</td><td>a_5 = 20, r = 3: a_12 = 20 + 7 x 3 = 41</td></tr>
<tr><td>Soma dos n primeiros</td><td>S_n = (a_1 + a_n) n / 2</td><td>1 + 2 + ... + 100 = (1 + 100) x 100 / 2 = 5.050</td></tr>
<tr><td>Termo médio</td><td>Cada termo é a média dos vizinhos</td><td>(a, b, c) em PA: b = (a + c)/2</td></tr>
<tr><td>Três termos</td><td>Use (x - r, x, x + r)</td><td>Soma 36: 3x = 36, x = 12</td></tr>
<tr><td>Quantidade de termos</td><td>n = (a_n - a_1)/r + 1</td><td>Múltiplos de 7 entre 10 e 100: de 14 a 98: (98 - 14)/7 + 1 = 13</td></tr>
</table></div>
<p>Classificação: crescente (r > 0), decrescente (r < 0), constante (r = 0). Propriedade: a soma de termos equidistantes dos extremos é constante (a_1 + a_n = a_2 + a_(n-1)).</p>
<p>Exemplo Cofen: um Coren tinha 4.000 inscritos em 2016 e cresce 350 inscritos por ano. Em 2026 (11º termo): a_11 = 4.000 + 10 x 350 = <b>7.500</b>. Total de anuidades-ano pagas no período (soma dos 11 termos): (4.000 + 7.500) x 11 / 2 = 11.500 x 5,5 = <b>63.250</b>.</p>
<h4>Progressão geométrica</h4>
<div class="tbwrap"><table><tr><th>Fórmula</th><th>Expressão</th><th>Exemplo</th></tr>
<tr><td>Termo geral</td><td>a_n = a_1 q elevado a (n - 1)</td><td>PG (3, 6, 12, ...): a_8 = 3 x 2 elevado a 7 = 3 x 128 = 384</td></tr>
<tr><td>Soma finita</td><td>S_n = a_1 (q elevado a n - 1)/(q - 1)</td><td>1 + 2 + 4 + ... + 2 elevado a 9 (10 termos) = (2 elevado a 10 - 1)/(2 - 1) = 1.023</td></tr>
<tr><td>Soma infinita (|q| < 1)</td><td>S = a_1 / (1 - q)</td><td>1 + 1/2 + 1/4 + ... = 1/(1 - 1/2) = 2</td></tr>
<tr><td>Termo médio</td><td>b² = a c</td><td>(2, b, 32): b² = 64, b = 8 (ou -8)</td></tr>
<tr><td>Produto de termos equidistantes</td><td>Constante</td><td>a_1 a_n = a_2 a_(n-1)</td></tr>
</table></div>
<p>Classificação: crescente (a_1 > 0 e q > 1, ou a_1 < 0 e 0 < q < 1), decrescente, constante (q = 1), alternante (q < 0).</p>
<p>Exemplo: uma campanha de regularização dobra o número de adesões a cada semana, começando com 25. Na 6ª semana: 25 x 2 elevado a 5 = 25 x 32 = <b>800</b>. Total nas 6 semanas: 25 (2 elevado a 6 - 1)/(2 - 1) = 25 x 63 = <b>1.575</b>.</p>
<h4>PA x PG no cotidiano financeiro</h4>
<p><b>Juros simples</b> geram montantes em <b>PA</b> (soma fixa a cada período); <b>juros compostos</b> geram montantes em <b>PG</b> (fator fixo a cada período). Crescimento percentual constante (reajuste de 5% ao ano) é PG de razão 1,05; crescimento em valor constante (R$ 20 por ano) é PA.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Na PA (5, 9, 13, ...), o 10º termo é 45': a_10 = 5 + 9 x 4 = 41. ERRADO. O erro clássico é usar n em vez de (n - 1). 'A soma dos 20 primeiros termos de uma PA com a_1 = 2 e a_20 = 40 é 420': (2 + 40) x 20 / 2 = 420. CERTO. 'Uma PG de razão 1/2 tem soma infinita apenas se a_1 for positivo': ERRADO, a convergência depende só de |q| < 1.</div>
<h4>Sequências que não são PA nem PG</h4>
<p>A banca também apresenta sequências com padrão misto (ver raciocínio sequencial): quadrados (1, 4, 9, 16), triangulares (1, 3, 6, 10), Fibonacci (1, 1, 2, 3, 5, 8), diferenças em PA (2, 3, 5, 8, 12: diferenças 1, 2, 3, 4). Teste primeiro as diferenças; se não forem constantes, teste as razões; se não, as diferenças das diferenças.</p>
`
    },
    {
      id: "b2-05",
      tit: "Análise combinatória",
      sub: "Princípio multiplicativo, permutações, arranjos e combinações",
      tags: "analise combinatoria principio fundamental contagem permutacao arranjo combinacao fatorial anagrama comissao",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>Toda contagem parte do <b>princípio fundamental</b>: se uma escolha tem m possibilidades e outra, independente, tem n, o total é m x n. <b>Permutação</b>: ordenar todos os elementos (n!). <b>Arranjo</b>: escolher k de n <b>com ordem</b> (A(n,k) = n!/(n-k)!). <b>Combinação</b>: escolher k de n <b>sem ordem</b> (C(n,k) = n!/(k!(n-k)!)). A pergunta-chave: <b>a ordem importa?</b> Se trocar a ordem gera um resultado diferente (senha, pódio, cargos distintos), é arranjo; se não (comissão, grupo, mão de cartas), é combinação.</p>
<h4>Fatorial</h4>
<p>n! = n x (n-1) x ... x 1. 0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5.040, 8! = 40.320. Simplifique sempre antes de multiplicar: 8!/6! = 8 x 7 = 56.</p>
<h4>Princípio multiplicativo</h4>
<ul>
<li>Senha de 4 dígitos (0 a 9) sem repetição: 10 x 9 x 8 x 7 = <b>5.040</b>. Com repetição: 10 elevado a 4 = <b>10.000</b>.</li>
<li>Placa de registro profissional com 1 letra (26) seguida de 3 algarismos: 26 x 10 x 10 x 10 = <b>26.000</b>.</li>
<li>Caminhos: de Brasília a Goiânia há 3 rotas e de Goiânia a Anápolis, 2: 3 x 2 = 6 caminhos; ida e volta sem repetir rota: 6 x 2 x 1 = 12.</li>
<li>Princípio aditivo: eventos mutuamente exclusivos somam ('ou'). Números de 3 algarismos pares <b>ou</b> terminados em 5: contar separadamente e somar.</li>
</ul>
<h4>Permutações</h4>
<div class="tbwrap"><table><tr><th>Tipo</th><th>Fórmula</th><th>Exemplo</th></tr>
<tr><td>Simples</td><td>P_n = n!</td><td>Ordenar 5 processos na pauta: 5! = 120</td></tr>
<tr><td>Com repetição</td><td>n! / (a! b! ...)</td><td>Anagramas de COFEN: 5! = 120 (sem letras repetidas). Anagramas de ARARA: 5!/(3! 2!) = 120/12 = 10</td></tr>
<tr><td>Circular</td><td>(n - 1)!</td><td>5 conselheiros em mesa redonda: 4! = 24</td></tr>
<tr><td>Com elementos juntos</td><td>Trate o bloco como um elemento e permute dentro dele</td><td>5 pessoas em fila, A e B juntas: 4! x 2! = 48</td></tr>
<tr><td>Com restrição de posição</td><td>Fixe a posição restrita primeiro</td><td>Anagramas de COFEN começados por vogal: 2 x 4! = 48</td></tr>
</table></div>
<h4>Arranjos (ordem importa)</h4>
<p>A(n, k) = n!/(n - k)! = n x (n-1) x ... (k fatores).</p>
<ul>
<li>Escolher presidente, secretário e tesoureiro entre 9 conselheiros: A(9, 3) = 9 x 8 x 7 = <b>504</b>.</li>
<li>Pódio (1º, 2º, 3º) entre 8 candidatos: 8 x 7 x 6 = <b>336</b>.</li>
<li>Números de 3 algarismos distintos com 1 a 6: 6 x 5 x 4 = <b>120</b>.</li>
</ul>
<h4>Combinações (ordem não importa)</h4>
<p>C(n, k) = n!/(k!(n-k)!). Propriedades: C(n, k) = C(n, n-k); C(n, 0) = C(n, n) = 1; C(n, 1) = n. Valores úteis: C(5,2) = 10, C(6,2) = 15, C(6,3) = 20, C(7,2) = 21, C(7,3) = 35, C(8,2) = 28, C(8,3) = 56, C(9,2) = 36, C(9,3) = 84, C(10,2) = 45, C(10,3) = 120, C(10,4) = 210.</p>
<ul>
<li>Comissão de 3 entre 9 conselheiros: C(9, 3) = 9 x 8 x 7 / 6 = <b>84</b> (compare com os 504 arranjos: dividiu-se por 3! = 6).</li>
<li>Comissão de 2 enfermeiros e 1 técnico, entre 6 enfermeiros e 4 técnicos: C(6, 2) x C(4, 1) = 15 x 4 = <b>60</b>.</li>
<li>Comissão de 4 entre 10 pessoas, com pelo menos uma mulher (há 3 mulheres): total C(10, 4) = 210 menos as sem mulheres C(7, 4) = 35: <b>175</b>.</li>
<li>Apertos de mão entre 12 pessoas: C(12, 2) = 66. Segmentos definidos por 8 pontos (sem 3 alinhados): C(8, 2) = 28. Triângulos com esses 8 pontos: C(8, 3) = 56.</li>
<li>Diagonais de polígono de n lados: n(n - 3)/2. Hexágono: 9.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Cargos <b>distintos</b> (presidente, vice) = arranjo; cargos <b>iguais</b> (três membros de comissão) = combinação. 'O número de comissões de 3 membros escolhidos entre 9 conselheiros é 504': ERRADO (504 é o arranjo; comissões são 84). 'Pelo menos um' = total menos 'nenhum'. 'Exatamente um' = escolher o um x escolher os demais.</div>
<h4>Roteiro de resolução</h4>
<ol>
<li>Há etapas sucessivas? Multiplique (princípio multiplicativo).</li>
<li>Há casos excludentes ('ou')? Some.</li>
<li>Estou escolhendo um subconjunto? Ordem importa? Sim: arranjo. Não: combinação.</li>
<li>Estou ordenando todos? Permutação (atenção a repetidos e a elementos que devem ficar juntos).</li>
<li>'Pelo menos' / 'no máximo': use o complementar.</li>
</ol>
`
    },
    {
      id: "b2-06",
      tit: "Probabilidade",
      sub: "Espaço amostral, eventos, regra da soma e do produto, condicional e complementar",
      tags: "probabilidade espaco amostral evento complementar uniao intersecao condicional independentes dados moedas baralho binomial",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>P(E) = <b>casos favoráveis / casos possíveis</b>, com 0 <= P <= 1. Complementar: P(não E) = 1 - P(E). União: P(A ou B) = P(A) + P(B) - P(A e B) (se mutuamente exclusivos, a interseção é zero). Interseção de independentes: P(A e B) = P(A) x P(B). Condicional: P(A | B) = P(A e B) / P(B), ou seja, reduza o espaço amostral a B.</p>
<h4>Espaços amostrais clássicos</h4>
<div class="tbwrap"><table><tr><th>Experimento</th><th>Casos possíveis</th><th>Exemplos de probabilidade</th></tr>
<tr><td>Moeda</td><td>2</td><td>Cara: 1/2. Duas moedas: 4 casos; duas caras: 1/4; pelo menos uma cara: 3/4</td></tr>
<tr><td>Dado</td><td>6</td><td>Par: 3/6 = 1/2; maior que 4: 2/6 = 1/3; primo (2, 3, 5): 1/2</td></tr>
<tr><td>Dois dados</td><td>36</td><td>Soma 7: 6/36 = 1/6; soma 2: 1/36; soma 12: 1/36; soma 8: 5/36; iguais: 6/36 = 1/6</td></tr>
<tr><td>Baralho (52)</td><td>52</td><td>Ás: 4/52 = 1/13; copas: 13/52 = 1/4; figura (J, Q, K): 12/52 = 3/13</td></tr>
<tr><td>Três moedas</td><td>8</td><td>Exatamente duas caras: 3/8; nenhuma cara: 1/8</td></tr>
</table></div>
<h4>Regras</h4>
<ul>
<li><b>Soma ('ou')</b>: P(A U B) = P(A) + P(B) - P(A inter B). Dado: par ou maior que 4 = {2, 4, 6} U {5, 6} = {2, 4, 5, 6}: 4/6 = 2/3. Pela fórmula: 3/6 + 2/6 - 1/6 = 4/6.</li>
<li><b>Produto ('e', independentes)</b>: P(A inter B) = P(A) P(B). Duas vezes seis em dois dados: 1/6 x 1/6 = 1/36.</li>
<li><b>Sem reposição</b>: as probabilidades mudam a cada retirada. Urna com 5 bolas vermelhas e 3 azuis; duas vermelhas sem reposição: 5/8 x 4/7 = 20/56 = 5/14. Com reposição: 5/8 x 5/8 = 25/64.</li>
<li><b>Condicional</b>: P(A | B) = P(A inter B) / P(B). Em 200 inscritos, 120 são enfermeiros e, destes, 90 estão adimplentes; a probabilidade de um inscrito ser adimplente <b>dado que</b> é enfermeiro: 90/120 = 3/4 (o espaço amostral vira 120).</li>
<li><b>Complementar</b>: 'pelo menos um' = 1 - P(nenhum). Três fiscalizações independentes, cada uma com 20% de chance de encontrar irregularidade; pelo menos uma irregularidade: 1 - 0,8 elevado a 3 = 1 - 0,512 = <b>0,488 = 48,8%</b>.</li>
</ul>
<h4>Exemplo Cofen passo a passo</h4>
<p>Uma caixa tem 10 processos: 4 de enfermeiros, 6 de técnicos. Retiram-se 2 ao acaso, sem reposição.</p>
<ul>
<li>Ambos de enfermeiros: 4/10 x 3/9 = 12/90 = <b>2/15</b>. Por combinação: C(4,2)/C(10,2) = 6/45 = 2/15.</li>
<li>Um de cada: (4/10 x 6/9) + (6/10 x 4/9) = 24/90 + 24/90 = 48/90 = <b>8/15</b>.</li>
<li>Pelo menos um de técnico: 1 - 2/15 = <b>13/15</b>.</li>
</ul>
<h4>Probabilidade com porcentagens e tabelas</h4>
<p>Num Coren, 60% dos inscritos são técnicos e 40% enfermeiros; 10% dos técnicos e 5% dos enfermeiros estão inadimplentes. Inadimplência geral: 0,6 x 0,10 + 0,4 x 0,05 = 0,06 + 0,02 = <b>8%</b>. Probabilidade de um inadimplente ser técnico: 0,06/0,08 = <b>75%</b> (Bayes em forma de tabela).</p>
<h4>Eventos independentes x mutuamente exclusivos</h4>
<p><b>Mutuamente exclusivos</b>: não podem ocorrer juntos (interseção vazia; P(A ou B) = P(A) + P(B)). <b>Independentes</b>: a ocorrência de um não altera a probabilidade do outro (P(A e B) = P(A) P(B)). Dois eventos com probabilidade positiva que são mutuamente exclusivos <b>não</b> são independentes.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Ao lançar dois dados, a probabilidade de a soma ser 7 é a mesma de ser 2': ERRADO (6/36 x 1/36). 'Se P(A) = 0,3 e P(B) = 0,5, então P(A ou B) = 0,8': só se forem mutuamente exclusivos; sem essa informação, o item está ERRADO (falta subtrair a interseção). 'A probabilidade de pelo menos uma cara em três lançamentos é 3/8': ERRADO (é 7/8). 'Depois de cinco caras seguidas, coroa é mais provável': ERRADO (lançamentos independentes).</div>
<h4>Odds e frequência</h4>
<p>Probabilidade pode ser expressa como fração, decimal ou porcentagem: 3/8 = 0,375 = 37,5%. Frequência relativa (estatística) aproxima a probabilidade quando o número de repetições é grande (lei dos grandes números).</p>
`
    },
    {
      id: "b2-07",
      tit: "Estruturas lógicas: proposições, conectivos, tabela-verdade, negação e equivalências",
      sub: "Proposição simples e composta, conjunção, disjunção, condicional, bicondicional, tautologia e as negações que caem",
      tags: "logica proposicao conectivo tabela verdade conjuncao disjuncao condicional bicondicional negacao equivalencia tautologia contradicao de morgan contrapositiva",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Proposição</b> é uma sentença declarativa que pode ser classificada como verdadeira (V) ou falsa (F), nunca ambas. Não são proposições: perguntas, ordens, exclamações, sentenças abertas ('x > 3', 'ele é fiscal') e paradoxos. Os <b>conectivos</b> ligam proposições: e (conjunção), ou (disjunção), ou... ou (disjunção exclusiva), se... então (condicional), se e somente se (bicondicional), além da negação (não). A prova pede o valor lógico de uma composta, a <b>negação</b> correta de uma frase e a <b>equivalência</b> entre duas frases.</p>
<h4>Tabela-verdade dos conectivos</h4>
<div class="tbwrap"><table><tr><th>p</th><th>q</th><th>p e q</th><th>p ou q</th><th>p ou-exclusivo q</th><th>p -> q</th><th>p <-> q</th></tr>
<tr><td>V</td><td>V</td><td>V</td><td>V</td><td>F</td><td>V</td><td>V</td></tr>
<tr><td>V</td><td>F</td><td>F</td><td>V</td><td>V</td><td><b>F</b></td><td>F</td></tr>
<tr><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td><td>V</td><td>F</td></tr>
<tr><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>V</td><td>V</td></tr>
</table></div>
<ul>
<li><b>Conjunção (e)</b>: só V quando ambas V.</li>
<li><b>Disjunção (ou)</b>: só F quando ambas F.</li>
<li><b>Disjunção exclusiva (ou... ou)</b>: V quando valores diferentes.</li>
<li><b>Condicional (se p então q)</b>: só F quando p é V e q é F ('V -> F é F'). p é o antecedente (condição suficiente); q é o consequente (condição necessária). Quando o antecedente é falso, a condicional é verdadeira (vacuamente).</li>
<li><b>Bicondicional</b>: V quando valores iguais.</li>
<li>Número de linhas da tabela: 2 elevado a n para n proposições simples (3 proposições: 8 linhas).</li>
</ul>
<h4>Negações (o que mais cai)</h4>
<div class="tbwrap"><table><tr><th>Proposição</th><th>Negação correta</th><th>Exemplo</th></tr>
<tr><td>p e q</td><td>não p <b>ou</b> não q (De Morgan)</td><td>'Ana é enfermeira e paga anuidade' nega-se 'Ana não é enfermeira ou não paga anuidade'</td></tr>
<tr><td>p ou q</td><td>não p <b>e</b> não q (De Morgan)</td><td>'O fiscal autuou ou notificou' nega-se 'não autuou e não notificou'</td></tr>
<tr><td>p -> q</td><td>p <b>e</b> não q</td><td>'Se pagou, então está regular' nega-se 'pagou e não está regular'</td></tr>
<tr><td>p <-> q</td><td>p ou-exclusivo q (um V e outro F)</td><td>'Paga se e somente se é inscrito' nega-se 'paga e não é inscrito, ou é inscrito e não paga'</td></tr>
<tr><td>Todo A é B</td><td><b>Algum</b> A não é B (existe A que não é B)</td><td>'Todo enfermeiro é inscrito' nega-se 'algum enfermeiro não é inscrito'</td></tr>
<tr><td>Algum A é B</td><td><b>Nenhum</b> A é B (todo A não é B)</td><td>'Algum fiscal faltou' nega-se 'nenhum fiscal faltou'</td></tr>
<tr><td>Nenhum A é B</td><td>Algum A é B</td><td>'Nenhum processo está atrasado' nega-se 'algum processo está atrasado'</td></tr>
</table></div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>A negação de 'se p então q' NÃO é 'se p então não q' nem 'se não p então não q'. É 'p e não q'. A negação de 'todo' NÃO é 'nenhum', é 'algum... não'. A negação de 'algum' NÃO é 'algum... não', é 'nenhum'. A banca testa exatamente essas trocas.</div>
<h4>Equivalências essenciais</h4>
<ul>
<li><b>Contrapositiva</b>: p -> q equivale a <b>não q -> não p</b>. 'Se pagou, está regular' = 'Se não está regular, não pagou'. (A recíproca q -> p e a inversa não p -> não q NÃO são equivalentes à original.)</li>
<li><b>Condicional em disjunção</b>: p -> q equivale a <b>não p ou q</b>. 'Se pagou, está regular' = 'Não pagou ou está regular'.</li>
<li><b>Disjunção em condicional</b>: p ou q equivale a não p -> q. 'Paga ou é inscrito em dívida' = 'Se não paga, é inscrito em dívida'.</li>
<li><b>Bicondicional</b>: p <-> q equivale a (p -> q) e (q -> p).</li>
<li><b>De Morgan</b>: não(p e q) = não p ou não q; não(p ou q) = não p e não q.</li>
<li><b>Dupla negação</b>: não não p = p.</li>
<li>Comutatividade: p e q = q e p; p ou q = q ou p. A condicional <b>não</b> é comutativa.</li>
</ul>
<h4>Leitura de 'condição necessária e suficiente'</h4>
<p>Em p -> q: p é <b>suficiente</b> para q; q é <b>necessária</b> para p. 'Ser inscrito é necessário para exercer a enfermagem' traduz-se 'Se exerce, então é inscrito' (exerce -> inscrito). 'Pagar a anuidade é suficiente para evitar a inscrição em dívida ativa': pagar -> não inscrito. 'A somente se B' = A -> B. 'A se B' = B -> A.</p>
<h4>Tautologia, contradição e contingência</h4>
<p><b>Tautologia</b>: sempre V (p ou não p; (p e (p -> q)) -> q). <b>Contradição</b>: sempre F (p e não p). <b>Contingência</b>: depende dos valores. Para provar que uma proposição é tautologia, monte a tabela ou tente obter F e chegue a um absurdo.</p>
<h4>Valor lógico de compostas</h4>
<p>Exemplo: sabendo que 'Brasília é capital' (V) e '2 + 2 = 5' (F): 'Brasília é capital e 2 + 2 = 5' é F; 'Se 2 + 2 = 5, então Brasília é capital' é V (antecedente F); 'Brasília é capital se e somente se 2 + 2 = 5' é F; 'Se Brasília é capital, então 2 + 2 = 5' é <b>F</b> (V -> F).</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Se o Coren é autarquia, então 7 é par' tem valor lógico F (antecedente V, consequente F). 'Se 7 é par, então o Coren é autarquia' tem valor lógico V. A proposição 'p -> q' e sua recíproca 'q -> p' não são equivalentes: a banca escreve 'Se chove, então a sessão é adiada' e afirma que equivale a 'Se a sessão é adiada, então chove': ERRADO.</div>
`
    },
    {
      id: "b2-08",
      tit: "Argumentos dedutivos e indutivos e diagramas lógicos",
      sub: "Validade, premissas e conclusão, silogismos, quantificadores e diagramas de Venn",
      tags: "argumento dedutivo indutivo validade premissa conclusao silogismo diagramas logicos venn quantificador todo algum nenhum modus ponens tollens falacia",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>Um <b>argumento</b> é um conjunto de premissas que sustenta uma conclusão. É <b>válido</b> quando é impossível as premissas serem todas verdadeiras e a conclusão falsa (a forma garante a conclusão). Validade não é verdade: um argumento válido pode ter premissas falsas; um argumento com premissas e conclusão verdadeiras pode ser inválido. <b>Dedutivo</b>: a conclusão decorre necessariamente das premissas (do geral para o particular). <b>Indutivo</b>: a conclusão é provável, generaliza casos observados (do particular para o geral); nunca é 'válido' no sentido estrito, apenas forte ou fraco.</p>
<h4>Formas válidas clássicas</h4>
<div class="tbwrap"><table><tr><th>Forma</th><th>Estrutura</th><th>Exemplo</th></tr>
<tr><td>Modus ponens</td><td>p -> q; p; logo q</td><td>Se pagou, está regular. Pagou. Logo, está regular.</td></tr>
<tr><td>Modus tollens</td><td>p -> q; não q; logo não p</td><td>Se pagou, está regular. Não está regular. Logo, não pagou.</td></tr>
<tr><td>Silogismo hipotético</td><td>p -> q; q -> r; logo p -> r</td><td>Se é enfermeiro, é inscrito; se é inscrito, paga anuidade; logo, se é enfermeiro, paga anuidade.</td></tr>
<tr><td>Silogismo disjuntivo</td><td>p ou q; não p; logo q</td><td>Autuou ou notificou. Não autuou. Logo, notificou.</td></tr>
<tr><td>Silogismo categórico</td><td>Todo A é B; todo B é C; logo todo A é C</td><td>Todo técnico é profissional de enfermagem; todo profissional de enfermagem é inscrito; logo todo técnico é inscrito.</td></tr>
</table></div>
<h4>Falácias formais (argumentos inválidos)</h4>
<ul>
<li><b>Afirmação do consequente</b>: p -> q; q; logo p. 'Se pagou, está regular. Está regular. Logo, pagou.' INVÁLIDO (pode estar regular por isenção).</li>
<li><b>Negação do antecedente</b>: p -> q; não p; logo não q. 'Se pagou, está regular. Não pagou. Logo, não está regular.' INVÁLIDO.</li>
<li><b>Termo médio não distribuído</b>: 'Todo A é B; todo C é B; logo todo A é C.' INVÁLIDO ('todo enfermeiro é inscrito; todo técnico é inscrito; logo todo enfermeiro é técnico').</li>
<li><b>Generalização apressada</b> (indutiva): 'Três clínicas visitadas estavam irregulares; logo todas estão.' Fraco.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>A banca apresenta um argumento com conclusão verdadeira no mundo real e pergunta se é válido; a validade depende só da forma. 'Se o Cofen é autarquia, então tem personalidade jurídica. O Cofen tem personalidade jurídica. Logo, é autarquia': INVÁLIDO (afirmação do consequente), apesar de todas as frases serem verdadeiras.</div>
<h4>Diagramas lógicos (quantificadores)</h4>
<ul>
<li><b>Todo A é B</b>: círculo A dentro de B. Equivale a 'Se é A, então é B' e a 'Nenhum A é não-B'. Não equivale a 'Todo B é A'.</li>
<li><b>Nenhum A é B</b>: círculos separados. Equivale a 'Nenhum B é A' (simétrico) e a 'Todo A é não-B'.</li>
<li><b>Algum A é B</b>: círculos com interseção não vazia. Equivale a 'Algum B é A' (simétrico). 'Algum' significa 'pelo menos um', podendo ser todos.</li>
<li><b>Algum A não é B</b>: parte de A fora de B.</li>
</ul>
<p>Exemplo: 'Todo fiscal do Coren é enfermeiro. Alguns enfermeiros são docentes.' O que se pode concluir? Nada sobre fiscais docentes: pode haver ou não fiscal docente. Conclusões válidas: 'Nenhum fiscal é não-enfermeiro'; 'Se alguém não é enfermeiro, não é fiscal'. Conclusão INVÁLIDA: 'Alguns fiscais são docentes'.</p>
<p>Exemplo 2: 'Nenhum técnico é conselheiro. Todo conselheiro é inscrito.' Conclui-se: 'Algum inscrito não é técnico' (os conselheiros, se existirem). Não se conclui 'Nenhum técnico é inscrito'.</p>
<h4>Verdades e mentiras (lógica de situações)</h4>
<p>Problemas em que algumas pessoas mentem: teste hipóteses. Exemplo: três servidores (A, B e C); exatamente um retirou o processo do arquivo e <b>exatamente um</b> diz a verdade. A: 'Foi B.' B: 'Não fui eu.' C: 'Não fui eu.' As falas de A e B são contraditórias (uma afirma que foi B, outra nega), logo exatamente uma delas é verdadeira; como só há uma verdade no total, C mente. Se C mente, <b>foi C</b>. Conferindo: B diz a verdade (não foi ele), A mente (não foi B): uma só verdade, consistente. Método: localizar afirmações contraditórias (fixam uma verdade e uma mentira), levantar hipótese, verificar contradições, descartar.</p>
<h4>Associação lógica (tabelas)</h4>
<p>Problemas de 'quem é quem' (três pessoas, três cargos, três cidades): monte uma tabela com X e V, aplique cada pista, use a exclusão (se a linha já tem um V, as demais células são X). Comece pelas pistas negativas mais fortes.</p>
<h4>Argumentos dedutivo x indutivo na prova</h4>
<div class="tbwrap"><table><tr><th>Dedutivo</th><th>Indutivo</th></tr>
<tr><td>Conclusão necessária (certeza)</td><td>Conclusão provável</td></tr>
<tr><td>Avaliado como válido ou inválido</td><td>Avaliado como forte ou fraco</td></tr>
<tr><td>Geral para particular (tipicamente)</td><td>Particular para geral (tipicamente)</td></tr>
<tr><td>'Todo inscrito paga; João é inscrito; logo João paga'</td><td>'João, Maria e Pedro pagaram em dia; logo os inscritos pagam em dia'</td></tr>
<tr><td>Não acrescenta informação além das premissas</td><td>Amplia o conhecimento, com risco de erro</td></tr>
</table></div>
`
    },
    {
      id: "b2-09",
      tit: "Raciocínio sequencial e espacial",
      sub: "Sequências numéricas, de letras e de figuras; padrões; orientação espacial, calendário e relógio",
      tags: "raciocinio sequencial espacial sequencias padrao figuras letras calendario relogio dias da semana rotacao dado planificacao",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>Raciocínio sequencial: descobrir a <b>regra</b> de formação de uma sequência (números, letras, figuras) e aplicar para encontrar o próximo termo ou um termo distante. Raciocínio espacial: visualizar posições, rotações, reflexos, planificações e percursos. Em ambos, a tática é testar hipóteses simples em ordem: diferenças constantes (PA), razões constantes (PG), alternância de duas sequências intercaladas, diferenças que formam PA, quadrados e cubos, Fibonacci, e padrões cíclicos (resto da divisão).</p>
<h4>Sequências numéricas: roteiro</h4>
<div class="tbwrap"><table><tr><th>Sequência</th><th>Regra</th><th>Próximo</th></tr>
<tr><td>4, 7, 10, 13, ...</td><td>PA, r = 3</td><td>16</td></tr>
<tr><td>3, 6, 12, 24, ...</td><td>PG, q = 2</td><td>48</td></tr>
<tr><td>1, 4, 9, 16, 25, ...</td><td>Quadrados perfeitos (n²)</td><td>36</td></tr>
<tr><td>1, 3, 6, 10, 15, ...</td><td>Números triangulares (soma 1 + 2 + ... + n); diferenças 2, 3, 4, 5</td><td>21</td></tr>
<tr><td>2, 3, 5, 8, 13, 21, ...</td><td>Fibonacci (soma dos dois anteriores)</td><td>34</td></tr>
<tr><td>1, 2, 4, 7, 11, 16, ...</td><td>Diferenças em PA: 1, 2, 3, 4, 5</td><td>22</td></tr>
<tr><td>5, 10, 8, 16, 14, 28, ...</td><td>Alterna x2 e -2</td><td>26</td></tr>
<tr><td>2, 9, 4, 11, 6, 13, ...</td><td>Duas sequências intercaladas: (2, 4, 6, ...) e (9, 11, 13, ...)</td><td>8</td></tr>
<tr><td>1, 8, 27, 64, ...</td><td>Cubos (n³)</td><td>125</td></tr>
<tr><td>7, 14, 21, 28, ... (termo 50)</td><td>Múltiplos de 7: a_n = 7n</td><td>a_50 = 350</td></tr>
<tr><td>2, 6, 18, 54, ... (termo 10)</td><td>PG: 2 x 3 elevado a 9 = 2 x 19.683</td><td>39.366</td></tr>
</table></div>
<h4>Padrões cíclicos: use o resto da divisão</h4>
<p>Se um padrão se repete a cada k posições, o termo n é determinado pelo resto de n dividido por k. Exemplo: a sequência de cores vermelho, azul, verde, amarelo repete-se; a 2026ª cor: 2026 dividido por 4 dá 506 com resto 2; resto 2 corresponde à 2ª cor: <b>azul</b> (resto 0 corresponde à última, amarelo).</p>
<p>Potências: o último algarismo de 7 elevado a n cicla 7, 9, 3, 1 (período 4). 7 elevado a 2026: 2026 dividido por 4 deixa resto 2, logo termina em <b>9</b>. Último algarismo de 2 elevado a n: 2, 4, 8, 6 (período 4).</p>
<h4>Sequências de letras</h4>
<p>Alfabeto com 26 letras (inclui K, W, Y). Posições: A1, B2, C3, D4, E5, F6, G7, H8, I9, J10, K11, L12, M13, N14, O15, P16, Q17, R18, S19, T20, U21, V22, W23, X24, Y25, Z26. Exemplos: A, C, F, J, O, ... (saltos 2, 3, 4, 5): próxima <b>U</b> (O = 15, + 6 = 21). B, D, G, K, P: saltos 2, 3, 4, 5, próxima V. Sequências alternadas: A, Z, B, Y, C, X, ... próxima <b>D</b>. Sequência circular: após Z volta a A.</p>
<h4>Calendário e dias da semana</h4>
<ul>
<li>A semana tem 7 dias: para saber o dia da semana após n dias, calcule o resto de n por 7 e avance esse número de dias. Hoje é quarta; daqui a 100 dias: 100 = 14 x 7 + 2, logo <b>sexta</b>.</li>
<li>Meses: 31 dias (jan, mar, mai, jul, ago, out, dez), 30 dias (abr, jun, set, nov), fev 28 (29 em bissexto). Ano comum tem 365 dias = 52 semanas + 1 dia: a mesma data cai um dia da semana depois no ano seguinte (dois dias se passar por 29 de fevereiro).</li>
<li>Bissexto: divisível por 4, exceto os divisíveis por 100 que não sejam divisíveis por 400. 2024 e 2028 são bissextos; 2026 e 2027 não; 1900 não; 2000 sim.</li>
<li>Exemplo: a prova é em 28/02/2027 (domingo). O edital saiu em 25/11/2026. Dias entre as datas: de 25/11 a 30/11: 5; dezembro 31; janeiro 31; fevereiro até 28: 28. Total 95 dias. 95 = 13 x 7 + 4. Se 28/02/2027 é domingo, quatro dias antes na semana: 25/11/2026 foi <b>quarta-feira</b>.</li>
</ul>
<h4>Relógio</h4>
<p>O ponteiro dos minutos gira 360 graus em 60 min (6 graus por minuto); o das horas gira 30 graus por hora (0,5 grau por minuto). Ângulo entre os ponteiros às 3h: 90 graus. Às 3h30: ponteiro das horas em 3 x 30 + 15 = 105 graus; dos minutos em 180 graus; ângulo 75 graus. Em 24 horas os ponteiros se sobrepõem 22 vezes. Relógio que atrasa 3 minutos por hora: em 8 horas atrasa 24 min.</p>
<h4>Raciocínio espacial</h4>
<ul>
<li><b>Dado padrão</b>: faces opostas somam 7 (1-6, 2-5, 3-4). Se vejo 1, 2 e 3, as ocultas são 6, 5 e 4.</li>
<li><b>Planificação do cubo</b>: 11 planificações válidas; faces opostas na planificação em cruz são as que estão separadas por uma face na mesma linha ou coluna.</li>
<li><b>Rotação x reflexão</b>: uma figura girada mantém a 'quiralidade' (não vira a imagem espelhada); a imagem no espelho inverte esquerda e direita, mas não cima e baixo.</li>
<li><b>Orientação</b>: de frente para o norte, a direita é leste; girando 90 graus à direita, passa a olhar para leste; 180 graus, sul; 270 graus à direita = 90 à esquerda, oeste.</li>
<li><b>Percursos</b>: 'andou 3 km ao norte, 4 km ao leste': distância em linha reta ao ponto de partida = 5 km (triângulo 3-4-5).</li>
<li><b>Contagem de cubos</b>: um cubo 3 x 3 x 3 tem 27 cubinhos; pintando a superfície, 8 ficam com 3 faces pintadas (vértices), 12 com 2 faces (arestas), 6 com 1 face (centros das faces) e 1 sem pintura (centro).</li>
<li><b>Sequências de figuras</b>: observe separadamente cada atributo (forma, cor, quantidade, posição, rotação); normalmente cada atributo segue um ciclo próprio.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>Ao contar dias entre datas, verifique se o enunciado inclui ou exclui os extremos ('de 10 a 20 de março' são 11 dias se ambos incluídos, 10 dias de intervalo). Em padrões cíclicos, resto zero corresponde ao <b>último</b> elemento do ciclo, não ao primeiro. Em 'ângulo entre os ponteiros às 3h30', a resposta não é 90 graus: o ponteiro das horas já se moveu (75 graus).</div>
`
    },
    {
      id: "b2-10",
      tit: "Estatística básica: média, moda, mediana; gráficos e tabelas",
      sub: "Medidas de tendência central, média ponderada, amplitude, variância e desvio padrão; leitura de gráficos",
      tags: "estatistica media moda mediana media ponderada amplitude variancia desvio padrao graficos tabelas frequencia histograma setores barras",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Média aritmética</b>: soma dos valores dividida pela quantidade. <b>Mediana</b>: valor central dos dados <b>ordenados</b> (se a quantidade é par, a média dos dois centrais). <b>Moda</b>: valor mais frequente (pode não existir: amodal; pode haver duas: bimodal). A média é sensível a valores extremos; a mediana não. Em gráficos e tabelas, a banca pede leitura direta de valores, variação percentual, média de uma coluna e comparação entre categorias.</p>
<h4>Cálculo das medidas</h4>
<p>Dados: tempos (em dias) de 7 processos de registro: 12, 8, 15, 8, 20, 10, 11.</p>
<ul>
<li>Ordenados: 8, 8, 10, 11, 12, 15, 20.</li>
<li><b>Média</b>: soma = 84; 84/7 = <b>12</b>.</li>
<li><b>Mediana</b>: 4º valor (de 7) = <b>11</b>.</li>
<li><b>Moda</b>: <b>8</b> (aparece duas vezes).</li>
<li><b>Amplitude</b>: 20 - 8 = <b>12</b>.</li>
</ul>
<p>Se acrescentar um 8º processo com 100 dias: média = 184/8 = 23 (dispara); mediana = (11 + 12)/2 = 11,5 (quase não muda). Por isso, com valores discrepantes, a mediana representa melhor o 'típico'.</p>
<h4>Média ponderada</h4>
<p>Cada valor multiplicado pelo seu peso, dividido pela soma dos pesos. Nota final com pesos 7 (CAC), 1,5 (OT) e 1,5 (DLP), notas 8, 6 e 10: (7 x 8 + 1,5 x 6 + 1,5 x 10)/10 = (56 + 9 + 15)/10 = <b>8,0</b>. Em tabelas de frequência, a média é a média ponderada pelos valores com suas frequências.</p>
<div class="tbwrap"><table><tr><th>Anuidades em atraso por inscrito</th><th>Frequência (inscritos)</th><th>Produto</th></tr>
<tr><td>0</td><td>50</td><td>0</td></tr>
<tr><td>1</td><td>30</td><td>30</td></tr>
<tr><td>2</td><td>15</td><td>30</td></tr>
<tr><td>3</td><td>5</td><td>15</td></tr>
<tr><td><b>Total</b></td><td><b>100</b></td><td><b>75</b></td></tr>
</table></div>
<p>Média = 75/100 = <b>0,75</b> anuidade em atraso por inscrito. Moda = 0 (maior frequência). Mediana: o 50º e o 51º valores ordenados: o 50º é 0 (há 50 zeros) e o 51º é 1; mediana = (0 + 1)/2 = <b>0,5</b>.</p>
<h4>Propriedades da média</h4>
<ul>
<li>Somar uma constante c a todos os valores soma c à média; multiplicar todos por k multiplica a média por k. Reajuste de 10% em todos os salários: média sobe 10%.</li>
<li>Soma dos desvios em relação à média é zero.</li>
<li>Média de grupos: média geral = média ponderada das médias pelos tamanhos. Turma A (20 alunos, média 7) e turma B (30 alunos, média 8): (20 x 7 + 30 x 8)/50 = 380/50 = 7,6.</li>
<li>'Retirar um valor igual à média' não altera a média.</li>
<li>Para a média de n valores ser M, a soma é n x M. Se 4 fiscais lavram em média 15 autos e o 5º lavrou 25, a nova média é (60 + 25)/5 = 17.</li>
</ul>
<h4>Dispersão</h4>
<ul>
<li><b>Amplitude</b>: máximo - mínimo.</li>
<li><b>Variância</b>: média dos quadrados dos desvios em relação à média. <b>Desvio padrão</b>: raiz quadrada da variância (mesma unidade dos dados).</li>
<li>Exemplo: dados 2, 4, 4, 6, 9; média = 25/5 = 5; desvios: -3, -1, -1, 1, 4; quadrados: 9, 1, 1, 1, 16; soma = 28; variância populacional = 28/5 = 5,6; desvio padrão = raiz de 5,6 (aproximadamente 2,37). Se a banca usa variância amostral, divide por n - 1 = 4: 7.</li>
<li>Conjuntos com todos os valores iguais têm desvio padrão zero. Somar constante não altera o desvio padrão; multiplicar por k multiplica o desvio padrão por |k| (e a variância por k²).</li>
<li><b>Coeficiente de variação</b>: desvio padrão / média (compara dispersões relativas).</li>
</ul>
<h4>Gráficos e tabelas</h4>
<div class="tbwrap"><table><tr><th>Tipo</th><th>Uso</th><th>Cuidados</th></tr>
<tr><td>Barras / colunas</td><td>Comparar categorias</td><td>Eixo que não começa em zero exagera diferenças</td></tr>
<tr><td>Linhas</td><td>Evolução no tempo</td><td>Escala do eixo; períodos irregulares</td></tr>
<tr><td>Setores (pizza)</td><td>Partes de um todo (100%)</td><td>Ângulo do setor = porcentagem x 3,6 graus; 25% = 90 graus</td></tr>
<tr><td>Histograma</td><td>Distribuição de frequências por classes</td><td>Classe modal é a de maior frequência, não necessariamente o maior valor</td></tr>
<tr><td>Tabela de dupla entrada</td><td>Cruzar duas variáveis</td><td>Totais marginais; percentuais por linha x por coluna</td></tr>
</table></div>
<p>Exemplo de leitura: tabela com inscritos por Coren: A 12.000, B 18.000, C 30.000. Participação de C: 30/60 = <b>50%</b> (setor de 180 graus). Se B cresceu de 15.000 para 18.000, a variação foi 3.000/15.000 = <b>20%</b>. Média dos três: 60.000/3 = 20.000.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'A mediana de 3, 9, 5, 1 é 7': ordenar primeiro (1, 3, 5, 9); mediana = (3 + 5)/2 = 4: ERRADO. 'A média é sempre um dos valores do conjunto': ERRADO. 'Em uma distribuição simétrica, média, mediana e moda coincidem': CERTO. 'Se a média de 5 números é 10, a soma deles é 50': CERTO. 'Num gráfico de setores, 40% corresponde a um ângulo de 40 graus': ERRADO (144 graus).</div>
`
    },
    {
      id: "b2-11",
      tit: "Matemática financeira: juros simples e compostos, descontos e taxas",
      sub: "Montante, capital, taxa e tempo; equivalência de taxas; desconto comercial e racional",
      tags: "matematica financeira juros simples compostos montante capital taxa tempo desconto comercial racional taxa equivalente nominal efetiva proporcional",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Juros simples</b>: incidem sempre sobre o capital inicial; J = C x i x t e M = C (1 + i t). Crescimento linear (PA). <b>Juros compostos</b>: incidem sobre o montante acumulado ('juros sobre juros'); M = C (1 + i) elevado a t. Crescimento exponencial (PG). Para um só período, simples e compostos coincidem; para t > 1, compostos rendem mais; para 0 < t < 1, simples rendem mais. Taxa e tempo devem estar na <b>mesma unidade</b>.</p>
<h4>Juros simples</h4>
<ul>
<li>J = C i t. Anuidade de R$ 600 paga com 4 meses de atraso a 2% ao mês (juros simples): J = 600 x 0,02 x 4 = <b>R$ 48</b>; M = <b>R$ 648</b>.</li>
<li>Taxa a partir dos juros: i = J/(C t). Juros de R$ 90 sobre R$ 1.500 em 3 meses: i = 90/(1.500 x 3) = 0,02 = <b>2% ao mês</b>.</li>
<li>Tempo para dobrar: M = 2C implica i t = 1; a 5% ao mês, t = 20 meses.</li>
<li>Taxas <b>proporcionais</b> (simples): 24% ao ano = 2% ao mês = 12% ao semestre (divide direto).</li>
<li>Juro exato (ano de 365 dias) x juro comercial (ano de 360 dias, mês de 30).</li>
</ul>
<h4>Juros compostos</h4>
<ul>
<li>M = C (1 + i) elevado a t. R$ 1.000 a 10% ao ano por 3 anos: 1.000 x 1,1³ = 1.000 x 1,331 = <b>R$ 1.331</b>; juros = R$ 331. Em juros simples seriam R$ 300.</li>
<li>Potências úteis sem calculadora: 1,1² = 1,21; 1,1³ = 1,331; 1,1 elevado a 4 = 1,4641; 1,2² = 1,44; 1,2³ = 1,728; 1,05² = 1,1025; 1,05³ = 1,157625; 1,02² = 1,0404; 1,03² = 1,0609; 1,5² = 2,25.</li>
<li>Taxas <b>equivalentes</b> (compostos): (1 + i_anual) = (1 + i_mensal) elevado a 12. 10% ao semestre equivale a 1,1² - 1 = <b>21% ao ano</b>, não 20%. 2% ao mês equivale a 1,02² - 1 = 4,04% ao bimestre.</li>
<li>Taxa <b>nominal</b> x <b>efetiva</b>: '24% ao ano com capitalização mensal' é nominal; a taxa efetiva mensal é 24/12 = 2% ao mês, e a efetiva anual é 1,02 elevado a 12 - 1 (aproximadamente 26,8%), maior que 24%.</li>
<li>Capital a partir do montante: C = M / (1 + i) elevado a t. Para ter R$ 1.210 em 2 anos a 10% a.a.: C = 1.210/1,21 = <b>R$ 1.000</b>.</li>
</ul>
<div class="tbwrap"><table><tr><th></th><th>Juros simples</th><th>Juros compostos</th></tr>
<tr><td>Base de cálculo</td><td>Capital inicial</td><td>Montante do período anterior</td></tr>
<tr><td>Montante</td><td>C (1 + i t)</td><td>C (1 + i) elevado a t</td></tr>
<tr><td>Crescimento</td><td>Linear (PA de razão C i)</td><td>Exponencial (PG de razão 1 + i)</td></tr>
<tr><td>Conversão de taxas</td><td>Proporcional (12% a.a. = 1% a.m.)</td><td>Equivalente ((1 + i) elevado a n)</td></tr>
<tr><td>R$ 1.000 a 10% a.a. em 2 anos</td><td>R$ 1.200</td><td>R$ 1.210</td></tr>
</table></div>
<h4>Descontos</h4>
<ul>
<li><b>Desconto comercial (por fora)</b>: incide sobre o valor nominal N (valor futuro do título): D = N i t; valor atual A = N (1 - i t). Título de R$ 2.000 descontado 3 meses antes a 2% ao mês: D = 2.000 x 0,02 x 3 = <b>R$ 120</b>; A = R$ 1.880.</li>
<li><b>Desconto racional (por dentro)</b>: incide sobre o valor atual A: D = A i t; A = N/(1 + i t). Mesmo título: A = 2.000/1,06 (aproximadamente R$ 1.886,79); D aproximadamente R$ 113,21. O desconto comercial é sempre <b>maior</b> que o racional para mesma taxa e prazo.</li>
<li>Desconto composto racional: A = N/(1 + i) elevado a t.</li>
<li>Em pagamento antecipado de anuidade com 'desconto de 10%', trata-se de desconto percentual simples sobre o valor: 500 x 0,9 = R$ 450.</li>
</ul>
<h4>Inflação, taxa real e aparente</h4>
<p>(1 + i_aparente) = (1 + i_real)(1 + inflação). Rendimento de 10% com inflação de 4%: 1,10/1,04 - 1 (aproximadamente 5,77%), não 6%. A banca aceita a aproximação 'cerca de 6%' em itens C/E apenas se escrever 'aproximadamente'.</p>
<h4>Parcelamentos e séries (noção)</h4>
<p>Em parcelamento sem juros, parcela = valor / número de parcelas. Com juros compostos, o valor presente das parcelas iguais P a taxa i por n períodos é P x [(1 - (1 + i) elevado a -n)/i]; a prova C/E normalmente dá a fórmula ou usa casos de uma ou duas parcelas: anuidade de R$ 600 em duas parcelas, a primeira à vista e a segunda em 30 dias a 5% ao mês, com parcelas iguais x: 600 = x + x/1,05; 600 x 1,05 = 2,05x; x = 630/2,05 (aproximadamente R$ 307,32).</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'A juros compostos, 10% ao semestre equivale a 20% ao ano': ERRADO (21%). 'A juros simples, 1% ao mês equivale a 12% ao ano': CERTO (proporcional). 'Um capital a juros simples de 5% ao mês dobra em 10 meses': ERRADO (dobra em 20 meses). 'O desconto comercial é menor que o racional': ERRADO (é maior). 'Taxa de 2% ao mês com capitalização mensal produz, ao ano, taxa efetiva de 24%': ERRADO (aproximadamente 26,8%). Confira sempre se o enunciado diz 'simples' ou 'compostos' e a unidade da taxa.</div>
`
    }
  ],
  mapas: [
    ["mb2-01", "#1F5F8B", "Lógica proposicional", "Conectivos, negações e equivalências", [
      ["Conectivos", "e: só V se ambas V|ou: só F se ambas F|se p então q: só F quando V -> F|se e somente se: V quando iguais|ou... ou: V quando diferentes"],
      ["Negações", "não(p e q) = não p <b>ou</b> não q|não(p ou q) = não p <b>e</b> não q|não(p -> q) = <b>p e não q</b>|não(todo A é B) = <b>algum</b> A não é B|não(algum A é B) = <b>nenhum</b> A é B"],
      ["Equivalências", "p -> q = não q -> não p (contrapositiva)|p -> q = não p ou q|p ou q = não p -> q|p <-> q = (p -> q) e (q -> p)|recíproca q -> p NÃO equivale"],
      ["Argumentos", "Modus ponens: p -> q, p, logo q|Modus tollens: p -> q, não q, logo não p|Afirmar o consequente: inválido|Negar o antecedente: inválido|Validade é forma, não verdade"]
    ]],
    ["mb2-02", "#2E7D5B", "Contagem e probabilidade", "Quando usar cada ferramenta", [
      ["Princípio multiplicativo", "Etapas sucessivas: multiplica|Casos excludentes (ou): soma|Senhas, placas, caminhos"],
      ["Permutação", "Ordenar todos: n!|Com repetidos: n!/(a! b!)|Circular: (n - 1)!|Juntos: bloco x permutação interna"],
      ["Arranjo x combinação", "Ordem importa (cargos distintos, pódio): A(n,k)|Ordem não importa (comissão, grupo): C(n,k)|C(n,k) = A(n,k)/k!|'Pelo menos um' = total - nenhum"],
      ["Probabilidade", "favoráveis / possíveis|P(A ou B) = P(A) + P(B) - P(A e B)|Independentes: P(A e B) = P(A) P(B)|Condicional: reduz o espaço amostral|Complementar: 1 - P"],
      ["Espaços clássicos", "Dois dados: 36 casos; soma 7 = 6/36|Três moedas: 8 casos|Baralho: 52, 13 por naipe, 12 figuras"]
    ]],
    ["mb2-03", "#8B3A3A", "Matemática financeira e porcentagem", "Fatores, juros e descontos", [
      ["Porcentagem", "Aumento p%: x (1 + p/100)|Desconto p%: x (1 - p/100)|Sucessivos: multiplicar fatores|+20% e -20% = 0,96 (perde 4%)|Pontos percentuais x variação percentual"],
      ["Juros simples", "J = C i t; M = C (1 + i t)|Sobre o capital inicial|Crescimento em PA|Taxas proporcionais: 12% a.a. = 1% a.m."],
      ["Juros compostos", "M = C (1 + i) elevado a t|Sobre o montante anterior|Crescimento em PG|Equivalentes: 10% a.s. = 21% a.a.|1,1 ao cubo = 1,331; 1,2 ao quadrado = 1,44"],
      ["Descontos", "Comercial (por fora): D = N i t|Racional (por dentro): A = N/(1 + i t)|Comercial > racional|Taxa real: (1 + ap) = (1 + real)(1 + infl)"]
    ]],
    ["mb2-04", "#6B4E9B", "Estatística e sequências", "Medidas centrais e padrões", [
      ["Tendência central", "Média: soma / n|Mediana: central dos <b>ordenados</b> (par: média dos dois)|Moda: mais frequente (amodal, bimodal)|Média sensível a extremos; mediana não"],
      ["Média ponderada", "soma(valor x peso) / soma(pesos)|Tabela de frequência = ponderada|Média de grupos ponderada pelo tamanho"],
      ["Dispersão", "Amplitude: máx - mín|Variância: média dos quadrados dos desvios|Desvio padrão: raiz da variância|Somar constante não altera o DP; multiplicar por k multiplica o DP pelo módulo de k"],
      ["Sequências", "Diferenças constantes: PA|Razões constantes: PG|Diferenças em PA: 1, 2, 4, 7, 11|Quadrados, cubos, triangulares, Fibonacci|Ciclo: use o resto da divisão"],
      ["Calendário", "Resto por 7 avança dias da semana|Ano comum: mesma data avança 1 dia|Bissexto: múltiplo de 4, exceto centenas não múltiplas de 400"]
    ]]
  ],
  cartoes: [
    ["b2-07", "Em que único caso a condicional 'se p, então q' é falsa?", "Quando o antecedente p é verdadeiro e o consequente q é falso (V -> F)."],
    ["b2-07", "Qual é a negação de 'Se pagou a anuidade, então está regular'?", "'Pagou a anuidade e não está regular' (p e não q). Não é 'se pagou, não está regular'."],
    ["b2-07", "Qual é a negação de 'Todo enfermeiro é inscrito no Coren'?", "'Algum enfermeiro não é inscrito no Coren' (existe pelo menos um que não é). Não é 'nenhum enfermeiro é inscrito'."],
    ["b2-07", "Qual é a negação de 'Algum processo está atrasado'?", "'Nenhum processo está atrasado' (todo processo não está atrasado)."],
    ["b2-07", "Quais são as duas equivalências mais cobradas de p -> q?", "Contrapositiva: não q -> não p. Disjunção: não p ou q. A recíproca (q -> p) e a inversa (não p -> não q) não são equivalentes."],
    ["b2-07", "Leis de De Morgan?", "não(p e q) = não p ou não q; não(p ou q) = não p e não q."],
    ["b2-07", "Em 'se p então q', qual é a condição suficiente e qual a necessária?", "p é condição suficiente para q; q é condição necessária para p. 'A somente se B' = A -> B."],
    ["b2-08", "O que é um argumento válido?", "Aquele em que é impossível as premissas serem todas verdadeiras e a conclusão falsa; a validade depende da forma, não da verdade das frases."],
    ["b2-08", "Quais são as duas falácias formais clássicas com condicional?", "Afirmação do consequente (p -> q; q; logo p) e negação do antecedente (p -> q; não p; logo não q)."],
    ["b2-08", "Diferença entre argumento dedutivo e indutivo?", "Dedutivo: conclusão decorre necessariamente das premissas (válido/inválido). Indutivo: conclusão provável, generaliza casos (forte/fraco)."],
    ["b2-05", "Quando usar arranjo e quando usar combinação?", "Arranjo quando a ordem importa (cargos distintos, pódio, senha); combinação quando não importa (comissão, grupo). C(n,k) = A(n,k)/k!."],
    ["b2-05", "Quantas comissões de 3 membros podem ser formadas com 9 conselheiros? E quantas diretorias (presidente, vice, tesoureiro)?", "Comissões: C(9,3) = 84. Diretorias: A(9,3) = 9 x 8 x 7 = 504."],
    ["b2-05", "Quantos anagramas tem a palavra COREN? E ARARA?", "COREN: 5! = 120. ARARA: 5!/(3! 2!) = 10."],
    ["b2-06", "Como calcular a probabilidade de 'pelo menos um'?", "1 - P(nenhum). Ex.: pelo menos uma cara em 3 moedas = 1 - 1/8 = 7/8."],
    ["b2-06", "Ao lançar dois dados, qual a probabilidade de a soma ser 7?", "6/36 = 1/6 (pares (1,6), (2,5), (3,4), (4,3), (5,2), (6,1))."],
    ["b2-06", "Diferença entre eventos mutuamente exclusivos e independentes?", "Mutuamente exclusivos: não ocorrem juntos, P(A ou B) = P(A) + P(B). Independentes: um não altera o outro, P(A e B) = P(A) P(B)."],
    ["b2-02", "Um aumento de 20% seguido de um desconto de 20% retorna ao valor original?", "Não: 1,2 x 0,8 = 0,96, perda de 4%."],
    ["b2-02", "Qual a diferença entre pontos percentuais e variação percentual?", "De 20% para 30%: subiu 10 pontos percentuais, mas variou 50% (10/20)."],
    ["b2-02", "Como identificar grandeza inversamente proporcional na regra de três?", "Quando uma aumenta e a outra diminui (trabalhadores x dias; velocidade x tempo). Inverte-se uma das razões antes de multiplicar em cruz."],
    ["b2-03", "Fórmulas de soma e produto das raízes de ax² + bx + c = 0?", "Soma = -b/a; produto = c/a. Ex.: x² - 7x + 12 = 0: raízes 3 e 4."],
    ["b2-03", "Onde fica o vértice da parábola e quando é máximo ou mínimo?", "x_v = -b/(2a); y_v = -D/(4a). Mínimo se a > 0 (concavidade para cima); máximo se a < 0."],
    ["b2-04", "Termo geral e soma da PA?", "a_n = a_1 + (n - 1) r; S_n = (a_1 + a_n) n / 2."],
    ["b2-04", "Termo geral e soma da PG? E a soma infinita?", "a_n = a_1 q elevado a (n-1); S_n = a_1 (q elevado a n - 1)/(q - 1); infinita (|q| < 1): a_1/(1 - q)."],
    ["b2-10", "Como se calcula a mediana?", "Ordenar os dados; se a quantidade é ímpar, é o valor central; se par, a média dos dois centrais."],
    ["b2-10", "Qual medida de tendência central é mais afetada por valores extremos?", "A média aritmética. A mediana e a moda são resistentes a valores discrepantes."],
    ["b2-10", "Num gráfico de setores, qual o ângulo correspondente a 25%? E a 40%?", "25% = 90 graus; 40% = 144 graus (porcentagem x 3,6)."],
    ["b2-11", "Fórmulas do montante a juros simples e compostos?", "Simples: M = C (1 + i t). Compostos: M = C (1 + i) elevado a t."],
    ["b2-11", "A juros compostos, 10% ao semestre equivale a quanto ao ano?", "1,1² - 1 = 0,21 = 21% ao ano (não 20%)."],
    ["b2-11", "Desconto comercial x racional: qual a base e qual é maior?", "Comercial (por fora) incide sobre o valor nominal; racional (por dentro) sobre o valor atual. O comercial é sempre maior, para mesma taxa e prazo."],
    ["b2-01", "Fórmula do número de elementos da união de dois conjuntos?", "n(A U B) = n(A) + n(B) - n(A inter B)."],
    ["b2-01", "Toda dízima periódica é racional?", "Sim: 0,333... = 1/3; 0,2727... = 27/99 = 3/11. Irracionais são as dízimas não periódicas (raiz de 2, pi)."],
    ["b2-09", "Hoje é quarta-feira; que dia será daqui a 100 dias?", "100 = 14 x 7 + 2; avança 2 dias: sexta-feira."],
    ["b2-09", "Qual o último algarismo de 7 elevado a 2026?", "O ciclo 7, 9, 3, 1 tem período 4; 2026 dividido por 4 deixa resto 2, logo termina em 9."]
  ],
  questoes: [
    { t: "b2-01", q: "Em uma auditoria de 120 prontuários de um hospital, 70 continham anotação de enfermeiro, 55 continham anotação de técnico e 25 continham ambas. Nessa situação, 20 prontuários não continham nenhuma das duas anotações.", g: true, e: "CERTO. Pelo menos uma anotação: n(E U T) = 70 + 55 - 25 = 100. Nenhuma: 120 - 100 = 20." },
    { t: "b2-01", q: "O número 0,272727... é irracional, pois sua representação decimal é infinita.", g: false, e: "ERRADO. É uma dízima periódica, portanto racional: 0,2727... = 27/99 = 3/11. Irracionais são as dízimas infinitas NÃO periódicas." },
    { t: "b2-01", q: "Um Coren realiza fiscalização em determinada clínica a cada 12 dias e reunião de diretoria a cada 18 dias. Se os dois eventos ocorreram hoje, voltarão a coincidir daqui a 36 dias.", g: true, e: "CERTO. Coincidência de eventos periódicos = MMC. 12 = 2² x 3; 18 = 2 x 3²; MMC = 2² x 3² = 36 dias." },
    { t: "b2-02", q: "Se a anuidade de uma categoria passou de R$ 500,00 para R$ 560,00, o aumento foi superior a 12%.", g: false, e: "ERRADO. Variação = (560 - 500)/500 = 60/500 = 0,12 = exatamente 12%, não superior." },
    { t: "b2-02", q: "Um valor que sofre aumento de 25% e, em seguida, desconto de 20% retorna ao valor original.", g: true, e: "CERTO. Fatores: 1,25 x 0,80 = 1,00. Ex.: 400 x 1,25 = 500; 500 x 0,8 = 400." },
    { t: "b2-02", q: "Quatro servidores digitalizam o arquivo de um setor em 18 dias. Mantido o ritmo individual, seis servidores digitalizariam o mesmo arquivo em 12 dias.", g: true, e: "CERTO. Grandezas inversamente proporcionais (mais servidores, menos dias): 4 x 18 = 6 x d; d = 72/6 = 12 dias." },
    { t: "b2-02", q: "Se 6 fiscais vistoriam 90 estabelecimentos em 10 dias, então 9 fiscais, no mesmo ritmo, vistoriam 135 estabelecimentos em 15 dias.", g: false, e: "ERRADO. Regra de três composta. Dias é inversamente proporcional a fiscais e diretamente a estabelecimentos: 10/x = (9/6) x (90/135) = (3/2) x (2/3) = 1; x = 10 dias, não 15." },
    { t: "b2-02", q: "Se a inadimplência de um Coren passou de 20% para 25% dos inscritos, houve crescimento de 25% no índice de inadimplência.", g: true, e: "CERTO. Variação relativa = (25 - 20)/20 = 5/20 = 0,25 = 25%. Em pontos percentuais, o aumento foi de 5 p.p.; em termos relativos, 25%." },
    { t: "b2-03", q: "Um Coren cobra pela emissão de certidões o valor fixo de R$ 30,00 mais R$ 5,00 por página. Se um profissional pagou R$ 85,00 por uma certidão, ela tinha 11 páginas.", g: true, e: "CERTO. 30 + 5p = 85; 5p = 55; p = 11 páginas." },
    { t: "b2-03", q: "As raízes da equação x² - 7x + 12 = 0 são 3 e 4, e o vértice da parábola correspondente é um ponto de máximo.", g: false, e: "ERRADO. As raízes estão corretas (soma 7, produto 12: 3 e 4), mas a = 1 > 0 (concavidade para cima), logo o vértice (3,5; -0,25) é ponto de MÍNIMO." },
    { t: "b2-03", q: "A receita de um evento, em função do preço p da inscrição, é dada por R(p) = -2p² + 200p. A receita máxima é obtida com p = 50 e vale R$ 5.000,00.", g: true, e: "CERTO. p_v = -b/(2a) = -200/(2 x (-2)) = 50. R(50) = -2 x 2.500 + 200 x 50 = -5.000 + 10.000 = 5.000." },
    { t: "b2-03", q: "A função f(x) = 3 - 2x é crescente, pois seu coeficiente linear é positivo.", g: false, e: "ERRADO. O crescimento é dado pelo coeficiente angular a = -2 < 0: a função é decrescente. O coeficiente linear (b = 3) indica apenas onde a reta corta o eixo y." },
    { t: "b2-04", q: "Em uma progressão aritmética cujo primeiro termo é 5 e cuja razão é 4, o décimo termo é 45.", g: false, e: "ERRADO. a_10 = a_1 + 9r = 5 + 9 x 4 = 5 + 36 = 41. O erro típico é usar n em vez de (n - 1)." },
    { t: "b2-04", q: "Se um Coren tinha 4.000 inscritos em 2016 e esse número cresceu 350 por ano, então em 2026 ele tem 7.500 inscritos.", g: true, e: "CERTO. PA com a_1 = 4.000 (2016) e r = 350; 2026 é o 11º termo: a_11 = 4.000 + 10 x 350 = 7.500." },
    { t: "b2-04", q: "A soma dos dez primeiros termos da progressão geométrica (1, 2, 4, 8, ...) é 1.023.", g: true, e: "CERTO. S_10 = a_1 (q elevado a 10 - 1)/(q - 1) = (1.024 - 1)/1 = 1.023." },
    { t: "b2-05", q: "Entre 9 conselheiros, podem ser formadas 504 comissões distintas de 3 membros.", g: false, e: "ERRADO. Comissão não tem ordem: C(9,3) = (9 x 8 x 7)/(3 x 2 x 1) = 504/6 = 84. O valor 504 corresponde ao arranjo (cargos distintos)." },
    { t: "b2-05", q: "Uma senha numérica de 4 dígitos, sem repetição de algarismos, pode ser formada de 5.040 maneiras.", g: true, e: "CERTO. Princípio multiplicativo: 10 x 9 x 8 x 7 = 5.040." },
    { t: "b2-05", q: "Com 6 enfermeiros e 4 técnicos, o número de comissões formadas por 2 enfermeiros e 1 técnico é 60.", g: true, e: "CERTO. C(6,2) x C(4,1) = 15 x 4 = 60." },
    { t: "b2-06", q: "Ao lançar dois dados honestos, a probabilidade de a soma das faces ser 7 é igual à probabilidade de a soma ser 12.", g: false, e: "ERRADO. Soma 7: 6 casos em 36 (1/6). Soma 12: 1 caso em 36 (6 e 6). As probabilidades são diferentes." },
    { t: "b2-06", q: "Em uma caixa há 10 processos: 4 de enfermeiros e 6 de técnicos. Retirando-se 2 ao acaso, sem reposição, a probabilidade de ambos serem de enfermeiros é 2/15.", g: true, e: "CERTO. 4/10 x 3/9 = 12/90 = 2/15. Por combinações: C(4,2)/C(10,2) = 6/45 = 2/15." },
    { t: "b2-06", q: "Se três fiscalizações independentes têm, cada uma, 20% de chance de encontrar irregularidade, a probabilidade de pelo menos uma irregularidade ser encontrada é 60%.", g: false, e: "ERRADO. Pelo menos uma = 1 - P(nenhuma) = 1 - 0,8³ = 1 - 0,512 = 0,488 = 48,8%. Somar 20% três vezes ignora as sobreposições." },
    { t: "b2-07", q: "A negação da proposição 'Se o profissional pagou a anuidade, então está em situação regular' é 'O profissional pagou a anuidade e não está em situação regular'.", g: true, e: "CERTO. Negação de p -> q é p e não q (único caso em que a condicional é falsa)." },
    { t: "b2-07", q: "A negação de 'Todo enfermeiro inscrito no Coren paga anuidade' é 'Nenhum enfermeiro inscrito no Coren paga anuidade'.", g: false, e: "ERRADO. A negação de 'todo A é B' é 'algum A não é B': 'Algum enfermeiro inscrito no Coren não paga anuidade'." },
    { t: "b2-07", q: "A proposição 'Se o Cofen é uma autarquia federal, então 7 é um número par' tem valor lógico falso.", g: true, e: "CERTO. Antecedente verdadeiro (o Cofen é autarquia federal) e consequente falso (7 é ímpar): V -> F = F." },
    { t: "b2-07", q: "A proposição 'Se chove, então a sessão plenária é adiada' é logicamente equivalente a 'Se a sessão plenária é adiada, então chove'.", g: false, e: "ERRADO. A recíproca (q -> p) não equivale à condicional. Equivalentes a p -> q são a contrapositiva ('se a sessão não é adiada, então não chove') e 'não chove ou a sessão é adiada'." },
    { t: "b2-07", q: "As proposições 'O fiscal autuou a clínica ou notificou o responsável' e 'Se o fiscal não autuou a clínica, então notificou o responsável' são logicamente equivalentes.", g: true, e: "CERTO. p ou q equivale a não p -> q. Ambas são falsas apenas quando o fiscal não autuou e não notificou." },
    { t: "b2-08", q: "Considere o argumento: 'Se o profissional pagou a anuidade, então está regular. O profissional está regular. Logo, o profissional pagou a anuidade.' Esse argumento é válido.", g: false, e: "ERRADO. Falácia da afirmação do consequente: estar regular pode decorrer de outra causa (isenção, por exemplo). A forma p -> q; q; logo p é inválida." },
    { t: "b2-08", q: "Considere o argumento: 'Se o processo foi protocolado, então recebeu número. O processo não recebeu número. Logo, o processo não foi protocolado.' Esse argumento é válido.", g: true, e: "CERTO. Modus tollens: p -> q; não q; logo não p. Forma válida." },
    { t: "b2-08", q: "Das premissas 'Todo fiscal do Coren é enfermeiro' e 'Alguns enfermeiros são docentes', conclui-se validamente que alguns fiscais do Coren são docentes.", g: false, e: "ERRADO. O diagrama permite que o conjunto dos fiscais fique inteiramente fora da interseção enfermeiros-docentes. Nada se conclui sobre fiscais docentes." },
    { t: "b2-08", q: "Um argumento pode ser válido ainda que suas premissas sejam falsas, pois a validade diz respeito à forma lógica, e não à verdade do conteúdo.", g: true, e: "CERTO. Validade: impossibilidade de premissas verdadeiras e conclusão falsa. 'Todo peixe voa; o tubarão é peixe; logo o tubarão voa' é válido, embora com premissa falsa." },
    { t: "b2-09", q: "Na sequência 1, 2, 4, 7, 11, 16, ..., o próximo termo é 22.", g: true, e: "CERTO. As diferenças formam a sequência 1, 2, 3, 4, 5; a próxima diferença é 6: 16 + 6 = 22." },
    { t: "b2-09", q: "Se hoje é quarta-feira, daqui a 100 dias será quinta-feira.", g: false, e: "ERRADO. 100 = 14 x 7 + 2; avançam-se 2 dias a partir de quarta: sexta-feira." },
    { t: "b2-09", q: "Uma sequência de cores vermelho, azul, verde e amarelo repete-se indefinidamente, nessa ordem. A 2026ª cor é azul.", g: true, e: "CERTO. 2026 = 4 x 506 + 2; resto 2 corresponde à 2ª cor do ciclo: azul." },
    { t: "b2-10", q: "Os tempos, em dias, de tramitação de sete processos foram 12, 8, 15, 8, 20, 10 e 11. A média é 12 dias, a mediana é 11 dias e a moda é 8 dias.", g: true, e: "CERTO. Soma = 84; 84/7 = 12. Ordenados: 8, 8, 10, 11, 12, 15, 20; o 4º valor é 11. O 8 aparece duas vezes (moda)." },
    { t: "b2-10", q: "A mediana do conjunto de dados 3, 9, 5, 1 é 7.", g: false, e: "ERRADO. Ordenando: 1, 3, 5, 9. Quantidade par: mediana = (3 + 5)/2 = 4." },
    { t: "b2-10", q: "Na prova discursiva, as notas de um candidato foram 8,0 em conteúdo (peso 7), 6,0 em organização textual (peso 1,5) e 10,0 em domínio da língua (peso 1,5). Sua nota final, pela média ponderada, é 8,0.", g: true, e: "CERTO. (7 x 8 + 1,5 x 6 + 1,5 x 10)/(7 + 1,5 + 1,5) = (56 + 9 + 15)/10 = 80/10 = 8,0." },
    { t: "b2-10", q: "Se, em um gráfico de setores, a categoria 'técnicos de enfermagem' representa 40% dos inscritos, o setor correspondente tem ângulo central de 40 graus.", g: false, e: "ERRADO. 100% correspondem a 360 graus; 40% = 0,4 x 360 = 144 graus." },
    { t: "b2-11", q: "Uma anuidade de R$ 600,00 paga com 4 meses de atraso, a juros simples de 2% ao mês, totaliza R$ 648,00.", g: true, e: "CERTO. J = C i t = 600 x 0,02 x 4 = 48; M = 600 + 48 = 648." },
    { t: "b2-11", q: "No regime de juros compostos, a taxa de 10% ao semestre equivale à taxa de 20% ao ano.", g: false, e: "ERRADO. Equivalência composta: (1,10)² - 1 = 1,21 - 1 = 0,21 = 21% ao ano. A proporcionalidade (20%) vale apenas para juros simples." },
    { t: "b2-11", q: "Um capital de R$ 1.000,00 aplicado a juros compostos de 10% ao ano produz, ao final de 3 anos, montante de R$ 1.331,00.", g: true, e: "CERTO. M = 1.000 x 1,1³ = 1.000 x 1,331 = 1.331. (1,1² = 1,21; 1,21 x 1,1 = 1,331.)" },
    { t: "b2-11", q: "Um título de valor nominal R$ 2.000,00, descontado 3 meses antes do vencimento à taxa de 2% ao mês pelo desconto comercial simples, gera desconto de R$ 120,00.", g: true, e: "CERTO. Desconto comercial: D = N i t = 2.000 x 0,02 x 3 = 120. Valor atual = 1.880." },
    { t: "b2-11", q: "A juros simples, um capital aplicado a 5% ao mês dobra de valor em 10 meses.", g: false, e: "ERRADO. M = 2C exige i t = 1; 0,05 x t = 1; t = 20 meses." }
  ],
  simulado: [
    { t: "b2-01", q: "Em um Coren, 60 fiscais participaram de pelo menos um de dois cursos: 42 fizeram o curso de legislação e 35 fizeram o curso de informática. Logo, 17 fiscais fizeram ambos os cursos.", g: true, e: "CERTO. n(L U I) = 60 = 42 + 35 - x; x = 77 - 60 = 17." },
    { t: "b2-02", q: "Em uma planilha de anuidades, o valor de R$ 480,00 sofreu dois aumentos sucessivos de 10%. O valor final é R$ 576,00.", g: false, e: "ERRADO. 480 x 1,1 x 1,1 = 480 x 1,21 = 580,80. Somar 10% + 10% = 20% (576) ignora o efeito composto." },
    { t: "b2-02", q: "Três fiscais lavram, em conjunto, 45 autos por semana. Mantido o ritmo individual, cinco fiscais lavram 75 autos por semana.", g: true, e: "CERTO. Grandezas diretamente proporcionais: 3/5 = 45/x; x = 5 x 45/3 = 75." },
    { t: "b2-03", q: "Em uma reunião com 40 participantes, entre enfermeiros e técnicos, o número de enfermeiros era o triplo do de técnicos. Havia, portanto, 30 enfermeiros.", g: true, e: "CERTO. e + t = 40 e e = 3t: 3t + t = 40; t = 10; e = 30." },
    { t: "b2-03", q: "A equação x² + 2x - 15 = 0 possui raízes -3 e 5.", g: false, e: "ERRADO. Soma das raízes = -b/a = -2 e produto = c/a = -15: as raízes são 3 e -5 (3 + (-5) = -2; 3 x (-5) = -15). Com -3 e 5 a soma seria +2." },
    { t: "b2-04", q: "Se uma campanha de regularização registra 25 adesões na primeira semana e esse número dobra a cada semana, o total acumulado de adesões em 6 semanas é 1.575.", g: true, e: "CERTO. PG com a_1 = 25 e q = 2: S_6 = 25 (2 elevado a 6 - 1)/(2 - 1) = 25 x 63 = 1.575." },
    { t: "b2-05", q: "O número de maneiras de escolher presidente, secretário e tesoureiro, cargos distintos, entre 9 conselheiros é 84.", g: false, e: "ERRADO. Cargos distintos: a ordem importa. A(9,3) = 9 x 8 x 7 = 504. O valor 84 é o número de comissões (combinações)." },
    { t: "b2-05", q: "A palavra COFEN possui 120 anagramas, dos quais 48 começam por vogal.", g: true, e: "CERTO. 5 letras distintas: 5! = 120. Começando por vogal (O ou E): 2 x 4! = 2 x 24 = 48." },
    { t: "b2-06", q: "Ao lançar três moedas honestas, a probabilidade de obter pelo menos uma cara é 3/8.", g: false, e: "ERRADO. P(pelo menos uma cara) = 1 - P(nenhuma cara) = 1 - 1/8 = 7/8. O valor 3/8 é a probabilidade de exatamente duas caras (ou exatamente uma)." },
    { t: "b2-06", q: "Em um Coren, 60% dos inscritos são técnicos e 40% são enfermeiros; 10% dos técnicos e 5% dos enfermeiros estão inadimplentes. Escolhido um inscrito ao acaso, a probabilidade de ele estar inadimplente é 8%.", g: true, e: "CERTO. 0,6 x 0,10 + 0,4 x 0,05 = 0,06 + 0,02 = 0,08 = 8%." },
    { t: "b2-07", q: "A negação da proposição 'O fiscal autuou a clínica e notificou o responsável' é 'O fiscal não autuou a clínica e não notificou o responsável'.", g: false, e: "ERRADO. De Morgan: não(p e q) = não p OU não q: 'O fiscal não autuou a clínica ou não notificou o responsável'." },
    { t: "b2-07", q: "Sendo p a proposição '2 + 2 = 5' e q a proposição 'Brasília é a capital do Brasil', a proposição 'se p, então q' é verdadeira.", g: true, e: "CERTO. Antecedente falso torna a condicional verdadeira (F -> V = V), independentemente do consequente." },
    { t: "b2-07", q: "A proposição 'Ser inscrito no Coren é condição necessária para exercer a enfermagem' equivale a 'Se a pessoa exerce a enfermagem, então é inscrita no Coren'.", g: true, e: "CERTO. Em p -> q, q é condição necessária para p. 'Inscrito' é necessário para 'exercer': exercer -> inscrito." },
    { t: "b2-08", q: "Considere o argumento: 'Se é enfermeiro, é inscrito no Coren. Se é inscrito no Coren, paga anuidade. Logo, se é enfermeiro, paga anuidade.' Esse argumento é válido.", g: true, e: "CERTO. Silogismo hipotético (transitividade da condicional): p -> q; q -> r; logo p -> r." },
    { t: "b2-08", q: "O argumento 'Nas três clínicas visitadas este mês havia irregularidades; logo, todas as clínicas do estado têm irregularidades' é um argumento dedutivo válido.", g: false, e: "ERRADO. É um argumento indutivo (generalização a partir de casos), que não se avalia como válido ou inválido, mas como forte ou fraco; neste caso, é fraco (amostra pequena)." },
    { t: "b2-09", q: "Um cubo de madeira 3 x 3 x 3 é montado com 27 cubinhos e tem toda a superfície externa pintada. Exatamente 8 cubinhos ficam com três faces pintadas e 1 cubinho não recebe tinta.", g: true, e: "CERTO. Vértices: 8 (três faces). Arestas: 12 (duas faces). Centros de face: 6 (uma face). Centro do cubo: 1 (nenhuma). 8 + 12 + 6 + 1 = 27." },
    { t: "b2-10", q: "A média de idade de 4 fiscais é 40 anos. Se um quinto fiscal, de 50 anos, ingressa no grupo, a nova média passa a ser 45 anos.", g: false, e: "ERRADO. Soma inicial = 4 x 40 = 160; nova soma = 210; nova média = 210/5 = 42 anos." },
    { t: "b2-10", q: "Em uma distribuição com os valores 2, 4, 4, 6 e 9, a média é 5 e a variância populacional é 5,6.", g: true, e: "CERTO. Média = 25/5 = 5. Desvios: -3, -1, -1, 1, 4; quadrados: 9, 1, 1, 1, 16; soma 28; variância = 28/5 = 5,6." },
    { t: "b2-11", q: "Para dispor de R$ 1.210,00 daqui a dois anos, a juros compostos de 10% ao ano, é necessário aplicar hoje R$ 1.000,00.", g: true, e: "CERTO. C = M/(1 + i) elevado a t = 1.210/1,1² = 1.210/1,21 = 1.000." },
    { t: "b2-11", q: "A taxa nominal de 24% ao ano com capitalização mensal corresponde a uma taxa efetiva anual de exatamente 24%.", g: false, e: "ERRADO. A taxa mensal é 24/12 = 2%; a efetiva anual é 1,02 elevado a 12 - 1, aproximadamente 26,8%, superior aos 24% nominais." },
    { t: "b2-11", q: "Para o mesmo valor nominal, a mesma taxa e o mesmo prazo, o desconto comercial simples é maior que o desconto racional simples.", g: true, e: "CERTO. O comercial incide sobre o valor nominal (maior); o racional, sobre o valor atual (menor). Ex.: N = 2.000, 2% a.m., 3 meses: comercial 120; racional 2.000 - 2.000/1,06 = 113,21 aproximadamente." }
  ]
});

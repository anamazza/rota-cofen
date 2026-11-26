ROTA.add({
  bloco: "B3",
  nome: "Noções de Informática",
  temas: [
    { id: "b3-01", nome: "Hardware, software e periféricos", edital: "19.2.2.3" },
    { id: "b3-02", nome: "Sistemas operacionais Windows 10 e 11", edital: "19.2.2.3" },
    { id: "b3-03", nome: "Dispositivos móveis: Android e iOS", edital: "19.2.2.3" },
    { id: "b3-04", nome: "Editores de texto: Word e Google Docs", edital: "19.2.2.3" },
    { id: "b3-05", nome: "Planilhas: Excel e Google Sheets, fórmulas básicas", edital: "19.2.2.3" },
    { id: "b3-06", nome: "Apresentações (PowerPoint e Slides) e colaboração (Teams e Meet)", edital: "19.2.2.3" },
    { id: "b3-07", nome: "Redes, internet, intranet e navegadores", edital: "19.2.2.3" },
    { id: "b3-08", nome: "Correio eletrônico (Outlook e webmail) e sites de busca", edital: "19.2.2.3" },
    { id: "b3-09", nome: "Arquivos e pastas; armazenamento em nuvem (OneDrive e Google Drive)", edital: "19.2.2.3" },
    { id: "b3-10", nome: "Segurança da informação: malware, antivírus, firewall, phishing e backup", edital: "19.2.2.3" },
    { id: "b3-11", nome: "Noções de inteligência artificial e computação em nuvem", edital: "19.2.2.3" }
  ],
  resumos: [
    {
      id: "b3-01",
      tit: "Hardware, software e periféricos",
      sub: "Componentes do computador, unidades de medida, tipos de software e dispositivos de entrada e saída",
      tags: "hardware software periféricos cpu processador memoria ram rom ssd hd placa mae entrada saida bit byte sistema operacional aplicativo firmware",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Hardware</b> é a parte física (processador, memória, disco, teclado); <b>software</b> é a parte lógica (programas e dados). O <b>processador (CPU)</b> executa instruções; a <b>memória RAM</b> guarda temporariamente o que está em uso (volátil: apaga ao desligar); o <b>armazenamento</b> (HD, SSD) guarda permanentemente. <b>Periféricos</b> são dispositivos de <b>entrada</b> (teclado, mouse, scanner, microfone, webcam), <b>saída</b> (monitor, impressora, caixas de som) ou <b>entrada e saída</b> (tela sensível ao toque, impressora multifuncional, pen drive, placa de rede).</p>
<h4>Componentes internos</h4>
<div class="tbwrap"><table><tr><th>Componente</th><th>Função</th><th>Observação de prova</th></tr>
<tr><td>CPU (processador)</td><td>Executa instruções; unidade de controle + unidade lógica e aritmética (ULA) + registradores</td><td>Velocidade em GHz; núcleos (cores); cache (memória rápida dentro da CPU)</td></tr>
<tr><td>RAM</td><td>Memória principal, de trabalho, volátil</td><td>Mais RAM = mais programas abertos sem lentidão; não é armazenamento</td></tr>
<tr><td>ROM / firmware (BIOS/UEFI)</td><td>Memória não volátil com instruções de inicialização</td><td>UEFI substitui a BIOS tradicional; Windows 11 exige UEFI e TPM 2.0</td></tr>
<tr><td>HD (disco rígido)</td><td>Armazenamento magnético, partes móveis</td><td>Mais barato por GB, mais lento, mais frágil</td></tr>
<tr><td>SSD</td><td>Armazenamento em memória flash, sem partes móveis</td><td>Muito mais rápido e silencioso; NVMe é mais rápido que SATA</td></tr>
<tr><td>Placa-mãe</td><td>Interliga todos os componentes</td><td>Chipset, slots de memória, conectores SATA, M.2, USB</td></tr>
<tr><td>Placa de vídeo (GPU)</td><td>Processa imagens</td><td>Integrada (na CPU) ou dedicada</td></tr>
<tr><td>Fonte</td><td>Converte energia da tomada</td><td>Potência em watts</td></tr>
</table></div>
<h4>Unidades de medida</h4>
<p>1 <b>bit</b> é a menor unidade (0 ou 1). 1 <b>byte</b> = 8 bits (um caractere). Múltiplos: KB (mil bytes, ou 1.024), MB (mil KB), GB (mil MB), TB (mil GB). Um documento Word simples tem dezenas de KB; uma foto de celular, alguns MB; um filme em HD, alguns GB; um disco atual, 500 GB a 2 TB. Velocidade de rede mede-se em <b>bits por segundo</b> (Mbps): 100 Mbps = 12,5 MB/s.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'A memória RAM armazena permanentemente os arquivos do usuário': ERRADO (volátil; armazenamento é HD/SSD). 'Um arquivo de 8 megabits tem 8 megabytes': ERRADO (1 MB = 8 Mb; 8 Mb = 1 MB). 'O SSD é mais lento que o HD por não ter partes móveis': ERRADO (é mais rápido justamente por isso). 'O pen drive é periférico apenas de entrada': ERRADO (entrada e saída).</div>
<h4>Portas e conexões</h4>
<ul>
<li><b>USB</b> (A, C; versões 2.0, 3.x): periféricos em geral; USB-C é reversível e também transmite vídeo e energia.</li>
<li><b>HDMI</b> e <b>DisplayPort</b>: vídeo e áudio digital para monitores e projetores. <b>VGA</b>: vídeo analógico, legado.</li>
<li><b>RJ-45 (Ethernet)</b>: rede cabeada. <b>Wi-Fi</b> e <b>Bluetooth</b>: sem fio (Bluetooth para curto alcance: fones, teclados).</li>
<li><b>Thunderbolt</b>: alta velocidade, usa conector USB-C.</li>
</ul>
<h4>Tipos de software</h4>
<div class="tbwrap"><table><tr><th>Tipo</th><th>O que é</th><th>Exemplos</th></tr>
<tr><td>Sistema operacional</td><td>Gerencia hardware e serve de base aos programas</td><td>Windows 10/11, Linux, macOS, Android, iOS</td></tr>
<tr><td>Aplicativo</td><td>Executa tarefas do usuário</td><td>Word, Excel, Chrome, Outlook, Teams</td></tr>
<tr><td>Utilitário</td><td>Manutenção e apoio</td><td>Antivírus, compactador (ZIP), desfragmentador, backup</td></tr>
<tr><td>Driver</td><td>Permite ao SO controlar um dispositivo</td><td>Driver da impressora, da placa de vídeo</td></tr>
<tr><td>Firmware</td><td>Software gravado no hardware</td><td>BIOS/UEFI, firmware do roteador</td></tr>
</table></div>
<p>Licenças: <b>proprietário</b> (Windows, Office: código fechado, licença paga), <b>software livre / código aberto</b> (Linux, LibreOffice: pode ser usado, estudado, modificado e distribuído), <b>freeware</b> (gratuito, mas fechado), <b>shareware</b> (período de teste), <b>SaaS</b> (software como serviço, por assinatura, na nuvem: Microsoft 365, Google Workspace).</p>
<h4>Periféricos: classificação</h4>
<ul>
<li><b>Entrada</b>: teclado, mouse, scanner, leitor de código de barras, microfone, webcam, leitor biométrico, mesa digitalizadora.</li>
<li><b>Saída</b>: monitor, projetor, impressora, caixas de som, fones.</li>
<li><b>Entrada e saída (híbridos)</b>: tela sensível ao toque, impressora multifuncional (imprime e digitaliza), modem/placa de rede, pen drive e discos externos (dispositivos de armazenamento), headset com microfone.</li>
<li>Impressoras: <b>jato de tinta</b> (cartuchos, custo por página maior), <b>laser</b> (toner, mais rápida, ideal para escritórios), <b>térmica</b> (recibos, etiquetas), <b>matricial</b> (impacto, formulários com carbono). Resolução em <b>dpi</b> (pontos por polegada); velocidade em <b>ppm</b> (páginas por minuto).</li>
<li>Monitores: resolução em pixels (Full HD = 1920 x 1080; 4K = 3840 x 2160); tamanho em polegadas (diagonal).</li>
</ul>
<h4>No cotidiano da autarquia</h4>
<p>Uma estação de trabalho típica do setor jurídico: computador com SSD de 256 GB ou mais, 8 a 16 GB de RAM, dois monitores, impressora laser compartilhada em rede, scanner para digitalização de processos físicos, leitor de certificado digital (token USB) para assinar petições no PJe. O <b>token</b> é dispositivo de entrada que armazena o certificado digital; o <b>certificado</b> em si é software (arquivo criptográfico).</p>
`
    },
    {
      id: "b3-02",
      tit: "Windows 10 e 11",
      sub: "Interface, Explorador de Arquivos, atalhos, contas e configurações",
      tags: "windows 10 11 explorador de arquivos atalhos teclado area de trabalho menu iniciar barra de tarefas lixeira configuracoes contas usuario bitlocker windows update",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>Windows 10 (2015) e Windows 11 (2021) são sistemas operacionais da Microsoft com a mesma base. O 11 trouxe menu Iniciar <b>centralizado</b>, cantos arredondados, <b>Snap Layouts</b> (layouts de ajuste de janelas), widgets, integração com Teams e Copilot, exigência de <b>TPM 2.0</b> e UEFI com Secure Boot, e fim do Internet Explorer (substituído pelo Edge). O Windows 10 encerrou o suporte padrão em outubro de 2025. A prova cobra <b>atalhos de teclado</b>, operações no <b>Explorador de Arquivos</b>, lixeira, contas de usuário e configurações.</p>
<h4>Atalhos essenciais</h4>
<div class="tbwrap"><table><tr><th>Atalho</th><th>Ação</th><th>Atalho</th><th>Ação</th></tr>
<tr><td>Ctrl + C / X / V</td><td>Copiar / recortar / colar</td><td>Ctrl + Z / Y</td><td>Desfazer / refazer</td></tr>
<tr><td>Ctrl + A</td><td>Selecionar tudo</td><td>Ctrl + S</td><td>Salvar</td></tr>
<tr><td>Ctrl + P</td><td>Imprimir</td><td>Ctrl + F</td><td>Localizar</td></tr>
<tr><td>Alt + Tab</td><td>Alternar entre janelas abertas</td><td>Alt + F4</td><td>Fechar janela / programa</td></tr>
<tr><td>Win + E</td><td>Abrir Explorador de Arquivos</td><td>Win + D</td><td>Mostrar área de trabalho</td></tr>
<tr><td>Win + L</td><td>Bloquear a tela</td><td>Win + I</td><td>Configurações</td></tr>
<tr><td>Win + Tab</td><td>Visão de tarefas (áreas de trabalho virtuais)</td><td>Win + seta</td><td>Ajustar janela a um lado / maximizar / minimizar</td></tr>
<tr><td>Win + Shift + S</td><td>Captura de tela (Ferramenta de Recorte)</td><td>PrtScn</td><td>Captura a tela inteira para a área de transferência</td></tr>
<tr><td>Win + V</td><td>Histórico da área de transferência</td><td>Win + .</td><td>Painel de emojis</td></tr>
<tr><td>Ctrl + Shift + Esc</td><td>Gerenciador de Tarefas</td><td>Ctrl + Alt + Del</td><td>Tela de segurança (bloquear, trocar usuário, Gerenciador)</td></tr>
<tr><td>F2</td><td>Renomear item selecionado</td><td>F5</td><td>Atualizar</td></tr>
<tr><td>Delete</td><td>Enviar para a Lixeira</td><td>Shift + Delete</td><td>Excluir permanentemente (sem Lixeira)</td></tr>
<tr><td>Win + R</td><td>Executar</td><td>Win + X</td><td>Menu rápido (link) de ferramentas</td></tr>
</table></div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Ctrl + Z refaz a última ação desfeita': ERRADO (Ctrl + Z desfaz; Ctrl + Y refaz). 'Alt + F4 fecha apenas a guia atual do navegador': ERRADO (fecha a janela/programa; Ctrl + W fecha a guia). 'Shift + Delete envia o arquivo para a Lixeira': ERRADO (exclui permanentemente). 'Win + L faz logoff': ERRADO (bloqueia a sessão, mantendo os programas abertos).</div>
<h4>Explorador de Arquivos</h4>
<ul>
<li>Painel de navegação: Acesso rápido / Início, OneDrive, Este Computador, Rede. Barra de endereço mostra o caminho (C:\\Users\\nome\\Documents).</li>
<li>Modos de exibição: ícones, lista, detalhes (permite ordenar por nome, data, tipo, tamanho).</li>
<li><b>Arrastar</b> com o mouse: na mesma unidade, <b>move</b>; entre unidades diferentes, <b>copia</b>. Ctrl + arrastar sempre copia; Shift + arrastar sempre move; Alt + arrastar cria atalho.</li>
<li>Seleção múltipla: Ctrl + clique (itens separados); Shift + clique (intervalo).</li>
<li>Windows 11: Explorador com <b>guias (abas)</b>, menu de contexto simplificado (botão 'Mostrar mais opções' para o menu completo), botão Início em vez de Acesso rápido.</li>
<li>Pesquisa: caixa no canto superior direito; curingas: * (qualquer sequência) e ? (um caractere); 'tipo:pdf', 'data:ontem', 'tamanho:grande'.</li>
<li>Exibir extensões de arquivo e itens ocultos: menu Exibir > Mostrar.</li>
</ul>
<h4>Lixeira</h4>
<p>Arquivos excluídos do disco local vão para a Lixeira e podem ser restaurados. <b>Não</b> vão para a Lixeira: arquivos excluídos de pen drives e unidades removíveis, de unidades de rede, excluídos com Shift + Delete, ou maiores que a capacidade configurada da Lixeira. Esvaziar a Lixeira exclui definitivamente. A Lixeira tem tamanho máximo configurável por unidade.</p>
<h4>Contas, segurança e configurações</h4>
<ul>
<li>Tipos de conta: <b>Administrador</b> (instala programas, altera configurações do sistema) e <b>Usuário padrão</b>. Contas podem ser locais ou Microsoft (sincronizam configurações e OneDrive). Em empresas, contas de domínio (Active Directory / Entra ID).</li>
<li><b>Controle de Conta de Usuário (UAC)</b>: pede confirmação para ações administrativas.</li>
<li><b>Windows Hello</b>: login por PIN, biometria facial ou digital.</li>
<li><b>BitLocker</b>: criptografia de disco inteiro (edições Pro/Enterprise; o 11 Home tem criptografia de dispositivo).</li>
<li><b>Windows Update</b>: atualizações automáticas; patches de segurança mensais ('Patch Tuesday').</li>
<li><b>Segurança do Windows</b> (Microsoft Defender): antivírus e firewall integrados.</li>
<li><b>Configurações</b> (Win + I) substitui progressivamente o Painel de Controle: Sistema, Dispositivos, Rede, Contas, Privacidade, Atualização.</li>
<li><b>Gerenciador de Tarefas</b>: processos, desempenho, aplicativos de inicialização; finalizar programa travado.</li>
<li><b>Ponto de restauração</b>: desfaz alterações do sistema sem afetar arquivos pessoais. <b>Restaurar o PC</b>: reinstala o Windows, com opção de manter arquivos.</li>
</ul>
<h4>Área de trabalho e janelas</h4>
<p>Barra de tarefas: botão Iniciar, pesquisa, aplicativos fixados, área de notificação (relógio, rede, som, bateria), Visão de tarefas. <b>Áreas de trabalho virtuais</b> (Win + Ctrl + D cria nova) organizam janelas em grupos. <b>Snap</b>: arrastar janela para a borda ajusta a metade da tela; no 11, passar o mouse sobre o botão maximizar mostra os layouts. Atalhos de arquivo (ícone com seta) apontam para o original: excluir o atalho não exclui o arquivo.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Ao arrastar um arquivo da pasta Documentos para um pen drive, o arquivo é movido': ERRADO (entre unidades diferentes, o padrão é copiar). 'Arquivos excluídos de um pen drive podem ser recuperados na Lixeira': ERRADO. 'O Windows 11 pode ser instalado em qualquer computador que rode o Windows 10': ERRADO (exige TPM 2.0, UEFI/Secure Boot e processador compatível). 'Excluir um atalho da área de trabalho exclui o programa': ERRADO.</div>
`
    },
    {
      id: "b3-03",
      tit: "Dispositivos móveis: Android e iOS",
      sub: "Sistemas, lojas de aplicativos, permissões, segurança e sincronização",
      tags: "android ios smartphone tablet google play app store permissoes aplicativos atualizacao biometria backup icloud sincronizacao",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Android</b> é o sistema operacional do Google, de código aberto, usado por muitos fabricantes (Samsung, Motorola, Xiaomi); aplicativos vêm da <b>Google Play Store</b> e podem ser instalados por APK (fora da loja, com risco). <b>iOS</b> é o sistema fechado da Apple, exclusivo do iPhone (o iPad usa iPadOS); aplicativos só pela <b>App Store</b>. Ambos usam contas (Google / Apple ID) para sincronizar contatos, fotos, e-mails e backups na nuvem (Google Drive / iCloud). A prova cobra permissões de aplicativos, atualizações, bloqueio de tela, backup e boas práticas de segurança.</p>
<h4>Comparativo</h4>
<div class="tbwrap"><table><tr><th>Aspecto</th><th>Android</th><th>iOS</th></tr>
<tr><td>Desenvolvedor</td><td>Google (código aberto, AOSP)</td><td>Apple (código fechado)</td></tr>
<tr><td>Fabricantes</td><td>Diversos</td><td>Só Apple</td></tr>
<tr><td>Loja oficial</td><td>Google Play</td><td>App Store</td></tr>
<tr><td>Instalação fora da loja</td><td>Possível (APK, 'fontes desconhecidas'), com risco</td><td>Não permitida por padrão</td></tr>
<tr><td>Conta</td><td>Conta Google</td><td>Apple ID (Conta Apple)</td></tr>
<tr><td>Nuvem nativa</td><td>Google Drive / Google Fotos / Google One</td><td>iCloud</td></tr>
<tr><td>Assistente</td><td>Google Assistente / Gemini</td><td>Siri</td></tr>
<tr><td>Navegador padrão</td><td>Chrome</td><td>Safari</td></tr>
<tr><td>Loja de arquivos</td><td>Gerenciador 'Arquivos' / 'Files by Google'</td><td>App 'Arquivos'</td></tr>
<tr><td>Localizar aparelho</td><td>'Encontre Meu Dispositivo' (Find My Device)</td><td>'Buscar' (Find My)</td></tr>
<tr><td>Transferência rápida</td><td>Quick Share (antigo Nearby Share)</td><td>AirDrop</td></tr>
</table></div>
<h4>Permissões de aplicativos</h4>
<p>Aplicativos pedem acesso a câmera, microfone, localização, contatos, armazenamento, notificações. Boas práticas: conceder só o necessário ('permitir apenas durante o uso do app'), revisar permissões em Configurações > Apps / Privacidade, desconfiar de app de lanterna que pede acesso a contatos. Ambos os sistemas mostram indicador (ponto verde/laranja) quando câmera ou microfone estão em uso.</p>
<h4>Segurança no celular</h4>
<ul>
<li><b>Bloqueio de tela</b>: PIN, senha, padrão, biometria (digital, Face ID / desbloqueio facial). Biometria é conveniência; o PIN continua sendo o fator de recuperação.</li>
<li><b>Atualizações</b> do sistema e dos apps corrigem vulnerabilidades; aparelhos sem atualização ficam expostos.</li>
<li><b>Criptografia</b> do armazenamento é padrão nos dois sistemas atuais.</li>
<li><b>Autenticação em dois fatores</b> (2FA) na conta Google / Apple; aplicativos autenticadores (Google Authenticator, Microsoft Authenticator) geram códigos temporários; SMS é o fator mais fraco (sujeito a clonagem de chip, 'SIM swap').</li>
<li><b>Apps de fontes desconhecidas</b> e 'root'/'jailbreak' removem proteções e são vetores de malware.</li>
<li><b>Golpes comuns</b>: links por SMS (smishing) e WhatsApp, falsas centrais de atendimento, QR codes maliciosos, aplicativos falsos de bancos. Nunca informar códigos de verificação recebidos por SMS a terceiros.</li>
<li>Em caso de perda ou roubo: localizar, bloquear e apagar remotamente pelo Find My Device / Buscar; bloquear o chip na operadora; o programa 'Celular Seguro' do governo federal centraliza o bloqueio.</li>
<li><b>Modo avião</b> desliga rádios (celular, Wi-Fi, Bluetooth); <b>Não perturbe</b> silencia notificações.</li>
</ul>
<h4>Produtividade móvel no trabalho</h4>
<ul>
<li>Apps do Microsoft 365 (Outlook, Teams, Word, Excel, OneDrive) e do Google Workspace (Gmail, Meet, Docs, Drive) funcionam nas duas plataformas, com edição e sincronização em nuvem.</li>
<li><b>MDM</b> (gerenciamento de dispositivos móveis, como Intune): a organização pode exigir PIN, criptografia, separar o perfil de trabalho (Android: 'perfil de trabalho') e apagar dados corporativos remotamente.</li>
<li>Assinatura digital e gov.br: o app gov.br permite assinatura eletrônica avançada; certificados em nuvem (BirdID, SafeID) permitem assinar no PJe pelo celular.</li>
<li>Hotspot (roteador pessoal) compartilha a conexão de dados do celular via Wi-Fi.</li>
<li>Captura de tela: Android, geralmente liga/desliga + volume para baixo; iPhone, botão lateral + volume para cima.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'O iOS é um sistema de código aberto utilizado por diversos fabricantes': ERRADO (descreve o Android). 'No iPhone é possível instalar aplicativos a partir de arquivos APK': ERRADO (APK é formato Android; iOS usa a App Store). 'A biometria dispensa qualquer outra forma de bloqueio': ERRADO (PIN/senha continuam obrigatórios como alternativa). 'Autenticação por SMS é o segundo fator mais seguro': ERRADO (é o mais vulnerável; prefira app autenticador ou chave física).</div>
<h4>Conectividade</h4>
<p>Redes móveis: 4G (LTE) e 5G (maior velocidade e menor latência). Wi-Fi: prefira redes conhecidas; redes públicas abertas expõem o tráfego; use VPN corporativa para acessar a intranet da autarquia. <b>NFC</b>: pagamento por aproximação. <b>Bluetooth</b>: fones, relógios; mantenha desativado quando não usar. <b>eSIM</b>: chip virtual.</p>
`
    },
    {
      id: "b3-04",
      tit: "Editores de texto: Word e Google Docs",
      sub: "Formatação, estilos, revisão, controle de alterações, atalhos e colaboração",
      tags: "word google docs formatacao estilos sumario cabecalho rodape controle de alteracoes comentarios atalhos mala direta pdf quebra de pagina secao",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>Word (Microsoft 365, formato .docx) e Google Docs (navegador, salvamento automático no Drive) servem para criar ofícios, memorandos e pareceres. A prova cobra <b>atalhos</b>, <b>formatação</b> (fonte, parágrafo, estilos), <b>revisão</b> (controle de alterações, comentários, ortografia), <b>inserção</b> (tabelas, sumário, cabeçalho, rodapé, quebras), <b>salvar/exportar</b> (PDF) e <b>colaboração</b> (compartilhar, coeditar). No Docs, todo trabalho é salvo automaticamente e o histórico de versões é nativo; no Word, o salvamento automático depende de o arquivo estar no OneDrive/SharePoint.</p>
<h4>Atalhos (Word / Docs)</h4>
<div class="tbwrap"><table><tr><th>Atalho</th><th>Ação</th><th>Atalho</th><th>Ação</th></tr>
<tr><td>Ctrl + N / Ctrl + I / Ctrl + S</td><td>Negrito / itálico / sublinhado (Word em português). No Docs: Ctrl + B / I / U</td><td>Ctrl + B (Word PT)</td><td>Salvar (no Word em português, Ctrl + B = salvar; Ctrl + S = sublinhado)</td></tr>
<tr><td>Ctrl + Z / Ctrl + R (Word PT) ou Ctrl + Y</td><td>Desfazer / refazer</td><td>Ctrl + L (Word PT) / Ctrl + F (Docs)</td><td>Localizar</td></tr>
<tr><td>Ctrl + U (Word PT) / Ctrl + H (Docs)</td><td>Localizar e substituir</td><td>Ctrl + E / Ctrl + Q / Ctrl + G / Ctrl + J (Word PT)</td><td>Centralizar / alinhar à esquerda / à direita / justificar. No Docs: Ctrl + Shift + E / L / R / J</td></tr>
<tr><td>Ctrl + Enter</td><td>Quebra de página</td><td>Shift + Enter</td><td>Quebra de linha (sem novo parágrafo)</td></tr>
<tr><td>Ctrl + P</td><td>Imprimir</td><td>Ctrl + A (Word PT) = Abrir; Ctrl + T (Word PT) = selecionar tudo</td><td>No Docs: Ctrl + A = selecionar tudo</td></tr>
<tr><td>Ctrl + K</td><td>Inserir hiperlink</td><td>Ctrl + Alt + M (Docs)</td><td>Inserir comentário</td></tr>
<tr><td>Ctrl + Shift + C / V (Word)</td><td>Copiar / colar formatação (Pincel)</td><td>F7 (Word)</td><td>Ortografia e gramática</td></tr>
<tr><td>Ctrl + = / Ctrl + Shift + =</td><td>Subscrito / sobrescrito (Word)</td><td>Ctrl + Shift + 8 (Docs)</td><td>Lista com marcadores</td></tr>
</table></div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>No Word em <b>português do Brasil</b>, Ctrl + B salva e Ctrl + N aplica negrito; Ctrl + S sublinha. A banca mistura a versão em inglês (Ctrl + S salva, Ctrl + B negrito). Quando o item não especifica idioma, a Quadrix costuma considerar a versão em português. Fique atento ao enunciado: 'Word 365 em português'.</div>
<h4>Formatação e estilos</h4>
<ul>
<li><b>Fonte</b>: tipo, tamanho (em pontos), cor, efeitos. Padrão sugerido para ofícios pelo Manual de Redação: Calibri ou Carlito 12, espaçamento entre linhas simples, margens 3 cm (esquerda) e 1,5 cm (direita).</li>
<li><b>Parágrafo</b>: alinhamento (esquerda, centralizado, direita, justificado), recuo (primeira linha, esquerda, direita, deslocamento), espaçamento antes/depois e entre linhas, marcadores e numeração.</li>
<li><b>Estilos</b> (Título 1, Título 2, Normal): aplicam conjunto de formatação e permitem gerar <b>sumário automático</b> (Referências > Sumário no Word; Inserir > Sumário no Docs) e navegação pelo painel de estrutura.</li>
<li><b>Pincel de formatação</b> copia a formatação de um trecho para outro.</li>
<li><b>Quebras</b>: de página (Ctrl + Enter), de seção (permite orientação, margens, cabeçalhos e numeração diferentes em partes do mesmo documento), de coluna.</li>
<li><b>Cabeçalho e rodapé</b>: repetem-se em todas as páginas; número de página, logotipo. 'Diferente na primeira página' para a página com o brasão.</li>
<li><b>Tabelas</b>: inserir, mesclar células, repetir linha de cabeçalho, converter texto em tabela.</li>
<li><b>Marca d'água</b>, <b>bordas</b>, <b>colunas</b>, <b>letra capitular</b>, <b>hifenização</b>.</li>
</ul>
<h4>Revisão e colaboração</h4>
<ul>
<li><b>Controle de alterações</b> (Word: Revisão > Controlar Alterações, Ctrl + Shift + E; Docs: modo 'Sugestão'): registra inserções e exclusões para aceitar ou rejeitar. Essencial na revisão de minutas de contratos e pareceres.</li>
<li><b>Comentários</b>: anotações à margem, com menção a colegas (@nome) e resolução de threads.</li>
<li><b>Comparar</b> documentos (Word) mostra diferenças entre duas versões.</li>
<li><b>Histórico de versões</b>: Docs (Arquivo > Histórico de versões) e Word em OneDrive/SharePoint permitem restaurar versões anteriores.</li>
<li><b>Coautoria em tempo real</b>: vários usuários editam simultaneamente; cursores coloridos identificam cada um.</li>
<li><b>Compartilhar</b>: definir se o colaborador pode visualizar, comentar ou editar; link com acesso restrito ou 'qualquer pessoa com o link'.</li>
<li><b>Verificação ortográfica</b>: sublinhado vermelho (ortografia) e azul (gramática/estilo) no Word; no Docs, vermelho e azul também. O Editor do Word e as sugestões do Docs usam IA.</li>
<li><b>Proteger documento</b>: restringir edição, marcar como final, senha de abertura.</li>
</ul>
<h4>Salvar e exportar</h4>
<p>Formatos: <b>.docx</b> (padrão Word), .doc (legado), <b>.pdf</b> (preserva layout; ideal para envio e publicação), .odt (OpenDocument, LibreOffice), .txt (sem formatação), .rtf. 'Salvar como' muda nome, local ou formato; 'Exportar' gera PDF/XPS. No Docs: Arquivo > Fazer download > PDF/Word. O Docs abre e converte .docx; a conversão pode alterar formatação. Google Docs não tem botão Salvar: salva a cada alteração.</p>
<h4>Mala direta e modelos</h4>
<p><b>Mala direta</b> (Word: Correspondências) gera ofícios ou etiquetas personalizados a partir de uma lista (Excel) de destinatários: um ofício-padrão de cobrança de anuidade pode ser enviado a centenas de inscritos com nome e valor individualizados. <b>Modelos</b> (.dotx) padronizam cabeçalho, fontes e estilos do órgão.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'O Google Docs exige que o usuário salve o documento periodicamente com Ctrl + S': ERRADO (salvamento automático). 'A quebra de seção permite numerar páginas de forma distinta em partes do documento': CERTO. 'O controle de alterações exclui definitivamente o texto apagado': ERRADO (marca para aceitação ou rejeição). 'Um arquivo .docx não pode ser aberto no Google Docs': ERRADO.</div>
`
    },
    {
      id: "b3-05",
      tit: "Planilhas: Excel e Google Sheets",
      sub: "Referências, fórmulas básicas (SOMA, MÉDIA, SE, CONT.SE, PROCV), filtros, classificação e gráficos",
      tags: "excel google sheets planilha formulas soma media se cont.se somase procv xlookup referencia absoluta relativa filtro classificar tabela dinamica grafico formatacao condicional",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>Planilhas organizam dados em <b>células</b> (coluna + linha: A1, B7). Toda <b>fórmula</b> começa com <b>=</b>. Referências <b>relativas</b> (A1) mudam ao copiar; <b>absolutas</b> ($A$1) ficam fixas; <b>mistas</b> ($A1 ou A$1) fixam só coluna ou só linha. Intervalo: A1:A10 (dois-pontos). Separador de argumentos: <b>;</b> no Excel em português e no Sheets configurado para o Brasil (em inglês é a vírgula). As funções mais cobradas: SOMA, MÉDIA, MÁXIMO, MÍNIMO, SE, CONT.SE, SOMASE, CONT.NÚM, CONT.VALORES, PROCV, HOJE, AGORA, ARRED, CONCAT.</p>
<h4>Funções básicas (planilha de anuidades)</h4>
<p>Suponha A2:A6 com nomes, B2:B6 com categoria (Enfermeiro/Técnico), C2:C6 com valor da anuidade (600, 400, 600, 400, 400) e D2:D6 com situação (Pago/Pendente: Pago, Pago, Pendente, Pago, Pendente).</p>
<div class="tbwrap"><table><tr><th>Fórmula</th><th>Resultado</th><th>O que faz</th></tr>
<tr><td>=SOMA(C2:C6)</td><td>2.400</td><td>Soma o intervalo</td></tr>
<tr><td>=MÉDIA(C2:C6)</td><td>480</td><td>2.400 / 5</td></tr>
<tr><td>=MÁXIMO(C2:C6) / =MÍNIMO(C2:C6)</td><td>600 / 400</td><td>Maior / menor valor</td></tr>
<tr><td>=CONT.NÚM(C2:C6)</td><td>5</td><td>Conta células com números</td></tr>
<tr><td>=CONT.VALORES(A2:A6)</td><td>5</td><td>Conta células não vazias (texto ou número)</td></tr>
<tr><td>=CONT.SE(D2:D6;"Pendente")</td><td>2</td><td>Conta quantas atendem ao critério</td></tr>
<tr><td>=SOMASE(D2:D6;"Pendente";C2:C6)</td><td>1.000</td><td>Soma C onde D é 'Pendente' (600 + 400)</td></tr>
<tr><td>=SOMASES(C2:C6;B2:B6;"Técnico";D2:D6;"Pago")</td><td>800</td><td>Soma com vários critérios (intervalo da soma vem primeiro)</td></tr>
<tr><td>=SE(D2="Pago";"OK";"Cobrar")</td><td>OK</td><td>Teste lógico; valor se verdadeiro; valor se falso</td></tr>
<tr><td>=SE(C2>500;"Enfermeiro";"Técnico")</td><td>Enfermeiro</td><td>Condição numérica</td></tr>
<tr><td>=C2*10%</td><td>60</td><td>Porcentagem de um valor</td></tr>
<tr><td>=ARRED(2/3;2)</td><td>0,67</td><td>Arredonda com 2 decimais</td></tr>
<tr><td>=HOJE() / =AGORA()</td><td>data atual / data e hora</td><td>Funções sem argumento</td></tr>
<tr><td>=A2&" - "&B2 ou =CONCAT(A2;" - ";B2)</td><td>Ana - Enfermeiro</td><td>Junta textos</td></tr>
<tr><td>=MAIÚSCULA(A2) / =MINÚSCULA / =PRI.MAIÚSCULA</td><td>ANA</td><td>Caixa do texto</td></tr>
<tr><td>=E(C2>500;D2="Pago") / =OU(...)</td><td>VERDADEIRO</td><td>Lógica combinada, útil dentro do SE</td></tr>
</table></div>
<h4>Referências: relativa, absoluta e mista</h4>
<p>Se em E2 há =C2*$G$1 (G1 = 1,05, índice de reajuste) e a fórmula é copiada para E3, ela vira =C3*$G$1: a linha relativa avança, a absoluta fica. Sem o $, viraria =C3*G2 (errado). Tecla <b>F4</b> alterna os tipos de referência no Excel. Referência a outra planilha (aba): =Planilha2!A1 (Excel) ou ='Página2'!A1 (Sheets, com apóstrofos se houver espaço).</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Ao copiar =A1+B1 de C1 para C2, o resultado é =A1+B1': ERRADO (vira =A2+B2). 'Ao copiar =$A$1+B1 de C1 para D2, obtém-se =$A$1+C2': CERTO (absoluta fixa; relativa desloca uma coluna e uma linha). 'A fórmula SOMA(A1:A3) soma A1, A2 e A3': CERTO. 'SOMA(A1;A3) soma A1, A2 e A3': ERRADO (ponto e vírgula = apenas A1 e A3).</div>
<h4>PROCV (VLOOKUP) básico</h4>
<p>=PROCV(valor_procurado; matriz_tabela; núm_índice_coluna; [procurar_intervalo]). Procura o valor na <b>primeira coluna</b> da matriz e retorna o valor da coluna indicada, na mesma linha. Use <b>FALSO</b> (ou 0) para correspondência exata. Exemplo: tabela de categorias em H2:I3 (H: 'Enfermeiro', 'Técnico'; I: 600, 400). =PROCV(B2;$H$2:$I$3;2;FALSO) retorna 600 para 'Enfermeiro'. Limitações: só procura à direita e na primeira coluna; o sucessor <b>PROCX</b> (XLOOKUP) procura em qualquer direção. <b>PROCH</b> faz a busca horizontal (primeira linha).</p>
<h4>Erros comuns</h4>
<ul>
<li><b>#DIV/0!</b>: divisão por zero ou por célula vazia.</li>
<li><b>#N/D</b> (#N/A): valor não encontrado (PROCV sem correspondência).</li>
<li><b>#NOME?</b>: nome de função errado (=SOMAR em vez de =SOMA).</li>
<li><b>#VALOR!</b>: tipo de dado errado (texto em operação numérica).</li>
<li><b>#REF!</b>: referência inválida (célula excluída).</li>
<li><b>#####</b>: coluna estreita para exibir o número ou data; não é erro de cálculo.</li>
<li>Referência circular: a fórmula se refere à própria célula.</li>
</ul>
<h4>Ferramentas de dados</h4>
<ul>
<li><b>Classificar</b>: ordem crescente/decrescente, por um ou mais níveis (Dados > Classificar). Selecione toda a tabela para não desalinhar colunas.</li>
<li><b>Filtro</b> (Ctrl + Shift + L no Excel): setas no cabeçalho permitem filtrar por valor, texto, cor, condição ('maior que'). Linhas filtradas ficam ocultas, não excluídas; <b>SUBTOTAL(9;...)</b> soma só o visível.</li>
<li><b>Formatação condicional</b>: destaca células por regra (valor > 500 em vermelho; barras de dados; escalas de cor; duplicados).</li>
<li><b>Validação de dados</b>: lista suspensa (Pago/Pendente), limites numéricos.</li>
<li><b>Tabela dinâmica</b>: resume grandes bases (total de anuidades por Coren e por categoria) arrastando campos para linhas, colunas e valores.</li>
<li><b>Congelar painéis</b>: mantém cabeçalho visível ao rolar.</li>
<li><b>Gráficos</b>: colunas/barras (comparar), linhas (evolução), pizza (partes do todo, uma série só), dispersão (relação entre duas variáveis). Selecione os dados e Inserir > Gráfico.</li>
<li><b>Preenchimento automático</b> (alça no canto da célula): continua sequências (jan, fev, mar; 1, 2, 3; datas) e copia fórmulas. Flash Fill (Ctrl + E no Excel) reconhece padrões.</li>
<li><b>Texto para colunas</b>: separa 'Nome;CPF' em duas colunas. <b>Remover duplicatas</b>.</li>
</ul>
<h4>Atalhos de planilha</h4>
<p>Ctrl + setas (ir para a borda do bloco de dados), Ctrl + Shift + setas (selecionar até a borda), Ctrl + Home (A1), Ctrl + End (última célula usada), F2 (editar célula), Ctrl + ; (data atual), Ctrl + Shift + ; (hora), Alt + = (AutoSoma no Excel), Ctrl + 1 (Formatar células), Ctrl + Page Up/Down (alternar abas), Ctrl + Enter (preencher seleção com a mesma entrada), Shift + Espaço / Ctrl + Espaço (selecionar linha / coluna).</p>
<h4>Excel x Sheets</h4>
<p>Funções e sintaxe quase idênticas (Sheets aceita nomes em português quando o idioma está configurado). Sheets salva automaticamente no Drive, tem histórico de versões, colaboração em tempo real nativa, funções exclusivas (IMPORTRANGE, GOOGLEFINANCE, QUERY) e limite de 10 milhões de células. Excel tem Power Query, Power Pivot, macros VBA, mais recursos de formatação e funciona offline nativamente; o Excel para a web é mais limitado. Arquivos .xlsx abrem em ambos; .csv guarda só valores separados por delimitador, sem fórmulas nem formatação.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'A função CONT.SE soma os valores que atendem a um critério': ERRADO (conta; quem soma é SOMASE). 'PROCV pode procurar o valor em qualquer coluna da tabela': ERRADO (apenas na primeira coluna da matriz; PROCX não tem essa restrição). 'O erro ##### indica fórmula incorreta': ERRADO (largura insuficiente). 'Um filtro exclui as linhas que não atendem ao critério': ERRADO (oculta).</div>
`
    },
    {
      id: "b3-06",
      tit: "Apresentações e colaboração: PowerPoint, Google Slides, Teams e Meet",
      sub: "Slides, layouts, transições, apresentação; reuniões, chat, canais e compartilhamento de tela",
      tags: "powerpoint google slides apresentacao slide mestre transicao animacao anotacoes teams meet reuniao canal chat compartilhar tela gravacao legenda",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>PowerPoint</b> (.pptx) e <b>Google Slides</b> criam apresentações em <b>slides</b>, com <b>layouts</b> (título, título e conteúdo, duas partes), <b>temas</b>, <b>transições</b> (efeito entre slides), <b>animações</b> (efeito em objetos dentro do slide) e <b>anotações do orador</b>. <b>Microsoft Teams</b> (Microsoft 365) e <b>Google Meet</b> (Workspace) realizam reuniões por vídeo com compartilhamento de tela, chat, gravação, legendas e salas simultâneas; o Teams é também plataforma de chat persistente e colaboração em <b>equipes e canais</b>, integrada ao SharePoint/OneDrive.</p>
<h4>PowerPoint / Slides: recursos e atalhos</h4>
<div class="tbwrap"><table><tr><th>Recurso</th><th>Função</th><th>Atalho (PowerPoint)</th></tr>
<tr><td>Novo slide</td><td>Insere slide com o layout atual</td><td>Ctrl + M</td></tr>
<tr><td>Iniciar apresentação</td><td>Do início / do slide atual</td><td>F5 / Shift + F5</td></tr>
<tr><td>Encerrar apresentação</td><td>Volta ao modo de edição</td><td>Esc</td></tr>
<tr><td>Tela preta / branca durante apresentação</td><td>Pausa visual</td><td>B / W</td></tr>
<tr><td>Ir para slide n</td><td>Durante a apresentação</td><td>Número + Enter</td></tr>
<tr><td>Modo do apresentador</td><td>Mostra anotações e próximo slide só para quem apresenta</td><td>Alt + F5</td></tr>
<tr><td>Slide mestre</td><td>Define formatação padrão de todos os layouts (logotipo do Cofen em todos os slides)</td><td>Exibir > Slide Mestre</td></tr>
<tr><td>Transição</td><td>Efeito na passagem entre slides; pode avançar automaticamente após x segundos</td><td>Guia Transições</td></tr>
<tr><td>Animação</td><td>Efeito de entrada, ênfase, saída ou trajetória em objetos do slide</td><td>Guia Animações; painel de animação ordena</td></tr>
<tr><td>Anotações do orador</td><td>Texto de apoio, não exibido ao público</td><td>Painel inferior; impressão de 'Anotações'</td></tr>
<tr><td>Folhetos</td><td>Impressão com vários slides por página</td><td>Arquivo > Imprimir > Folhetos</td></tr>
<tr><td>Classificação de slides</td><td>Miniaturas para reordenar, ocultar, seções</td><td>Exibir > Classificação de Slides</td></tr>
<tr><td>Ocultar slide</td><td>Não aparece na apresentação, mas permanece no arquivo</td><td>Botão direito > Ocultar</td></tr>
<tr><td>Exportar</td><td>PDF, vídeo (MP4), imagens</td><td>Arquivo > Exportar</td></tr>
</table></div>
<p>Google Slides: Ctrl + M novo slide; Ctrl + F5 apresenta a partir do slide atual e Ctrl + Shift + F5 do início; Exibir > Tema (editor de temas = equivalente do slide mestre); Apresentar com legendas automáticas; perguntas e respostas do público; publicação na web. Arquivos .pptx abrem no Slides e podem ser convertidos.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Transição é o efeito aplicado a um objeto dentro do slide': ERRADO (isso é animação; transição é entre slides). 'Alterar o slide mestre modifica apenas o slide atual': ERRADO (afeta todos os slides vinculados aos layouts). 'F5 inicia a apresentação a partir do slide selecionado': ERRADO (F5 inicia do começo; Shift + F5, do slide atual). 'As anotações do orador são exibidas ao público no modo de apresentação': ERRADO (só no modo do apresentador).</div>
<h4>Boas práticas de apresentação</h4>
<p>Pouco texto por slide (regra prática: até 6 linhas), fontes legíveis (mínimo 24 pontos), contraste, uma ideia por slide, gráficos em vez de tabelas longas, padronização pelo mestre, proporção 16:9 (padrão atual) ou 4:3 (projetores antigos). Para distribuir, exportar em PDF (evita problemas de fontes e versões).</p>
<h4>Microsoft Teams</h4>
<ul>
<li><b>Equipes e canais</b>: espaço persistente de conversa, arquivos (em SharePoint) e guias (Planner, OneNote, planilhas). Canais padrão, privados e compartilhados.</li>
<li><b>Chat</b>: conversas individuais ou em grupo (arquivos do chat ficam no OneDrive de quem enviou); menções com @; reações; mensagens salvas.</li>
<li><b>Reuniões</b>: agendadas pelo Outlook ou Teams, com link; sala de espera (lobby), compartilhamento de tela/janela/PowerPoint Live, gravação (fica no OneDrive/SharePoint), transcrição, legendas, levantar a mão, salas para sessões de grupo (breakout rooms), quadro branco, enquetes, plano de fundo desfocado.</li>
<li><b>Chamadas</b>: áudio e vídeo; integração com telefonia (Teams Phone) quando licenciado.</li>
<li><b>Status</b> de presença: disponível, ocupado, não perturbe, ausente.</li>
<li>Pode ser usado no navegador, aplicativo para desktop e aplicativos móveis.</li>
</ul>
<h4>Google Meet</h4>
<ul>
<li>Reuniões por link (meet.google.com/xxx-xxxx-xxx), criadas no Google Agenda ou diretamente; participantes externos aguardam admissão.</li>
<li>Recursos: compartilhar tela (toda a tela, janela ou guia), chat da reunião, legendas em tempo real (inclusive tradução, em alguns planos), gravação (planos pagos; salva no Drive), levantar a mão, enquetes, perguntas, salas temáticas, quadro Jamboard (descontinuado) ou integração com outros quadros, cancelamento de ruído, plano de fundo.</li>
<li>Google Chat é o equivalente ao chat/canais do Teams (espaços).</li>
<li>Funciona no navegador sem instalação (Chrome recomendado) e em apps móveis.</li>
</ul>
<div class="tbwrap"><table><tr><th>Aspecto</th><th>Teams</th><th>Meet</th></tr>
<tr><td>Suíte</td><td>Microsoft 365</td><td>Google Workspace</td></tr>
<tr><td>Chat persistente / canais</td><td>Integrado (equipes e canais)</td><td>Separado (Google Chat, espaços)</td></tr>
<tr><td>Armazenamento de arquivos</td><td>SharePoint (canais) e OneDrive (chats)</td><td>Google Drive</td></tr>
<tr><td>Gravação</td><td>OneDrive/SharePoint</td><td>Google Drive (planos pagos)</td></tr>
<tr><td>Agendamento</td><td>Outlook / Calendário do Teams</td><td>Google Agenda</td></tr>
<tr><td>Uso no navegador</td><td>Sim (recursos reduzidos)</td><td>Sim (principal forma de uso)</td></tr>
</table></div>
<h4>Etiqueta e segurança em reuniões</h4>
<p>Microfone desligado quando não fala; câmera conforme a cultura do órgão; não compartilhar a tela inteira com e-mails abertos (compartilhe só a janela); use a sala de espera e não publique links de reunião em canais abertos; gravação exige ciência dos participantes; dados sensíveis de processos ético-disciplinares não devem ser expostos em chats sem controle de acesso.</p>
`
    },
    {
      id: "b3-07",
      tit: "Redes, internet, intranet e navegadores",
      sub: "Conceitos de rede, protocolos, endereços, URL, cookies, navegação anônima, Chrome, Firefox e Edge",
      tags: "redes internet intranet extranet lan wan wifi tcp ip http https dns url dominio navegador chrome firefox edge cookies cache historico navegacao anonima favoritos extensoes",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Internet</b> é a rede mundial pública de computadores interligados pelo protocolo TCP/IP. <b>Intranet</b> é uma rede privada de uma organização que usa as mesmas tecnologias da internet (navegador, HTTP), com acesso restrito aos seus membros (ex.: portal interno do Cofen com normas e sistemas de RH). <b>Extranet</b> é a intranet estendida a parceiros externos autorizados (ex.: acesso dos Corens a um sistema do Cofen). Acessar a intranet de fora exige normalmente <b>VPN</b>. Navegadores (Chrome, Firefox, Edge) exibem páginas web; a prova cobra URL, HTTPS, cookies, cache, histórico, navegação anônima, favoritos e atalhos.</p>
<h4>Classificação e componentes de redes</h4>
<ul>
<li><b>LAN</b> (local: um prédio), <b>MAN</b> (metropolitana), <b>WAN</b> (longa distância; a internet é a maior WAN), <b>PAN</b> (pessoal: Bluetooth), <b>WLAN</b> (LAN sem fio, Wi-Fi).</li>
<li>Equipamentos: <b>switch</b> (interliga dispositivos da rede local), <b>roteador</b> (interliga redes diferentes e encaminha pacotes; o roteador doméstico também faz Wi-Fi e NAT), <b>modem</b> (converte o sinal da operadora), <b>ponto de acesso</b> (Wi-Fi), <b>firewall</b> (filtra tráfego).</li>
<li>Meios: cabo de par trançado (RJ-45, até 1 Gbps ou mais), fibra óptica (alta velocidade, longa distância), rádio (Wi-Fi 5/6/6E/7, 4G/5G).</li>
<li>Topologias: estrela (mais comum, com switch central), barramento, anel, malha.</li>
</ul>
<h4>Protocolos e endereços</h4>
<div class="tbwrap"><table><tr><th>Protocolo / conceito</th><th>Função</th></tr>
<tr><td>TCP/IP</td><td>Conjunto base da internet: IP endereça e roteia; TCP garante entrega ordenada; UDP é mais rápido, sem garantia (vídeo, voz)</td></tr>
<tr><td>Endereço IP</td><td>Identifica o dispositivo na rede. IPv4: 4 números de 0 a 255 (192.168.0.10). IPv6: 8 grupos hexadecimais, muito mais endereços</td></tr>
<tr><td>IP privado x público</td><td>Privados (10.x, 172.16-31.x, 192.168.x) usados dentro da rede; o roteador traduz (NAT) para o IP público</td></tr>
<tr><td>DHCP</td><td>Distribui endereços IP automaticamente</td></tr>
<tr><td>DNS</td><td>Traduz nomes (www.cofen.gov.br) em endereços IP</td></tr>
<tr><td>HTTP / HTTPS</td><td>Transferência de páginas; HTTPS é criptografado (TLS), cadeado no navegador, porta 443 (HTTP: 80)</td></tr>
<tr><td>FTP / SFTP</td><td>Transferência de arquivos (SFTP seguro)</td></tr>
<tr><td>SMTP / POP3 / IMAP</td><td>Envio de e-mail / recebimento com download / recebimento sincronizado no servidor</td></tr>
<tr><td>VPN</td><td>Túnel criptografado pela internet até a rede privada</td></tr>
<tr><td>Endereço MAC</td><td>Identificador físico da placa de rede (fixo, de fábrica)</td></tr>
<tr><td>URL</td><td>Endereço completo: protocolo://subdomínio.domínio.tipo.país/caminho?parâmetros. Em https://www.cofen.gov.br/legislacao/resolucoes, 'cofen.gov.br' é o domínio; '.gov.br' indica governo brasileiro; '/legislacao/resolucoes' é o caminho</td></tr>
</table></div>
<p>Domínios de topo: .com (comercial), .org (organizações), .gov (governo), .edu (educação), .br (Brasil), .jus.br (Judiciário), .leg.br (Legislativo), .mp.br (Ministério Público). O registro de domínios .br é feito pelo Registro.br (NIC.br).</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'A intranet é uma rede pública acessível a qualquer usuário da internet': ERRADO (privada, restrita). 'HTTPS garante que o site é confiável': ERRADO (garante criptografia e identidade do certificado; sites de phishing também usam HTTPS). 'O DNS atribui endereços IP aos computadores': ERRADO (isso é DHCP; DNS traduz nomes). 'Em www.cofen.gov.br, www é o domínio': ERRADO (www é subdomínio/host; o domínio é cofen.gov.br).</div>
<h4>Navegadores: Chrome, Firefox e Edge</h4>
<ul>
<li><b>Chrome</b> (Google) e <b>Edge</b> (Microsoft) usam o mesmo motor (Chromium/Blink) e aceitam as mesmas extensões; <b>Firefox</b> (Mozilla, código aberto) usa o motor Gecko. O Edge é o navegador padrão do Windows 10/11 e substituiu o Internet Explorer (aposentado em 2022; o Edge tem 'modo IE' para sistemas legados).</li>
<li><b>Guias (abas)</b>: Ctrl + T nova guia; Ctrl + W fecha; Ctrl + Shift + T reabre a última fechada; Ctrl + Tab alterna; Ctrl + 1 a 8 vai para a guia n; Ctrl + 9 última guia. Fixar guia; grupos de guias.</li>
<li><b>Janela anônima / privada / InPrivate</b> (Ctrl + Shift + N no Chrome e Edge; Ctrl + Shift + P no Firefox): não salva histórico, cookies, dados de formulário nem cache ao fechar; <b>não</b> torna o usuário anônimo para sites, provedor ou empregador, e downloads e favoritos permanecem.</li>
<li><b>Histórico</b> (Ctrl + H), <b>downloads</b> (Ctrl + J), <b>favoritos/marcadores</b> (Ctrl + D adiciona; Ctrl + Shift + B mostra a barra), <b>localizar na página</b> (Ctrl + F), <b>zoom</b> (Ctrl + mais/menos; Ctrl + 0 restaura), <b>atualizar</b> (F5; Ctrl + F5 ignora o cache), <b>página inicial</b> (Alt + Home), <b>barra de endereço</b> (Ctrl + L ou F6), <b>tela cheia</b> (F11), <b>imprimir</b> (Ctrl + P), <b>limpar dados de navegação</b> (Ctrl + Shift + Delete), <b>ferramentas do desenvolvedor</b> (F12).</li>
<li><b>Cookies</b>: pequenos arquivos que o site grava no navegador para lembrar login, preferências e rastrear navegação. Cookies de terceiros servem a publicidade; podem ser bloqueados. A LGPD exige transparência sobre o uso.</li>
<li><b>Cache</b>: cópia local de páginas e imagens para carregar mais rápido; limpar o cache resolve páginas desatualizadas.</li>
<li><b>Preenchimento automático e senhas salvas</b>: conveniência com risco se o computador for compartilhado; prefira gerenciador de senhas e bloqueio de tela.</li>
<li><b>Extensões</b>: adicionam funções (bloqueador de anúncios, gerenciador de senhas); instalar só de lojas oficiais; extensões maliciosas podem ler dados de páginas.</li>
<li><b>Pop-ups</b>: bloqueados por padrão; sites de tribunais e sistemas antigos às vezes exigem permitir.</li>
<li><b>Sincronização</b>: conta Google (Chrome), conta Microsoft (Edge) ou conta Firefox sincroniza favoritos, senhas, histórico e guias entre dispositivos.</li>
<li><b>Edge</b>: Coleções, barra lateral com Copilot, modo de leitura imersiva, leitor de PDF nativo, modo IE. <b>Firefox</b>: proteção aprimorada contra rastreamento, contêineres. <b>Chrome</b>: perfis, Navegação segura.</li>
<li><b>Certificado e cadeado</b>: clicar no cadeado mostra o certificado do site; aviso 'Sua conexão não é particular' indica certificado inválido ou expirado.</li>
</ul>
<h4>Cloud e serviços web</h4>
<p><b>Download</b> traz arquivo da internet para o computador; <b>upload</b> envia do computador para a internet. <b>Streaming</b> reproduz sem baixar o arquivo completo. <b>Largura de banda</b> é a capacidade de transmissão (Mbps). <b>Latência</b> (ping) é o atraso. <b>Wi-Fi público</b>: evite acessar sistemas sensíveis sem VPN.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'A navegação anônima impede que o provedor de internet e o empregador vejam os sites acessados': ERRADO (só não grava localmente). 'Ctrl + Shift + T abre uma nova guia': ERRADO (reabre a última guia fechada; Ctrl + T abre nova). 'Chrome e Edge compartilham o mesmo motor de renderização': CERTO (Chromium). 'Limpar os cookies apaga os favoritos': ERRADO.</div>
`
    },
    {
      id: "b3-08",
      tit: "Correio eletrônico (Outlook e webmail) e sites de busca",
      sub: "Campos do e-mail, anexos, regras, assinatura, calendário; operadores de busca do Google",
      tags: "email outlook webmail gmail cc cco anexo assinatura regras pastas lixo eletronico spam calendario contatos imap pop smtp busca google operadores aspas site filetype",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p>O e-mail institucional (nome@cofen.gov.br) é meio oficial de comunicação e tem valor documental. Campos: <b>Para</b> (destinatários principais), <b>Cc</b> (com cópia: todos veem), <b>Cco</b> (cópia oculta: os demais não veem esse destinatário), <b>Assunto</b>, corpo, <b>anexos</b>. Clientes: <b>Outlook</b> (aplicativo do Microsoft 365, também versão web) e <b>webmail</b> (acesso pelo navegador: Outlook na web, Gmail). Protocolos: SMTP envia; IMAP sincroniza mensagens no servidor (acesso em vários dispositivos); POP3 baixa e, por padrão, remove do servidor. Sites de busca (Google, Bing) aceitam <b>operadores</b> que refinam a pesquisa.</p>
<h4>Campos e ações</h4>
<div class="tbwrap"><table><tr><th>Item</th><th>Uso</th></tr>
<tr><td>Para</td><td>Quem deve agir ou é o destinatário principal</td></tr>
<tr><td>Cc (com cópia)</td><td>Quem deve tomar ciência; endereços visíveis a todos</td></tr>
<tr><td>Cco (cópia oculta)</td><td>Destinatário invisível aos demais; útil para listas grandes (protege os endereços, atende à LGPD)</td></tr>
<tr><td>Responder</td><td>Só ao remetente</td></tr>
<tr><td>Responder a todos</td><td>Ao remetente e a todos em Para e Cc (não aos de Cco)</td></tr>
<tr><td>Encaminhar</td><td>Envia a mensagem (com anexos) a terceiros; o 'Responder' não leva anexos</td></tr>
<tr><td>Anexo</td><td>Arquivo junto à mensagem; limite típico 20 a 25 MB; para arquivos grandes, link do OneDrive/Drive</td></tr>
<tr><td>Assinatura</td><td>Bloco automático com nome, cargo, setor, telefone</td></tr>
<tr><td>Confirmação de leitura / entrega</td><td>Solicita aviso; o destinatário pode recusar a de leitura</td></tr>
<tr><td>Prioridade / sinalizador</td><td>Marca importância; acompanhamento com lembrete</td></tr>
<tr><td>Rascunhos / Enviados / Caixa de saída</td><td>Não enviados / cópia do que foi enviado / aguardando envio</td></tr>
<tr><td>Lixo eletrônico (spam)</td><td>Filtro automático; mensagens legítimas podem cair lá; verificar antes de esvaziar</td></tr>
<tr><td>Arquivo morto</td><td>Retira da caixa de entrada sem excluir</td></tr>
</table></div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Os destinatários em Cc não conseguem ver quem está em Cco, mas os de Cco veem todos os demais': CERTO. 'Ao usar Responder a todos, os destinatários em Cco também recebem a resposta': ERRADO. 'Ao responder uma mensagem, os anexos originais são enviados automaticamente': ERRADO (só no Encaminhar). 'O protocolo SMTP é usado para receber e-mails': ERRADO (envio; recebimento é IMAP/POP3).</div>
<h4>Outlook (Microsoft 365)</h4>
<ul>
<li>Módulos: <b>E-mail</b>, <b>Calendário</b> (reuniões com convite, aceitar/recusar/tentativo, reuniões do Teams, salas), <b>Pessoas</b> (contatos, grupos), <b>Tarefas / To Do</b>.</li>
<li><b>Regras</b>: ações automáticas (mover e-mails de 'TCU' para pasta 'Controle externo'; encaminhar; marcar). <b>Respostas automáticas</b> (fora do escritório). <b>Caixa de Entrada Destaques</b> separa o relevante de 'Outros'.</li>
<li><b>Pastas</b> e <b>categorias</b> (cores) para organização; <b>pesquisa</b> por remetente, assunto, anexo, data ('de:fulano tem:anexo').</li>
<li><b>Atalhos</b>: Ctrl + N novo e-mail (no módulo e-mail), Ctrl + R responder, Ctrl + Shift + R responder a todos, Ctrl + F encaminhar (atenção: no Outlook, Ctrl + F encaminha, não localiza), Ctrl + Enter enviar, Ctrl + E ou F3 pesquisar, Ctrl + Shift + M novo e-mail de qualquer módulo, Ctrl + 2 calendário, Delete excluir, Ctrl + Q marcar como lido / Ctrl + U como não lido.</li>
<li><b>Caixas compartilhadas</b> (procuradoria@) e <b>delegação</b> de calendário.</li>
<li><b>Agendar envio</b>, <b>recolher mensagem</b> (só funciona dentro da mesma organização, se não lida), <b>criptografia e rótulos de confidencialidade</b> (Microsoft Purview).</li>
<li>Arquivo de dados: .pst (arquivo local do Outlook clássico) e .ost (cache offline). O novo Outlook para Windows não usa .pst.</li>
<li>Outlook na web (OWA) e Gmail são webmails: acesso de qualquer navegador, sem instalar programa; dependem de conexão.</li>
</ul>
<h4>Boas práticas e segurança</h4>
<ul>
<li>Assunto claro e específico ('Ofício 123/2026 - Resposta ao TCU'); um assunto por mensagem; linguagem formal (ver redação oficial).</li>
<li>Não enviar dados pessoais sensíveis sem necessidade; usar Cco em envios em massa; conferir destinatários antes de enviar (autopreenchimento troca nomes parecidos).</li>
<li>Desconfiar de remetente estranho, urgência, erros de português, links encurtados, anexos .exe, .zip, .js, .docm (macros): sinais de <b>phishing</b>. Passar o mouse sobre o link para ver o destino real. Reportar ao setor de TI.</li>
<li>Nunca enviar senhas por e-mail. Anexos de origem desconhecida: não abrir.</li>
<li>Spam: lixo eletrônico em massa; <b>phishing</b>: tentativa de obter dados; <b>spoofing</b>: falsificação do remetente; <b>hoax</b>: boato.</li>
</ul>
<h4>Sites de busca: operadores do Google</h4>
<div class="tbwrap"><table><tr><th>Operador</th><th>Efeito</th><th>Exemplo</th></tr>
<tr><td>"aspas"</td><td>Frase exata, na ordem</td><td>"resolução cofen 751"</td></tr>
<tr><td>- (hífen)</td><td>Exclui termo</td><td>anuidade cofen -enfermeiro</td></tr>
<tr><td>OR (maiúsculas) ou |</td><td>Um termo ou outro</td><td>cofen OR coren</td></tr>
<tr><td>site:</td><td>Restringe a um site ou domínio</td><td>anuidade site:cofen.gov.br</td></tr>
<tr><td>filetype: ou ext:</td><td>Tipo de arquivo</td><td>edital filetype:pdf</td></tr>
<tr><td>intitle: / inurl:</td><td>Termo no título / no endereço</td><td>intitle:"código de ética"</td></tr>
<tr><td>* (asterisco)</td><td>Curinga para palavra desconhecida</td><td>"lei * de 1973"</td></tr>
<tr><td>define:</td><td>Definição</td><td>define:autarquia</td></tr>
<tr><td>.. (dois pontos finais)</td><td>Intervalo numérico</td><td>resolução cofen 2020..2024</td></tr>
<tr><td>related: / cache:</td><td>Sites relacionados / versão em cache (descontinuado em grande parte)</td><td>related:cofen.gov.br</td></tr>
</table></div>
<p>Outros recursos: Ferramentas (filtrar por data, idioma), pesquisa por imagem (Google Lens), pesquisa avançada, Google Acadêmico (artigos), Bing com Copilot e Google com 'Visão geral criada por IA' (resumos gerados por IA: conferir fontes). Buscadores indexam páginas por <b>rastreadores (crawlers)</b> e ordenam por relevância; resultados pagos aparecem marcados como 'Patrocinado'. Letras maiúsculas e minúsculas não alteram a busca (exceto o operador OR); acentos geralmente são ignorados.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'O operador site: restringe a busca a um tipo de arquivo': ERRADO (isso é filetype:). 'As aspas fazem o buscador ignorar a ordem das palavras': ERRADO (exigem a frase exata). 'O sinal de menos antes de uma palavra exclui páginas que a contenham': CERTO. 'Buscar em letras maiúsculas retorna resultados diferentes': ERRADO.</div>
`
    },
    {
      id: "b3-09",
      tit: "Arquivos e pastas; OneDrive e Google Drive",
      sub: "Nomes, extensões, caminhos, compactação, propriedades; sincronização, compartilhamento e versões na nuvem",
      tags: "arquivos pastas extensao caminho zip compactar propriedades atributos onedrive google drive sincronizacao compartilhar link versoes lixeira nuvem sharepoint drive compartilhado",
      leis: [],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Arquivo</b> é um conjunto de dados com nome e <b>extensão</b> (parte após o último ponto, que indica o tipo: .docx, .pdf, .xlsx). <b>Pasta</b> (diretório) organiza arquivos em hierarquia; o <b>caminho</b> indica a localização (C:\\Users\\ana\\Documents\\Oficios\\of123.docx). <b>OneDrive</b> (Microsoft) e <b>Google Drive</b> (Google) armazenam arquivos na nuvem, sincronizam com o computador e permitem compartilhar por link ou por pessoa, com permissões de visualizar, comentar ou editar, mantendo <b>histórico de versões</b> e <b>lixeira</b> própria.</p>
<h4>Nomes e extensões</h4>
<ul>
<li>No Windows, o nome não pode conter \\ / : * ? " < > | e não diferencia maiúsculas de minúsculas (Oficio.docx e oficio.docx são o mesmo arquivo); no Google Drive, podem coexistir arquivos com o mesmo nome na mesma pasta.</li>
<li>Extensões comuns: documentos (.docx, .doc, .odt, .pdf, .txt, .rtf), planilhas (.xlsx, .csv, .ods), apresentações (.pptx, .odp), imagens (.jpg, .png, .gif, .svg, .webp), áudio (.mp3, .wav), vídeo (.mp4, .avi, .mkv), compactados (.zip, .rar, .7z), executáveis (.exe, .msi, .bat: risco de malware), páginas (.html), assinatura digital (.p7s), certificado (.pfx, .cer).</li>
<li>Arquivos nativos do Google (Docs, Sheets, Slides) não têm extensão tradicional nem ocupam a cota de armazenamento em alguns planos; ao baixar, convertem-se para .docx/.xlsx/.pptx/.pdf.</li>
<li>O Windows oculta extensões conhecidas por padrão; um arquivo 'relatorio.pdf.exe' aparece como 'relatorio.pdf' e é um executável disfarçado: ative 'Extensões de nome de arquivo' no Explorador.</li>
</ul>
<h4>Operações</h4>
<div class="tbwrap"><table><tr><th>Operação</th><th>Como</th><th>Observação</th></tr>
<tr><td>Criar pasta</td><td>Ctrl + Shift + N no Explorador; Novo > Pasta</td><td>Nomes descritivos: '2026-11 Oficios TCU'</td></tr>
<tr><td>Renomear</td><td>F2 ou clique no nome</td><td>Mudar a extensão não converte o arquivo</td></tr>
<tr><td>Copiar / mover</td><td>Ctrl + C / Ctrl + X e Ctrl + V; arrastar</td><td>Arrastar na mesma unidade move; entre unidades copia</td></tr>
<tr><td>Excluir</td><td>Delete (Lixeira) / Shift + Delete (permanente)</td><td>Rede e unidades removíveis não usam Lixeira</td></tr>
<tr><td>Compactar</td><td>Botão direito > Compactar para arquivo ZIP (Windows 11 também 7z e TAR)</td><td>Reduz tamanho (muito em texto, pouco em JPG/MP4) e agrupa vários arquivos em um</td></tr>
<tr><td>Extrair</td><td>Botão direito > Extrair tudo</td><td>Arquivos dentro do ZIP podem ser abertos sem extrair, mas edições não são salvas no ZIP</td></tr>
<tr><td>Propriedades</td><td>Alt + Enter</td><td>Tamanho, datas de criação/modificação/acesso, atributos (somente leitura, oculto), segurança (permissões NTFS)</td></tr>
<tr><td>Pesquisar</td><td>Caixa de pesquisa; curingas * e ?</td><td>Indexação acelera busca por conteúdo</td></tr>
<tr><td>Atalho</td><td>Botão direito > Criar atalho (.lnk)</td><td>Aponta para o original; excluí-lo não apaga o arquivo</td></tr>
<tr><td>Bibliotecas / pastas do usuário</td><td>Documentos, Imagens, Downloads, Área de Trabalho</td><td>Podem ser redirecionadas para o OneDrive ('backup de pastas')</td></tr>
</table></div>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Renomear planilha.xlsx para planilha.pdf converte o arquivo em PDF': ERRADO (só muda o nome; o conteúdo continua sendo uma planilha e não abrirá corretamente). 'Compactar um arquivo JPG reduz drasticamente seu tamanho': ERRADO (JPG já é comprimido). 'Dois arquivos com o mesmo nome e extensões diferentes podem estar na mesma pasta': CERTO. 'O caminho C:\\Users\\ana indica que a pasta ana está dentro de Users, na unidade C': CERTO.</div>
<h4>OneDrive (Microsoft 365)</h4>
<ul>
<li>Pasta sincronizada no computador (ícone de nuvem no Explorador); estados: nuvem (só online), marca verde (disponível offline), seta (sincronizando), X vermelho (erro). <b>Arquivos Sob Demanda</b> economizam disco.</li>
<li>Pessoal (conta Microsoft, 5 GB gratuitos) x <b>OneDrive for Business</b> (conta do órgão, normalmente 1 TB por usuário); arquivos de equipes ficam no <b>SharePoint</b> (bibliotecas de documentos vinculadas ao Teams).</li>
<li>Compartilhar: por link (qualquer pessoa, pessoas na organização, pessoas específicas; com ou sem permissão de edição, data de validade, senha, bloqueio de download) ou por convite. Links 'qualquer pessoa' podem ser desativados pelo administrador.</li>
<li><b>Histórico de versões</b>: restaura versões anteriores de documentos Office (padrão 500 versões no SharePoint). <b>Lixeira</b> do OneDrive: 30 dias (pessoal) ou 93 dias (empresarial). <b>Cofre Pessoal</b>: área com verificação adicional (plano pessoal).</li>
<li><b>Coautoria</b> com Word, Excel e PowerPoint; <b>AutoSave</b> só funciona para arquivos no OneDrive/SharePoint.</li>
<li>Conflitos de sincronização geram cópias 'nome-PC'; excluir um arquivo na pasta sincronizada o exclui na nuvem (e vice-versa), com aviso.</li>
</ul>
<h4>Google Drive (Google Workspace)</h4>
<ul>
<li>Acesso pelo navegador (drive.google.com), app móvel e <b>Google Drive para computador</b> (sincroniza pastas; modos 'stream' e 'espelhar').</li>
<li>Cota: 15 GB gratuitos compartilhados entre Drive, Gmail e Fotos; planos Workspace têm cotas maiores ou ilimitadas por organização.</li>
<li><b>Meu Drive</b> (arquivos do usuário) x <b>Drives compartilhados</b> (pertencem à equipe/organização; se o servidor sai, os arquivos permanecem) x <b>Compartilhados comigo</b>.</li>
<li>Compartilhar: por pessoa/grupo (Leitor, Comentarista, Editor) ou por link (Restrito / Qualquer pessoa com o link / domínio da organização). O editor pode ter permissão para compartilhar com outros ou não; é possível impedir download, impressão e cópia para leitores.</li>
<li><b>Histórico de versões</b> para arquivos do Google e para arquivos enviados (100 versões ou 30 dias por padrão para não-Google); <b>Lixeira</b>: itens excluídos permanentemente após 30 dias.</li>
<li>Pesquisa avançada por tipo, proprietário, data, palavras no conteúdo (OCR em PDFs e imagens).</li>
<li>Arquivos do Microsoft Office podem ser editados diretamente no Drive, mantendo o formato, ou convertidos para o formato Google.</li>
<li>Disponibilidade offline no Chrome para Docs, Sheets e Slides.</li>
</ul>
<div class="tbwrap"><table><tr><th>Aspecto</th><th>OneDrive</th><th>Google Drive</th></tr>
<tr><td>Fornecedor</td><td>Microsoft (Microsoft 365)</td><td>Google (Workspace)</td></tr>
<tr><td>Cota gratuita</td><td>5 GB</td><td>15 GB (Drive + Gmail + Fotos)</td></tr>
<tr><td>Espaço de equipe</td><td>SharePoint / Teams</td><td>Drives compartilhados</td></tr>
<tr><td>Cliente desktop</td><td>OneDrive (integrado ao Windows)</td><td>Drive para computador</td></tr>
<tr><td>Permissões</td><td>Exibir / Editar (e revisar em alguns casos)</td><td>Leitor / Comentarista / Editor</td></tr>
<tr><td>Formatos nativos</td><td>Office (.docx, .xlsx, .pptx)</td><td>Docs, Sheets, Slides (sem extensão)</td></tr>
<tr><td>Lixeira</td><td>30 dias (pessoal) / 93 dias (empresarial)</td><td>30 dias</td></tr>
</table></div>
<h4>Organização no órgão e LGPD</h4>
<p>Padronize nomes (data em formato AAAA-MM-DD facilita ordenação), use pastas por processo ou por ano, evite 'final_v2_definitivo'. Documentos com dados pessoais de inscritos (processos éticos, dados de saúde) devem ficar em áreas com acesso controlado (drives compartilhados/SharePoint com permissões), nunca em contas pessoais ou links abertos 'qualquer pessoa'. Compartilhamento externo deve ser o mínimo necessário e com prazo.</p>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Arquivos excluídos do OneDrive não podem ser recuperados': ERRADO (lixeira do OneDrive). 'No Google Drive, quem tem o papel de Comentarista pode alterar o conteúdo do arquivo': ERRADO (só comenta e sugere). 'Um arquivo em um Drive compartilhado é excluído quando seu criador deixa a organização': ERRADO (pertence à equipe). 'O OneDrive permite restaurar versões anteriores de um documento Word': CERTO.</div>
`
    },
    {
      id: "b3-10",
      tit: "Segurança da informação: malware, antivírus, firewall, phishing e backup",
      sub: "Pilares da segurança, tipos de malware, engenharia social, autenticação, criptografia e cópias de segurança",
      tags: "seguranca informacao virus malware ransomware trojan worm spyware keylogger antivirus firewall phishing engenharia social senha autenticacao dois fatores criptografia backup 3-2-1 vpn lgpd",
      leis: ["l13709"],
      body: `
<h4>Em 1 minuto</h4>
<p>Pilares da segurança da informação: <b>confidencialidade</b> (só quem deve acessa), <b>integridade</b> (dado não alterado indevidamente), <b>disponibilidade</b> (acessível quando necessário), mais <b>autenticidade</b> (origem comprovada) e <b>não repúdio</b> (autor não pode negar). <b>Malware</b> é todo software malicioso; <b>vírus</b> é um tipo que se anexa a arquivos e precisa de execução para se propagar. <b>Antivírus</b> detecta e remove malware; <b>firewall</b> filtra o tráfego de rede; <b>phishing</b> é a fraude que induz a vítima a entregar dados; <b>backup</b> é a cópia de segurança que garante a disponibilidade. Para a Quadrix, as definições e as diferenças entre esses termos são o foco.</p>
<h4>Tipos de malware</h4>
<div class="tbwrap"><table><tr><th>Tipo</th><th>Característica</th></tr>
<tr><td>Vírus</td><td>Infecta arquivos/programas; depende da execução pelo usuário para se propagar</td></tr>
<tr><td>Worm</td><td>Propaga-se sozinho pela rede, explorando vulnerabilidades, sem precisar de hospedeiro</td></tr>
<tr><td>Trojan (cavalo de Troia)</td><td>Disfarça-se de programa legítimo; abre portas, instala outros malwares</td></tr>
<tr><td>Ransomware</td><td>Criptografa os arquivos e exige resgate; a defesa principal é o backup offline</td></tr>
<tr><td>Spyware</td><td>Espiona o usuário; <b>keylogger</b> registra teclas; <b>screenlogger</b> captura telas</td></tr>
<tr><td>Adware</td><td>Exibe publicidade indesejada</td></tr>
<tr><td>Rootkit</td><td>Esconde a presença de outros malwares, com privilégios de sistema</td></tr>
<tr><td>Backdoor</td><td>Porta dos fundos para acesso remoto não autorizado</td></tr>
<tr><td>Bot / botnet</td><td>Computador controlado remotamente ('zumbi'); rede de bots usada em ataques DDoS</td></tr>
<tr><td>Cryptojacking</td><td>Usa o computador da vítima para minerar criptomoedas</td></tr>
</table></div>
<h4>Ataques e engenharia social</h4>
<ul>
<li><b>Phishing</b>: e-mail, SMS (smishing), ligação (vishing) ou site falso que imita instituição para roubar senhas e dados; <b>spear phishing</b> é direcionado a alvo específico; <b>whaling</b> mira executivos; <b>pharming</b> redireciona o DNS para site falso.</li>
<li><b>Engenharia social</b>: manipulação psicológica (urgência, autoridade, curiosidade) para obter acesso ou informação. Ex.: 'ligação do suporte' pedindo a senha.</li>
<li><b>Força bruta</b>: tentativa de todas as senhas; <b>dicionário</b>: senhas comuns; <b>credential stuffing</b>: senhas vazadas reutilizadas.</li>
<li><b>DoS/DDoS</b>: sobrecarga de um serviço para derrubá-lo (indisponibilidade).</li>
<li><b>Man-in-the-middle</b>: interceptação de comunicação (comum em Wi-Fi aberto).</li>
<li><b>SQL injection, XSS</b>: ataques a aplicações web.</li>
<li><b>Deepfake</b> e golpes com IA: voz ou vídeo falsos de dirigentes pedindo transferências.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'Worm e vírus são sinônimos': ERRADO (worm se propaga sozinho; vírus depende de hospedeiro e execução). 'O phishing é um tipo de vírus que criptografa arquivos': ERRADO (phishing é fraude por engenharia social; quem criptografa é ransomware). 'O firewall é capaz de remover vírus do computador': ERRADO (filtra tráfego; remoção é do antivírus). 'Um site com HTTPS nunca é phishing': ERRADO.</div>
<h4>Mecanismos de proteção</h4>
<ul>
<li><b>Antivírus / antimalware</b> (Microsoft Defender, outros): detecção por assinatura (banco de dados de malwares conhecidos: precisa de atualização constante), heurística e comportamento; quarentena; verificação em tempo real e agendada. EDR nas empresas.</li>
<li><b>Firewall</b>: controla conexões de entrada e saída por regras (portas, endereços, programas). Pode ser de software (Firewall do Windows, por máquina) ou de hardware/rede (na borda da rede do órgão). Não analisa o conteúdo de arquivos em busca de vírus.</li>
<li><b>Atualizações</b> (patches) corrigem vulnerabilidades; software desatualizado é a porta de entrada mais comum.</li>
<li><b>Senhas</b>: longas (12+ caracteres), únicas por serviço, sem dados pessoais; frases-senha; gerenciador de senhas; nunca compartilhar nem anotar em local visível. Trocar imediatamente se houver suspeita de vazamento.</li>
<li><b>Autenticação multifator (MFA/2FA)</b>: combina algo que se sabe (senha), algo que se tem (celular, token, chave FIDO) e algo que se é (biometria). Aplicativo autenticador é mais seguro que SMS.</li>
<li><b>Criptografia</b>: <b>simétrica</b> (mesma chave para cifrar e decifrar: AES; rápida) e <b>assimétrica</b> (par de chaves pública e privada: RSA). <b>Assinatura digital</b>: feita com a chave <b>privada</b> do signatário e verificada com a pública; garante autenticidade, integridade e não repúdio (não garante confidencialidade). <b>Certificado digital</b> (ICP-Brasil, emitido por Autoridade Certificadora) vincula a chave pública ao titular. <b>Hash</b> (SHA-256) gera resumo único para verificar integridade.</li>
<li><b>Criptografia de disco</b> (BitLocker, FileVault) e de comunicação (HTTPS/TLS, VPN).</li>
<li><b>Princípio do menor privilégio</b>: cada usuário acessa só o necessário; contas sem direitos de administrador no dia a dia.</li>
<li><b>Bloqueio de tela</b> ao se afastar (Win + L); mesa limpa; descarte seguro de papéis e mídias.</li>
<li><b>Política de segurança</b> da organização e conscientização dos usuários; LGPD exige medidas de segurança e comunicação de incidentes à ANPD e aos titulares (Lei 13.709/2018, arts. 46 a 48).</li>
</ul>
<div class="lei"><span class="ref">LGPD, art. 46, caput</span>Os agentes de tratamento devem adotar medidas de segurança, técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou qualquer forma de tratamento inadequado ou ilícito.</div>
<h4>Backup</h4>
<ul>
<li><b>Completo (full)</b>: copia tudo; mais espaço e tempo, restauração simples. <b>Incremental</b>: copia só o que mudou desde o <b>último backup de qualquer tipo</b>; rápido, restauração exige o completo + todos os incrementais. <b>Diferencial</b>: copia o que mudou desde o <b>último backup completo</b>; restauração exige completo + o último diferencial.</li>
<li><b>Regra 3-2-1</b>: três cópias, em dois tipos de mídia, uma fora do local (nuvem ou outro prédio). Variante 3-2-1-1-0: uma cópia offline/imutável e zero erros verificados.</li>
<li>Backups devem ser <b>testados</b> (restauração periódica), <b>criptografados</b> e, contra ransomware, <b>desconectados</b> ou imutáveis (um disco externo sempre conectado também é criptografado pelo ransomware).</li>
<li>Ferramentas: Histórico de Arquivos e Backup do Windows (OneDrive), Time Machine (macOS), backup do Google/iCloud no celular, soluções corporativas (Veeam etc.). Sincronização de nuvem (OneDrive/Drive) <b>não substitui</b> backup: a exclusão ou a criptografia do arquivo é sincronizada também, embora o histórico de versões ajude.</li>
<li>Periodicidade conforme a criticidade: RPO (quanto de dado se aceita perder) e RTO (tempo para voltar a operar).</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'O backup incremental copia todos os arquivos alterados desde o último backup completo': ERRADO (essa é a definição de diferencial; o incremental considera o último backup de qualquer tipo). 'A assinatura digital é gerada com a chave pública do signatário': ERRADO (chave privada; a pública verifica). 'A assinatura digital garante a confidencialidade do documento': ERRADO (garante autenticidade, integridade e não repúdio). 'Manter os arquivos sincronizados no OneDrive dispensa backup': ERRADO.</div>
`
    },
    {
      id: "b3-11",
      tit: "Inteligência artificial e computação em nuvem",
      sub: "IA generativa, aprendizado de máquina, Copilot e Gemini, riscos e uso responsável; modelos de nuvem IaaS, PaaS, SaaS",
      tags: "inteligencia artificial ia generativa machine learning llm chatgpt copilot gemini prompt alucinacao vies lgpd computacao em nuvem iaas paas saas nuvem publica privada hibrida escalabilidade",
      leis: ["l13709"],
      body: `
<h4>Em 1 minuto</h4>
<p><b>Inteligência artificial</b> é o campo que faz máquinas executarem tarefas que exigem inteligência (reconhecer padrões, entender linguagem, decidir). <b>Aprendizado de máquina</b> (machine learning) é a técnica em que o sistema aprende a partir de dados, em vez de regras programadas; <b>aprendizado profundo</b> (deep learning) usa redes neurais com muitas camadas. <b>IA generativa</b> (ChatGPT, Copilot, Gemini, Claude) cria texto, imagem, código e áudio a partir de <b>prompts</b>, com base em <b>grandes modelos de linguagem (LLM)</b>; pode <b>alucinar</b> (inventar fatos e citações). <b>Computação em nuvem</b> é o fornecimento de recursos de TI (servidores, armazenamento, software) pela internet, sob demanda e pagos pelo uso, nos modelos <b>IaaS</b>, <b>PaaS</b> e <b>SaaS</b>, em nuvem <b>pública</b>, <b>privada</b> ou <b>híbrida</b>.</p>
<h4>Conceitos de IA</h4>
<div class="tbwrap"><table><tr><th>Termo</th><th>Significado</th></tr>
<tr><td>IA fraca (estreita)</td><td>Executa tarefa específica (reconhecer rosto, traduzir); é toda a IA existente hoje</td></tr>
<tr><td>IA geral (AGI)</td><td>Hipotética; inteligência comparável à humana em qualquer tarefa</td></tr>
<tr><td>Aprendizado supervisionado</td><td>Treina com exemplos rotulados (e-mail marcado como spam ou não)</td></tr>
<tr><td>Aprendizado não supervisionado</td><td>Encontra padrões sem rótulos (agrupar inscritos por perfil)</td></tr>
<tr><td>Aprendizado por reforço</td><td>Aprende por tentativa e recompensa</td></tr>
<tr><td>Rede neural / deep learning</td><td>Modelo inspirado em neurônios, com camadas; base dos LLMs e da visão computacional</td></tr>
<tr><td>LLM (grande modelo de linguagem)</td><td>Modelo treinado em enorme volume de texto que prevê a próxima palavra; gera texto coerente</td></tr>
<tr><td>Prompt</td><td>Instrução dada ao modelo; quanto mais contexto e critérios, melhor a resposta</td></tr>
<tr><td>Alucinação</td><td>Resposta plausível, porém falsa (ex.: número de lei ou acórdão inexistente)</td></tr>
<tr><td>Viés algorítmico</td><td>Resultado discriminatório herdado dos dados de treinamento</td></tr>
<tr><td>Processamento de linguagem natural (PLN)</td><td>Compreensão e geração de linguagem humana (chatbots, tradução, resumo)</td></tr>
<tr><td>Visão computacional</td><td>Interpretação de imagens (OCR, reconhecimento facial)</td></tr>
<tr><td>Chatbot / assistente virtual</td><td>Interface conversacional (atendimento ao inscrito no site do Coren)</td></tr>
<tr><td>Agente de IA</td><td>Sistema que executa tarefas em várias etapas usando ferramentas (pesquisar, enviar e-mail)</td></tr>
<tr><td>RAG</td><td>Geração com recuperação: o modelo consulta documentos da organização antes de responder, reduzindo alucinações</td></tr>
</table></div>
<h4>IA nas suítes de escritório</h4>
<ul>
<li><b>Microsoft Copilot</b>: integrado ao Windows 11, Edge, Word (rascunhar, resumir), Excel (fórmulas, análise), Outlook (resumir threads, rascunhar respostas), Teams (resumo de reunião, 'Recap'), PowerPoint (gerar apresentação a partir de documento). Copilot para Microsoft 365 respeita as permissões do usuário sobre os dados do órgão.</li>
<li><b>Google Gemini</b>: no Gmail ('Ajude-me a escrever'), Docs, Sheets, Meet (anotações automáticas, tradução de legendas) e como assistente autônomo (gemini.google.com); 'Visão geral criada por IA' na Busca.</li>
<li>Outros: ChatGPT (OpenAI), Claude (Anthropic), ferramentas de transcrição e tradução, geração de imagem.</li>
</ul>
<h4>Uso responsável na administração pública</h4>
<ul>
<li><b>Verificar sempre</b>: a IA pode inventar artigos de lei, súmulas e julgados; toda citação jurídica deve ser conferida na fonte oficial antes de ir a um parecer ou petição. Tribunais já sancionaram advogados por citar precedentes inexistentes gerados por IA.</li>
<li><b>Dados pessoais e sigilosos</b>: não inserir dados de inscritos, processos ético-disciplinares, dados de saúde ou documentos sigilosos em ferramentas públicas de IA; preferir versões corporativas com contrato e sem uso dos dados para treinamento. A LGPD (Lei 13.709/2018) se aplica integralmente; o titular tem direito a revisão de decisões automatizadas (art. 20).</li>
<li><b>Transparência e responsabilidade</b>: o servidor responde pelo conteúdo que assina; a IA é ferramenta de apoio, não autor. Indicar o uso quando a norma do órgão exigir.</li>
<li><b>Viés e equidade</b>: decisões automatizadas sobre pessoas (triagem, fiscalização) exigem supervisão humana.</li>
<li>Marco regulatório: o PL 2.338/2023 (regulação da IA) tramita no Congresso; a ANPD atua com base na LGPD; a Estratégia Brasileira de IA (EBIA) e o Plano Brasileiro de IA (PBIA, 2024) orientam a política pública. Resolução CNJ 615/2025 disciplina o uso de IA no Judiciário.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'As respostas de ferramentas de IA generativa são sempre baseadas em fontes verificadas e, por isso, dispensam conferência': ERRADO (alucinações). 'Aprendizado de máquina consiste em programar manualmente todas as regras de decisão': ERRADO (aprende a partir de dados). 'IA generativa e aprendizado de máquina são conceitos independentes': ERRADO (a IA generativa é aplicação de aprendizado de máquina, em geral deep learning). 'A LGPD não se aplica a dados tratados por sistemas de IA': ERRADO.</div>
<h4>Computação em nuvem: modelos de serviço</h4>
<div class="tbwrap"><table><tr><th>Modelo</th><th>O que o provedor entrega</th><th>O que o cliente gerencia</th><th>Exemplos</th></tr>
<tr><td>IaaS (infraestrutura)</td><td>Servidores virtuais, armazenamento, rede</td><td>Sistema operacional, aplicações, dados</td><td>Amazon EC2, Azure Virtual Machines, Google Compute Engine</td></tr>
<tr><td>PaaS (plataforma)</td><td>Ambiente de execução e desenvolvimento, banco de dados gerenciado</td><td>Aplicação e dados</td><td>Azure App Service, Google App Engine, Heroku</td></tr>
<tr><td>SaaS (software)</td><td>Aplicativo pronto, acessado pelo navegador</td><td>Só os dados e as configurações de uso</td><td>Microsoft 365, Google Workspace, Gmail, Dropbox, SEI em nuvem</td></tr>
</table></div>
<h4>Modelos de implantação e características</h4>
<ul>
<li><b>Nuvem pública</b>: infraestrutura do provedor compartilhada entre clientes (AWS, Azure, Google Cloud). <b>Privada</b>: dedicada a uma organização (própria ou hospedada). <b>Híbrida</b>: combina as duas (dados sensíveis na privada, demais serviços na pública). <b>Comunitária</b>: compartilhada por organizações com interesses comuns (ex.: nuvem de órgãos públicos). <b>Multinuvem</b>: uso de vários provedores.</li>
<li>Características essenciais (NIST): autoatendimento sob demanda, amplo acesso pela rede, agrupamento de recursos (pool), <b>elasticidade rápida</b> (escala para cima e para baixo conforme a demanda), serviço medido (paga pelo uso).</li>
<li>Vantagens: redução de investimento inicial (CAPEX vira OPEX), escalabilidade, disponibilidade, acesso de qualquer lugar, atualizações automáticas, recuperação de desastres.</li>
<li>Riscos e cuidados: dependência do provedor (lock-in), conectividade obrigatória, localização dos dados (soberania; LGPD exige garantias para transferência internacional, arts. 33 a 36), responsabilidade compartilhada (o provedor protege a infraestrutura; o cliente configura acessos, senhas e MFA), custos variáveis.</li>
<li><b>Virtualização</b> (várias máquinas virtuais em um servidor físico) e <b>contêineres</b> (Docker, Kubernetes) são a base técnica; <b>edge computing</b> processa perto da fonte dos dados; <b>serverless</b> executa funções sem gerenciar servidores.</li>
<li>Para o setor público: Portaria SGD/MGI nº 5.950/2023 e normas do Governo Digital orientam a contratação de nuvem; o ente contratante permanece responsável pelos dados.</li>
</ul>
<div class="pega"><span class="ref">Pegadinha Quadrix</span>'O Microsoft 365 é um exemplo de IaaS': ERRADO (SaaS). 'Na nuvem privada, a infraestrutura é compartilhada por diversas organizações': ERRADO (isso é nuvem pública). 'Elasticidade é a capacidade de aumentar e reduzir recursos conforme a demanda': CERTO. 'Na computação em nuvem, a segurança dos dados é responsabilidade exclusiva do provedor': ERRADO (responsabilidade compartilhada).</div>
`
    }
  ],
  mapas: [
    ["mb3-01", "#8B3A3A", "Segurança da informação", "Ameaças, defesas e backup", [
      ["Pilares", "Confidencialidade|Integridade|Disponibilidade|Autenticidade e não repúdio"],
      ["Malware", "Vírus: precisa de hospedeiro e execução|Worm: propaga-se sozinho pela rede|Trojan: disfarce de programa legítimo|<b>Ransomware</b>: criptografa e exige resgate|Spyware / keylogger: espionagem"],
      ["Engenharia social", "<b>Phishing</b>: e-mail ou site falso|Smishing (SMS) e vishing (voz)|Spear phishing: alvo específico|Sinais: urgência, erro de português, link estranho|HTTPS não garante legitimidade"],
      ["Defesas", "Antivírus: detecta e remove (atualizar)|Firewall: filtra tráfego, não remove vírus|Atualizações (patches)|Senhas fortes + <b>MFA</b> (app > SMS)|Menor privilégio e bloqueio de tela"],
      ["Criptografia", "Simétrica: uma chave (AES)|Assimétrica: pública e privada (RSA)|Assinatura digital: chave <b>privada</b> assina, pública verifica|Garante autenticidade, integridade, não repúdio (não confidencialidade)|Certificado ICP-Brasil"],
      ["Backup", "Completo / incremental (último de qualquer tipo) / diferencial (último completo)|Regra <b>3-2-1</b>|Testar restauração|Cópia offline contra ransomware|Sincronização em nuvem não é backup"]
    ]],
    ["mb3-02", "#2E7D5B", "Excel e Sheets: fórmulas que caem", "Sintaxe, referências e funções", [
      ["Sintaxe", "Começa com =|Intervalo A1:A10 (dois-pontos)|Separador de argumentos ; (PT-BR)|Texto entre aspas"],
      ["Referências", "Relativa A1: muda ao copiar|Absoluta $A$1: fixa (F4)|Mista $A1 ou A$1|Outra aba: Plan2!A1"],
      ["Funções básicas", "SOMA, MÉDIA, MÁXIMO, MÍNIMO|CONT.NÚM (números) x CONT.VALORES (não vazias)|<b>SE</b>(teste; se V; se F)|E / OU dentro do SE|ARRED, HOJE, AGORA, CONCAT"],
      ["Condicionais", "<b>CONT.SE</b>(intervalo; critério): conta|<b>SOMASE</b>(intervalo; critério; soma): soma|SOMASES: intervalo da soma primeiro|MÉDIASE"],
      ["Busca", "<b>PROCV</b>(valor; matriz; coluna; FALSO)|Procura só na 1ª coluna, retorna à direita|PROCH: horizontal|PROCX: qualquer direção|#N/D quando não encontra"],
      ["Dados", "Classificar (selecionar tudo)|Filtro oculta, não exclui (Ctrl+Shift+L)|Formatação condicional|Tabela dinâmica|Gráficos: colunas, linhas, pizza"]
    ]],
    ["mb3-03", "#1F5F8B", "Atalhos do dia a dia", "Windows, navegadores, Word PT-BR e Outlook", [
      ["Windows", "Ctrl+C / X / V; <b>Ctrl+Z</b> desfaz; Ctrl+Y refaz|Alt+Tab alterna; Alt+F4 fecha|Win+E Explorador; Win+D área de trabalho|<b>Win+L</b> bloqueia; Win+I configurações|Shift+Delete exclui sem Lixeira"],
      ["Navegadores", "Ctrl+T nova guia; Ctrl+W fecha|Ctrl+Shift+T reabre guia fechada|Ctrl+Shift+N anônima (Chrome/Edge); Ctrl+Shift+P (Firefox)|Ctrl+H histórico; Ctrl+J downloads; Ctrl+D favorito|F5 atualiza; Ctrl+F5 ignora cache; F11 tela cheia"],
      ["Word PT-BR", "<b>Ctrl+B salva</b>; Ctrl+N negrito; Ctrl+I itálico; Ctrl+S sublinhado|Ctrl+L localizar; Ctrl+U substituir|Ctrl+E centraliza; Ctrl+J justifica|Ctrl+Enter quebra de página|Ctrl+T seleciona tudo; Ctrl+A abre"],
      ["Outlook", "Ctrl+N novo e-mail; Ctrl+Enter envia|Ctrl+R responde; Ctrl+Shift+R a todos|<b>Ctrl+F encaminha</b> (não localiza)|Ctrl+Q lido; Ctrl+U não lido"],
      ["Apresentação", "F5 do início; Shift+F5 do slide atual|Ctrl+M novo slide|B tela preta; W tela branca; Esc sai|Alt+F5 modo do apresentador"]
    ]],
    ["mb3-04", "#6B4E9B", "Nuvem e IA", "Modelos, características e uso responsável", [
      ["Modelos de serviço", "<b>IaaS</b>: infraestrutura (máquinas virtuais)|<b>PaaS</b>: plataforma para desenvolver|<b>SaaS</b>: software pronto (Microsoft 365, Workspace)|Quanto mais alto, menos o cliente gerencia"],
      ["Implantação", "Pública: compartilhada (AWS, Azure, Google)|Privada: dedicada|Híbrida: mistura|Comunitária: órgãos com interesse comum"],
      ["Características", "Sob demanda e autoatendimento|<b>Elasticidade</b>|Serviço medido (paga pelo uso)|Acesso pela rede|Responsabilidade compartilhada"],
      ["IA: conceitos", "Machine learning aprende com dados|Deep learning: redes neurais|LLM e IA generativa|Prompt|<b>Alucinação</b> e viés"],
      ["IA: uso responsável", "Conferir citações jurídicas na fonte|Não inserir dados pessoais em IA pública|LGPD: revisão de decisão automatizada (art. 20)|Supervisão humana|Servidor responde pelo que assina"]
    ]]
  ],
  cartoes: [
    ["b3-02", "O que fazem Ctrl + Z e Ctrl + Y?", "Ctrl + Z desfaz a última ação; Ctrl + Y refaz a ação desfeita."],
    ["b3-02", "Qual a diferença entre Delete e Shift + Delete no Windows?", "Delete envia para a Lixeira (recuperável); Shift + Delete exclui permanentemente."],
    ["b3-02", "O que acontece ao arrastar um arquivo entre pastas da mesma unidade e entre unidades diferentes?", "Mesma unidade: move. Unidades diferentes (ex.: para um pen drive): copia. Ctrl força cópia; Shift força mover."],
    ["b3-02", "Quais arquivos excluídos não vão para a Lixeira do Windows?", "Os de pen drives e unidades removíveis, os de unidades de rede, os excluídos com Shift + Delete e os maiores que a capacidade da Lixeira."],
    ["b3-02", "Que requisitos de hardware o Windows 11 exige que o Windows 10 não exigia?", "TPM 2.0, UEFI com Secure Boot e processador compatível (lista da Microsoft), além de 4 GB de RAM e 64 GB de armazenamento."],
    ["b3-05", "Qual a diferença entre CONT.SE e SOMASE?", "CONT.SE conta quantas células atendem a um critério; SOMASE soma os valores de um intervalo cujas células correspondentes atendem ao critério."],
    ["b3-05", "Qual a sintaxe da função SE?", "=SE(teste_lógico; valor_se_verdadeiro; valor_se_falso). Ex.: =SE(D2=\"Pago\";\"OK\";\"Cobrar\")."],
    ["b3-05", "O que faz =PROCV(B2;$H$2:$I$3;2;FALSO)?", "Procura o valor de B2 na primeira coluna de H2:I3 e retorna o valor da 2ª coluna (I) na mesma linha, com correspondência exata (FALSO)."],
    ["b3-05", "Ao copiar =A1*$B$1 de C1 para C2, qual fórmula resulta?", "=A2*$B$1: a referência relativa A1 desloca para A2; a absoluta $B$1 permanece."],
    ["b3-05", "O que significa ##### em uma célula do Excel?", "A coluna é estreita demais para exibir o número ou a data; não é erro de cálculo. Basta alargar a coluna."],
    ["b3-05", "Qual a diferença entre CONT.NÚM e CONT.VALORES?", "CONT.NÚM conta só células com números; CONT.VALORES conta todas as células não vazias (números ou texto)."],
    ["b3-05", "O filtro do Excel exclui as linhas que não atendem ao critério?", "Não; apenas as oculta. Atalho: Ctrl + Shift + L. SUBTOTAL(9; ...) soma só as linhas visíveis."],
    ["b3-04", "No Word em português do Brasil, o que fazem Ctrl + B e Ctrl + N?", "Ctrl + B salva; Ctrl + N aplica negrito (na versão em inglês, Ctrl + S salva e Ctrl + B aplica negrito)."],
    ["b3-04", "Qual a diferença entre Ctrl + Enter e Shift + Enter no Word?", "Ctrl + Enter insere quebra de página; Shift + Enter insere quebra de linha sem criar novo parágrafo."],
    ["b3-04", "Para que serve a quebra de seção?", "Permitir formatações diferentes em partes do documento: orientação, margens, colunas, cabeçalhos e numeração de páginas distintas."],
    ["b3-04", "O que o controle de alterações faz com o texto excluído?", "Marca-o como exclusão (tachado ou em balão) para que o revisor aceite ou rejeite; não apaga definitivamente."],
    ["b3-06", "Transição x animação no PowerPoint?", "Transição: efeito na passagem entre slides. Animação: efeito aplicado a objetos (texto, imagem) dentro de um slide."],
    ["b3-06", "F5 e Shift + F5 no PowerPoint?", "F5 inicia a apresentação do primeiro slide; Shift + F5 inicia do slide atual."],
    ["b3-06", "Onde ficam os arquivos compartilhados em um canal do Teams e em um chat do Teams?", "Canal: biblioteca do SharePoint da equipe. Chat: OneDrive de quem enviou."],
    ["b3-07", "Qual a diferença entre internet, intranet e extranet?", "Internet: rede pública mundial. Intranet: rede privada da organização com tecnologias web, acesso restrito. Extranet: intranet estendida a parceiros externos autorizados."],
    ["b3-07", "O que a navegação anônima (InPrivate) faz e o que não faz?", "Não grava histórico, cookies, cache e dados de formulário no dispositivo. Não esconde a navegação do provedor, do empregador nem dos sites; downloads e favoritos permanecem."],
    ["b3-07", "Qual a função do DNS? E do DHCP?", "DNS traduz nomes de domínio (www.cofen.gov.br) em endereços IP. DHCP distribui endereços IP automaticamente aos dispositivos da rede."],
    ["b3-07", "O que garante o HTTPS?", "Criptografia da comunicação entre navegador e servidor (TLS) e autenticação do servidor pelo certificado. Não garante que o site seja honesto: há phishing com HTTPS."],
    ["b3-07", "Ctrl + T, Ctrl + W e Ctrl + Shift + T no navegador?", "Ctrl + T abre nova guia; Ctrl + W fecha a guia atual; Ctrl + Shift + T reabre a última guia fechada."],
    ["b3-08", "Diferença entre Cc e Cco?", "Cc (com cópia): destinatários visíveis a todos. Cco (cópia oculta): destinatário invisível aos demais; os de Cco não recebem 'Responder a todos'."],
    ["b3-08", "Responder x Encaminhar quanto aos anexos?", "Responder não inclui os anexos originais; Encaminhar inclui."],
    ["b3-08", "SMTP, IMAP e POP3: função de cada um?", "SMTP envia. IMAP recebe mantendo as mensagens no servidor, sincronizadas entre dispositivos. POP3 baixa as mensagens para o dispositivo e, por padrão, as remove do servidor."],
    ["b3-08", "O que fazem os operadores site:, filetype: e as aspas no Google?", "site: restringe a um domínio; filetype: restringe ao tipo de arquivo (pdf, xlsx); aspas exigem a frase exata na ordem."],
    ["b3-09", "O que acontece ao renomear relatorio.xlsx para relatorio.pdf?", "Só o nome muda; o conteúdo continua sendo planilha e o arquivo não abrirá corretamente como PDF. Conversão exige 'Salvar como' ou exportar."],
    ["b3-09", "Quais os três papéis de compartilhamento do Google Drive?", "Leitor (visualiza), Comentarista (visualiza e comenta/sugere) e Editor (altera e, se permitido, compartilha)."],
    ["b3-09", "Qual a diferença entre Meu Drive e Drive compartilhado?", "Meu Drive pertence ao usuário; o Drive compartilhado pertence à equipe/organização, e os arquivos permanecem quando um membro sai."],
    ["b3-10", "Vírus x worm?", "Vírus se anexa a arquivos e depende de execução pelo usuário para se propagar; worm se propaga sozinho pela rede, explorando vulnerabilidades."],
    ["b3-10", "O que é ransomware e qual a principal defesa?", "Malware que criptografa os arquivos e exige resgate. Defesa principal: backup atualizado e desconectado (offline ou imutável), além de atualizações e cautela com anexos."],
    ["b3-10", "O que é phishing?", "Fraude por engenharia social (e-mail, SMS, site falso) que imita instituição confiável para obter senhas, dados ou pagamentos. Não é vírus."],
    ["b3-10", "Firewall remove vírus?", "Não. Firewall filtra o tráfego de rede por regras (portas, endereços, programas). Remover malware é função do antivírus."],
    ["b3-10", "Com qual chave se gera a assinatura digital e o que ela garante?", "Com a chave privada do signatário (verificada pela pública). Garante autenticidade, integridade e não repúdio; não garante confidencialidade."],
    ["b3-10", "Backup incremental x diferencial?", "Incremental: copia o que mudou desde o último backup de qualquer tipo. Diferencial: copia o que mudou desde o último backup completo."],
    ["b3-10", "O que é a regra 3-2-1 de backup?", "Três cópias dos dados, em dois tipos de mídia diferentes, com uma cópia fora do local (nuvem ou outro prédio)."],
    ["b3-11", "IaaS, PaaS e SaaS: um exemplo de cada?", "IaaS: máquinas virtuais (Amazon EC2, Azure VMs). PaaS: Google App Engine, Azure App Service. SaaS: Microsoft 365, Google Workspace."],
    ["b3-11", "Nuvem pública x privada x híbrida?", "Pública: infraestrutura do provedor compartilhada entre clientes. Privada: dedicada a uma organização. Híbrida: combinação das duas."],
    ["b3-11", "O que é elasticidade na computação em nuvem?", "Capacidade de aumentar e reduzir recursos rapidamente, conforme a demanda, pagando pelo uso."],
    ["b3-11", "O que é alucinação em IA generativa?", "Resposta plausível e bem escrita, porém falsa: fatos, números de lei, súmulas ou julgados inexistentes. Exige conferência na fonte oficial."],
    ["b3-11", "O que é aprendizado de máquina?", "Técnica de IA em que o sistema aprende padrões a partir de dados (supervisionado, não supervisionado, por reforço), em vez de seguir regras programadas manualmente."],
    ["b3-01", "RAM x armazenamento (HD/SSD)?", "RAM: memória de trabalho, volátil (apaga ao desligar), rápida. HD/SSD: armazenamento permanente de arquivos e programas. SSD é mais rápido que HD."],
    ["b3-01", "Dê exemplos de periféricos de entrada, de saída e híbridos.", "Entrada: teclado, mouse, scanner, microfone. Saída: monitor, impressora, caixas de som. Híbridos: tela sensível ao toque, multifuncional, pen drive."],
    ["b3-03", "Diferenças básicas entre Android e iOS?", "Android: Google, código aberto, vários fabricantes, Google Play, permite APK. iOS: Apple, fechado, só iPhone, App Store, sem instalação fora da loja."]
  ],
  questoes: [
    { t: "b3-01", q: "A memória RAM é um dispositivo de armazenamento permanente, no qual ficam gravados os arquivos do usuário mesmo após o desligamento do computador.", g: false, e: "ERRADO. A RAM é memória de trabalho, volátil: seu conteúdo se perde ao desligar. Armazenamento permanente é feito em HD ou SSD." },
    { t: "b3-01", q: "Uma impressora multifuncional, que imprime e digitaliza documentos, é classificada como periférico de entrada e saída.", g: true, e: "CERTO. Imprimir é saída; digitalizar (scanner) é entrada. Dispositivos que fazem ambos são híbridos (entrada e saída), como a tela sensível ao toque e o pen drive." },
    { t: "b3-01", q: "Em uma conexão de internet de 100 Mbps, a velocidade máxima teórica de download é de 100 megabytes por segundo.", g: false, e: "ERRADO. Mbps é megabit por segundo; 1 byte = 8 bits, logo 100 Mbps correspondem a 12,5 MB/s." },
    { t: "b3-02", q: "No Windows, o atalho Ctrl + Z desfaz a última ação, e o atalho Ctrl + Y refaz a ação desfeita.", g: true, e: "CERTO. Ctrl + Z = desfazer; Ctrl + Y = refazer. Vale para o Explorador e para a maioria dos aplicativos." },
    { t: "b3-02", q: "No Windows 11, ao arrastar com o mouse um arquivo da pasta Documentos para um pen drive, o arquivo é movido, deixando de existir na pasta de origem.", g: false, e: "ERRADO. Arrastar entre unidades diferentes copia por padrão; na mesma unidade, move. Para mover entre unidades, use Shift ao arrastar ou Recortar/Colar." },
    { t: "b3-02", q: "Arquivos excluídos de um pen drive com a tecla Delete podem ser recuperados posteriormente na Lixeira do Windows.", g: false, e: "ERRADO. Arquivos de unidades removíveis e de rede não passam pela Lixeira; a exclusão é definitiva." },
    { t: "b3-02", q: "O atalho Win + L bloqueia a sessão do usuário no Windows, mantendo os programas abertos e exigindo a senha ou o PIN para retomar o trabalho.", g: true, e: "CERTO. Win + L bloqueia a tela (não faz logoff nem fecha programas). É a prática recomendada ao se afastar da estação." },
    { t: "b3-03", q: "O Android é um sistema operacional de código aberto desenvolvido pelo Google e utilizado por diversos fabricantes de smartphones, enquanto o iOS é exclusivo dos dispositivos da Apple.", g: true, e: "CERTO. Android (AOSP) é aberto e adotado por Samsung, Motorola, Xiaomi etc.; iOS é fechado e roda apenas no iPhone." },
    { t: "b3-03", q: "No iPhone, aplicativos podem ser instalados a partir de arquivos APK obtidos em sites, desde que o usuário habilite a opção de fontes desconhecidas.", g: false, e: "ERRADO. APK é o formato de pacote do Android. No iOS, a instalação se dá pela App Store; não há a opção 'fontes desconhecidas'." },
    { t: "b3-04", q: "No Microsoft Word em português do Brasil, o atalho Ctrl + B salva o documento, e o atalho Ctrl + N aplica negrito ao texto selecionado.", g: true, e: "CERTO. Na versão em português, Ctrl + B = salvar (Ctrl + S = sublinhado; Ctrl + I = itálico; Ctrl + N = negrito). Na versão em inglês, Ctrl + S salva e Ctrl + B aplica negrito." },
    { t: "b3-04", q: "No Google Docs, é necessário salvar o documento periodicamente com Ctrl + S para não perder as alterações.", g: false, e: "ERRADO. O Google Docs salva automaticamente cada alteração no Drive e mantém histórico de versões; não há botão Salvar." },
    { t: "b3-04", q: "No Word, o recurso Controlar Alterações registra inserções e exclusões feitas em uma minuta de parecer, permitindo que o revisor as aceite ou rejeite posteriormente.", g: true, e: "CERTO. Revisão > Controlar Alterações (Ctrl + Shift + E). As exclusões ficam marcadas, não apagadas, até a aceitação. No Docs, o equivalente é o modo Sugestão." },
    { t: "b3-04", q: "No Word, a inserção de uma quebra de seção permite que a numeração de páginas e a orientação (retrato ou paisagem) sejam diferentes em partes distintas do mesmo documento.", g: true, e: "CERTO. A quebra de seção (Layout > Quebras) divide o documento em seções com formatação de página independente; a quebra de página não faz isso." },
    { t: "b3-05", q: "Em uma planilha de anuidades, a fórmula =CONT.SE(D2:D100;\"Pendente\") retorna a soma dos valores das anuidades pendentes.", g: false, e: "ERRADO. CONT.SE conta quantas células do intervalo atendem ao critério (quantidade de pendentes). Para somar valores condicionalmente, usa-se SOMASE(D2:D100;\"Pendente\";C2:C100)." },
    { t: "b3-05", q: "No Excel, se a célula C1 contém a fórmula =A1+B1 e ela for copiada para C2, a fórmula resultante será =A2+B2.", g: true, e: "CERTO. Referências relativas se ajustam ao deslocamento: uma linha abaixo, A1 vira A2 e B1 vira B2." },
    { t: "b3-05", q: "No Excel, se a célula E2 contém =C2*$G$1 e for copiada para E3, a fórmula resultante será =C3*$G$2.", g: false, e: "ERRADO. $G$1 é referência absoluta e não se altera; o resultado é =C3*$G$1." },
    { t: "b3-05", q: "A função PROCV do Excel localiza um valor na primeira coluna de uma matriz e retorna o valor de outra coluna na mesma linha, sendo o argumento FALSO usado para exigir correspondência exata.", g: true, e: "CERTO. =PROCV(valor; matriz; núm_coluna; FALSO). A busca ocorre apenas na primeira coluna da matriz; o PROCX (XLOOKUP) remove essa limitação." },
    { t: "b3-05", q: "Em uma planilha com os valores 600, 400, 600, 400 e 400 em C2:C6, a fórmula =SE(MÉDIA(C2:C6)>500;\"Alta\";\"Baixa\") retorna 'Alta'.", g: false, e: "ERRADO. MÉDIA(C2:C6) = 2.400/5 = 480, que não é maior que 500; o SE retorna 'Baixa'." },
    { t: "b3-05", q: "No Excel, ao aplicar um filtro (Ctrl + Shift + L) e selecionar apenas as linhas com situação 'Pago', as demais linhas são excluídas da planilha.", g: false, e: "ERRADO. O filtro apenas oculta as linhas que não atendem ao critério; elas reaparecem ao limpar o filtro." },
    { t: "b3-06", q: "No PowerPoint, as transições são efeitos aplicados a textos e imagens dentro de um slide, enquanto as animações controlam a passagem de um slide para outro.", g: false, e: "ERRADO. Está invertido: transições ocorrem entre slides; animações se aplicam a objetos dentro do slide." },
    { t: "b3-06", q: "No PowerPoint, a tecla F5 inicia a apresentação a partir do primeiro slide, e Shift + F5 a inicia a partir do slide selecionado.", g: true, e: "CERTO. F5 = do início; Shift + F5 = do slide atual. Esc encerra." },
    { t: "b3-06", q: "No Microsoft Teams, os arquivos compartilhados em um canal de uma equipe são armazenados na biblioteca de documentos do SharePoint associada à equipe.", g: true, e: "CERTO. Canais usam SharePoint; arquivos enviados em chats privados ficam no OneDrive de quem enviou." },
    { t: "b3-07", q: "A intranet de uma autarquia é uma rede privada que utiliza as mesmas tecnologias da internet, como navegadores e o protocolo HTTP, mas com acesso restrito aos seus servidores e empregados.", g: true, e: "CERTO. Intranet = tecnologias web em rede interna, restrita. A extensão a parceiros externos autorizados é a extranet." },
    { t: "b3-07", q: "O protocolo HTTPS, identificado pelo cadeado no navegador, garante que o site acessado é legítimo e não se trata de uma página de phishing.", g: false, e: "ERRADO. HTTPS garante criptografia da comunicação e que o certificado corresponde ao domínio exibido; sites fraudulentos também obtêm certificados e usam HTTPS." },
    { t: "b3-07", q: "A navegação anônima do Google Chrome impede que o provedor de internet e o administrador da rede do órgão identifiquem os sites visitados pelo usuário.", g: false, e: "ERRADO. O modo anônimo apenas não grava localmente histórico, cookies e cache; o tráfego continua visível ao provedor, ao administrador da rede e aos sites." },
    { t: "b3-07", q: "No endereço https://www.cofen.gov.br/legislacao, o trecho 'cofen.gov.br' corresponde ao nome de domínio, e '.gov.br' indica tratar-se de órgão governamental brasileiro.", g: true, e: "CERTO. 'https' é o protocolo; 'www' é o host/subdomínio; 'cofen.gov.br' é o domínio registrado; '/legislacao' é o caminho." },
    { t: "b3-07", q: "O serviço DNS é responsável por atribuir automaticamente endereços IP aos computadores que se conectam a uma rede.", g: false, e: "ERRADO. Atribuição automática de IP é função do DHCP. O DNS traduz nomes de domínio em endereços IP." },
    { t: "b3-08", q: "Ao enviar um e-mail institucional para dezenas de inscritos, inserir os endereços no campo Cco impede que cada destinatário veja os endereços dos demais.", g: true, e: "CERTO. Cco (cópia oculta) esconde os destinatários uns dos outros; é a prática recomendada em envios em massa, inclusive por proteção de dados pessoais (LGPD)." },
    { t: "b3-08", q: "Ao utilizar a opção Responder a todos, a resposta é enviada também aos destinatários que estavam em cópia oculta (Cco) na mensagem original.", g: false, e: "ERRADO. Quem responde não tem acesso aos endereços em Cco; a resposta vai ao remetente e aos destinatários em Para e Cc." },
    { t: "b3-08", q: "O protocolo IMAP permite que as mensagens permaneçam no servidor e sejam sincronizadas entre vários dispositivos, enquanto o POP3, por padrão, baixa as mensagens para o dispositivo e as remove do servidor.", g: true, e: "CERTO. IMAP = sincronização no servidor (padrão atual); POP3 = download local. SMTP é o protocolo de envio." },
    { t: "b3-08", q: "No Google, a pesquisa anuidade site:cofen.gov.br filetype:pdf retorna apenas arquivos PDF do domínio cofen.gov.br que contenham o termo 'anuidade'.", g: true, e: "CERTO. 'site:' restringe o domínio; 'filetype:' restringe o tipo de arquivo; os operadores podem ser combinados." },
    { t: "b3-08", q: "No Google, o uso de aspas em torno de uma expressão faz o buscador retornar páginas que contenham as palavras em qualquer ordem.", g: false, e: "ERRADO. Aspas exigem a expressão exata, na ordem digitada. Sem aspas, as palavras podem aparecer separadas e em qualquer ordem." },
    { t: "b3-09", q: "Ao renomear, no Explorador de Arquivos, o arquivo planilha_anuidades.xlsx para planilha_anuidades.pdf, o arquivo é convertido para o formato PDF.", g: false, e: "ERRADO. Alterar a extensão só muda o nome; o conteúdo continua sendo uma planilha e não abrirá corretamente. Para converter, use Salvar como ou Exportar para PDF." },
    { t: "b3-09", q: "No Google Drive, um usuário com permissão de Comentarista pode inserir comentários e sugestões em um documento, mas não pode alterar diretamente seu conteúdo.", g: true, e: "CERTO. Papéis: Leitor (vê), Comentarista (vê e comenta/sugere), Editor (altera)." },
    { t: "b3-09", q: "Arquivos excluídos do OneDrive são removidos imediatamente e de forma definitiva, não havendo possibilidade de recuperação.", g: false, e: "ERRADO. O OneDrive tem lixeira própria (30 dias no pessoal, 93 dias no empresarial) e histórico de versões." },
    { t: "b3-09", q: "No Google Drive, os arquivos armazenados em um Drive compartilhado pertencem à equipe, e não ao usuário que os criou, permanecendo disponíveis mesmo que esse usuário deixe a organização.", g: true, e: "CERTO. Essa é a diferença central entre Drive compartilhado e Meu Drive, e a razão de o órgão preferir drives compartilhados para documentos institucionais." },
    { t: "b3-10", q: "Worm é um tipo de malware que se propaga automaticamente pela rede, explorando vulnerabilidades, sem depender da execução de um arquivo hospedeiro pelo usuário.", g: true, e: "CERTO. Essa autonomia distingue o worm do vírus, que precisa infectar um arquivo e ser executado." },
    { t: "b3-10", q: "Phishing é um tipo de vírus que criptografa os arquivos do computador e exige pagamento de resgate para liberá-los.", g: false, e: "ERRADO. Phishing é fraude por engenharia social (mensagens e sites falsos para obter dados). O malware que criptografa e exige resgate é o ransomware." },
    { t: "b3-10", q: "O firewall é um mecanismo de segurança capaz de detectar e remover vírus já instalados no computador.", g: false, e: "ERRADO. O firewall controla o tráfego de rede (conexões de entrada e saída) com base em regras; detecção e remoção de malware são funções do antivírus." },
    { t: "b3-10", q: "A assinatura digital de um documento é gerada com a chave privada do signatário e verificada com a chave pública correspondente, garantindo autenticidade, integridade e não repúdio.", g: true, e: "CERTO. Criptografia assimétrica: a chave privada (sigilosa) assina; a pública (no certificado) verifica. A assinatura não garante confidencialidade." },
    { t: "b3-10", q: "O backup incremental copia todos os arquivos modificados desde o último backup completo, independentemente de backups intermediários.", g: false, e: "ERRADO. Essa é a definição do backup diferencial. O incremental copia apenas o que mudou desde o último backup de qualquer tipo (completo ou incremental)." },
    { t: "b3-10", q: "Um e-mail que simula ser do setor de TI do Cofen, com tom de urgência e link para 'validar a senha' em página externa, apresenta características típicas de phishing e deve ser reportado, sem clicar no link.", g: true, e: "CERTO. Urgência, pedido de credenciais, remetente que imita a instituição e link externo são os sinais clássicos; o setor de TI nunca pede senha por e-mail." },
    { t: "b3-10", q: "A autenticação em dois fatores por aplicativo autenticador é considerada mais segura que a por código enviado via SMS, que está sujeita a fraudes como a clonagem de chip.", g: true, e: "CERTO. SMS é o segundo fator mais fraco (SIM swap, interceptação). Aplicativos autenticadores e chaves físicas são preferíveis." },
    { t: "b3-11", q: "O Microsoft 365 e o Google Workspace, acessados pelo navegador mediante assinatura, são exemplos do modelo de computação em nuvem conhecido como SaaS (software como serviço).", g: true, e: "CERTO. SaaS entrega o aplicativo pronto; o cliente gerencia só seus dados e configurações. IaaS entrega infraestrutura; PaaS, plataforma de desenvolvimento." },
    { t: "b3-11", q: "Na nuvem privada, a infraestrutura é compartilhada por diversas organizações clientes do mesmo provedor, o que reduz custos.", g: false, e: "ERRADO. Infraestrutura compartilhada entre clientes caracteriza a nuvem pública. A privada é dedicada a uma única organização." },
    { t: "b3-11", q: "Na computação em nuvem, a elasticidade é a capacidade de aumentar ou reduzir rapidamente os recursos computacionais conforme a demanda, pagando-se pelo uso efetivo.", g: true, e: "CERTO. Elasticidade e serviço medido são características essenciais da nuvem segundo o NIST, junto com autoatendimento sob demanda, acesso amplo pela rede e agrupamento de recursos." },
    { t: "b3-11", q: "As ferramentas de inteligência artificial generativa, por serem treinadas em grandes volumes de dados, produzem apenas informações verificadas, de modo que citações legais geradas por elas podem ser incluídas em pareceres sem conferência.", g: false, e: "ERRADO. Modelos de linguagem podem alucinar: inventar leis, artigos, súmulas e julgados plausíveis, porém inexistentes. Toda citação deve ser conferida na fonte oficial." },
    { t: "b3-11", q: "Aprendizado de máquina é a técnica de inteligência artificial em que o sistema identifica padrões a partir de dados, em vez de seguir regras explicitamente programadas para cada decisão.", g: true, e: "CERTO. Machine learning aprende com exemplos (supervisionado, não supervisionado, por reforço); deep learning usa redes neurais profundas e é a base da IA generativa." },
    { t: "b3-11", q: "Inserir dados pessoais de inscritos e peças de processos ético-disciplinares em ferramentas públicas de IA generativa para resumo é prática compatível com a LGPD, desde que o servidor exclua o histórico da conversa em seguida.", g: false, e: "ERRADO. Dados pessoais e sigilosos não devem ser enviados a serviços públicos de IA sem base legal, contrato e garantias; excluir o histórico não desfaz o tratamento nem o eventual uso para treinamento. A LGPD exige medidas de segurança (art. 46)." }
  ],
  simulado: [
    { t: "b3-01", q: "O SSD é um dispositivo de armazenamento baseado em memória flash, sem partes móveis, mais rápido e silencioso que o disco rígido tradicional (HD).", g: true, e: "CERTO. A ausência de partes mecânicas torna o SSD mais rápido, silencioso e resistente a impactos; o HD magnético é mais barato por GB." },
    { t: "b3-02", q: "No Windows, o atalho Alt + Tab alterna entre as janelas abertas, e o atalho Alt + F4 fecha a janela ativa.", g: true, e: "CERTO. Alt + Tab = alternar janelas; Alt + F4 = fechar o programa/janela ativa (Ctrl + W fecha guia ou documento)." },
    { t: "b3-02", q: "O Windows 11 pode ser instalado em qualquer computador que execute o Windows 10, sem requisitos adicionais de hardware.", g: false, e: "ERRADO. O Windows 11 exige TPM 2.0, UEFI com Secure Boot, processador compatível, 4 GB de RAM e 64 GB de armazenamento, o que excluiu muitos PCs com Windows 10." },
    { t: "b3-03", q: "Em um smartphone Android, recomenda-se conceder a cada aplicativo apenas as permissões necessárias ao seu funcionamento, revisando-as nas configurações de privacidade.", g: true, e: "CERTO. Princípio do menor privilégio aplicado ao celular: um app de lanterna não precisa de acesso a contatos ou localização." },
    { t: "b3-04", q: "No Word, o atalho Ctrl + Enter insere uma quebra de linha dentro do mesmo parágrafo, sem iniciar nova página.", g: false, e: "ERRADO. Ctrl + Enter insere quebra de página. A quebra de linha sem novo parágrafo é Shift + Enter." },
    { t: "b3-05", q: "Em uma planilha com os valores 600, 400, 600, 400 e 400 em C2:C6 e as situações Pago, Pago, Pendente, Pago e Pendente em D2:D6, a fórmula =SOMASE(D2:D6;\"Pendente\";C2:C6) retorna 1.000.", g: true, e: "CERTO. Soma os valores de C cujas células correspondentes em D são 'Pendente': linhas 3 e 5 = 600 + 400 = 1.000." },
    { t: "b3-05", q: "No Excel, a mensagem ##### exibida em uma célula indica erro de sintaxe na fórmula.", g: false, e: "ERRADO. ##### indica que a coluna é estreita demais para exibir o número ou a data. Erros de fórmula aparecem como #NOME?, #VALOR!, #DIV/0!, #REF!, #N/D." },
    { t: "b3-05", q: "No Excel, a fórmula =SOMA(A1;A5) soma os valores das células A1, A2, A3, A4 e A5.", g: false, e: "ERRADO. O ponto e vírgula separa argumentos: soma apenas A1 e A5. Para o intervalo, usa-se =SOMA(A1:A5), com dois-pontos." },
    { t: "b3-06", q: "No Google Meet e no Microsoft Teams, é possível compartilhar apenas uma janela ou guia específica do navegador, em vez de toda a tela, o que evita a exposição de outros documentos abertos.", g: true, e: "CERTO. Ambos oferecem compartilhar tela inteira, janela ou guia/aplicativo; compartilhar só a janela é a prática recomendada em reuniões institucionais." },
    { t: "b3-07", q: "Chrome e Edge utilizam o mesmo motor de renderização (Chromium), razão pela qual as extensões da Chrome Web Store podem ser instaladas no Edge.", g: true, e: "CERTO. O Edge atual é baseado no Chromium; o Firefox usa motor próprio (Gecko) e tem loja de extensões separada." },
    { t: "b3-07", q: "No navegador, o atalho Ctrl + Shift + T abre uma nova guia em branco.", g: false, e: "ERRADO. Ctrl + Shift + T reabre a última guia fechada; a nova guia é Ctrl + T." },
    { t: "b3-08", q: "No Microsoft Outlook, o atalho Ctrl + F abre a caixa de pesquisa para localizar mensagens.", g: false, e: "ERRADO. No Outlook, Ctrl + F encaminha a mensagem selecionada. A pesquisa é Ctrl + E ou F3." },
    { t: "b3-08", q: "A pesquisa cofen OR coren no Google retorna páginas que contenham pelo menos um dos dois termos.", g: true, e: "CERTO. O operador OR (em maiúsculas) é a disjunção; sem ele, o buscador tende a exigir ambos os termos." },
    { t: "b3-09", q: "Compactar em ZIP uma pasta com fotografias no formato JPG reduz drasticamente o espaço ocupado, pois a compactação elimina a redundância das imagens.", g: false, e: "ERRADO. JPG já é um formato comprimido; o ZIP reduz pouco ou nada seu tamanho. Ganhos grandes ocorrem em texto, documentos e planilhas." },
    { t: "b3-09", q: "No Windows, dois arquivos com o mesmo nome e extensões diferentes, como relatorio.docx e relatorio.pdf, podem coexistir na mesma pasta.", g: true, e: "CERTO. O nome completo inclui a extensão; o que não pode haver é dois arquivos com nome e extensão idênticos na mesma pasta." },
    { t: "b3-10", q: "Um disco externo mantido permanentemente conectado ao computador e usado como único backup protege adequadamente os dados contra ransomware.", g: false, e: "ERRADO. O ransomware criptografa todas as unidades acessíveis, inclusive discos conectados e pastas sincronizadas. O backup contra ransomware deve ser offline ou imutável (regra 3-2-1)." },
    { t: "b3-10", q: "A regra 3-2-1 de backup recomenda manter três cópias dos dados, em dois tipos de mídia diferentes, com uma delas armazenada fora do local.", g: true, e: "CERTO. Três cópias, duas mídias, uma off-site (nuvem ou outro prédio); variante 3-2-1-1-0 adiciona cópia offline e verificação sem erros." },
    { t: "b3-10", q: "A criptografia simétrica utiliza um par de chaves, pública e privada, enquanto a assimétrica utiliza uma única chave compartilhada entre as partes.", g: false, e: "ERRADO. Está invertido: simétrica usa uma única chave (AES); assimétrica usa par de chaves pública e privada (RSA), base da assinatura digital." },
    { t: "b3-11", q: "Em um modelo IaaS, o provedor de nuvem fornece servidores virtuais, armazenamento e rede, cabendo ao cliente instalar e gerenciar o sistema operacional e as aplicações.", g: true, e: "CERTO. IaaS = infraestrutura (ex.: Amazon EC2, Azure VMs). Em PaaS o provedor também gerencia o SO e o ambiente; em SaaS, tudo exceto os dados do cliente." },
    { t: "b3-11", q: "Na computação em nuvem pública, a segurança das informações é de responsabilidade exclusiva do provedor, não cabendo ao órgão contratante medidas como gestão de senhas e autenticação multifator.", g: false, e: "ERRADO. Vigora o modelo de responsabilidade compartilhada: o provedor protege a infraestrutura; o cliente responde por contas, permissões, MFA e classificação dos dados. Pela LGPD, o controlador continua responsável." },
    { t: "b3-11", q: "A 'alucinação' em modelos de IA generativa consiste na produção de respostas plausíveis e bem redigidas, porém factualmente incorretas, como a citação de um acórdão inexistente.", g: true, e: "CERTO. Os modelos preveem texto provável, não verdadeiro; por isso toda referência jurídica gerada por IA deve ser conferida na fonte oficial." },
    { t: "b3-11", q: "O Copilot do Microsoft 365 e o Gemini do Google Workspace são exemplos de assistentes de inteligência artificial generativa integrados a aplicativos de escritório, capazes de resumir reuniões, redigir rascunhos de e-mail e sugerir fórmulas em planilhas.", g: true, e: "CERTO. Copilot integra-se a Word, Excel, Outlook, Teams e PowerPoint; Gemini, a Gmail, Docs, Sheets e Meet. O conteúdo gerado exige revisão humana." }
  ]
});

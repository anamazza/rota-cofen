# Rota COFEN · Advogado

App de estudo (PWA) para o concurso do Conselho Federal de Enfermagem, Edital nº 1/2026 (Instituto Quadrix), cargo **Advogado (código 400)**. Prova objetiva (120 itens certo/errado) e discursiva em **28/02/2027**.

Estrutura herdada do app Rota Transpetro: abas Hoje, Ler (resumos e leis na íntegra), Mapas mentais, Cartões, Testes (itens C/E e treino de discursiva) e Simulado no formato da prova. Não há login nem salvamento: tudo vive só enquanto a página está aberta.

## Pastas

| Caminho | O que é |
|---|---|
| `index.html`, `styles.css`, `app.js` | o aplicativo |
| `manifest.json`, `sw.js`, `icons/` | instalação como app (PWA) e uso offline |
| `data/b1.js` … `data/e8.js` | conteúdo por bloco do edital (temas, resumos, mapas, cartões, questões, simulado, discursiva) |
| `data/leis/*.json`, `data/leis-index.js` | leis na íntegra, baixadas do Planalto |
| `tools/fetch_leis.py` | baixa/atualiza as leis |
| `tools/build_sw.py` | regenera o `sw.js` (rodar após qualquer alteração de conteúdo) |
| `tools/validate.js` | confere a estrutura e as contagens dos arquivos de conteúdo |
| `CONTENT_SPEC.md` | formato dos arquivos de conteúdo |
| `_base/` | cópia do Rota Transpetro original, só para referência |

## Rodar localmente

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory rota-cofen
```

Depois abra http://localhost:8765 no navegador. O service worker só funciona em `http://localhost` ou `https://`.

## Atualizar conteúdo

1. Edite o arquivo do bloco em `data/` seguindo o `CONTENT_SPEC.md`.
2. `node tools/validate.js` (zero erros).
3. `python -P tools/build_sw.py` (nova versão do cache).
4. Em `app.js`, atualize `APP_VER` para a data da mudança.
5. Publique de novo. Quem já instalou recebe o aviso "Nova versão disponível" ao abrir.

## Publicar como PWA

Qualquer hospedagem estática com HTTPS serve: GitHub Pages, Cloudflare Pages, Netlify ou Vercel. Basta enviar o conteúdo da pasta `rota-cofen` (sem a `_base/`). No celular, abrir o endereço no Chrome (Android) ou Safari (iPhone) e usar "Adicionar à tela inicial".

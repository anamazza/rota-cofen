# -*- coding: utf-8 -*-
"""Baixa resoluções do site do Cofen (texto da página + anexos em PDF) e grava data/leis/<slug>.json.
Uso: python -P tools/fetch_cofen.py [slug ...]   (sem argumentos baixa todas)
     python -P tools/fetch_cofen.py --inspect     (só mostra o que cada página contém)
"""
import sys, os, re, json, html, urllib.request
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "data", "leis")
C = "https://www.cofen.gov.br/"
W = C + "wp-content/uploads/"

# slug: (nome, url da página, [PDFs anexos cujo texto é acrescentado ao fim])
NORMAS = {
    "rc726": ("Resolução Cofen 726/2023 — Regimento Interno do Cofen (alterada pelas Res. 745/2024 e 762/2024)",
              C + "resolucao-cofen-no-726-de-15-de-setembro-de-2023/", []),  # a página já traz o texto consolidado; o PDF anexo é a versão original de 2023
    "rc751": ("Resolução Cofen 751/2024 — organograma do Cofen (alterada pelas Res. 780/2025 e 794/2025)",
              C + "resolucao-cofen-no-751-de-10-de-maio-de-2024/",
              [W + "2024/05/Organograma___Atribuicoes_.pdf"]),
    "rc507": ("Resolução Cofen 507/2016 — Código de Ética dos Empregados Públicos do Sistema Cofen/Corens",
              C + "resolucao-cofen-no-05072016/", []),
    "rc564": ("Resolução Cofen 564/2017 — Código de Ética dos Profissionais de Enfermagem",
              C + "resolucao-cofen-no-5642017/", []),
    "rc706": ("Resolução Cofen 706/2022 — Código de Processo Ético-Disciplinar da Enfermagem (alterada pela Res. 758/2024)",
              C + "resolucao-cofen-no-706-2022/", []),
}


class T(HTMLParser):
    BLOCK = {"p", "div", "br", "tr", "li", "h1", "h2", "h3", "h4", "h5", "table", "blockquote", "center"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.cur, self.skip = [], [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("strike", "s", "del", "script", "style"):
            self.skip += 1
        if tag in self.BLOCK:
            self.flush()

    def handle_endtag(self, tag):
        if tag in ("strike", "s", "del", "script", "style"):
            self.skip = max(0, self.skip - 1)
        if tag in self.BLOCK:
            self.flush()

    def handle_data(self, d):
        if not self.skip:
            self.cur.append(d)

    def flush(self):
        s = re.sub(r"\s+", " ", "".join(self.cur)).strip()
        self.cur = []
        if s:
            self.out.append(s)

    def text(self):
        self.flush()
        return "\n".join(self.out)


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"})
    with urllib.request.urlopen(req, timeout=180) as r:
        return r.read()


def entry_content(htm):
    """Devolve só o <article>...</article> do post, sem a lista de anexos do fim."""
    m = re.search(r"<article[^>]*>(.*?)</article>", htm, re.S)
    body = m.group(1) if m else htm
    body = re.sub(r"<section[^>]*cofen-attachments.*?</section>", "", body, flags=re.S)
    return body


def page_text(url):
    raw = get(url)
    htm = raw.decode("utf-8", errors="replace")
    body = entry_content(htm)
    # remove blocos de compartilhamento/anexos da página (links para PDF ficam como texto solto)
    p = T(); p.feed(body)
    lines = [ln for ln in p.text().split("\n") if ln.strip()]
    clean = []
    for ln in lines:
        if re.match(r"^(Compartilhe|Anexos?|Arquivos?|Download|Baixar|Publicado em|Última atualização)", ln, re.I):
            continue
        clean.append(ln)
    return "\n".join(clean)


def pdf_text(url):
    import fitz  # PyMuPDF
    raw = get(url)
    doc = fitz.open(stream=raw, filetype="pdf")
    parts = []
    for page in doc:
        t = page.get_text("text")
        parts.append(t)
    txt = "\n".join(parts)
    # junta linhas quebradas no meio de frases (PDF), preservando quebras antes de Art./§/incisos/títulos
    lines = [ln.strip() for ln in txt.split("\n")]
    # cabeçalhos e rodapés repetidos em cada página
    freq = {}
    for ln in lines:
        if ln and len(ln) < 160:
            freq[ln] = freq.get(ln, 0) + 1
    rep = {ln for ln, n in freq.items() if n >= 5}
    out = []
    for ln in lines:
        if not ln or ln in rep:
            continue
        if re.match(r"^\d+$", ln):  # número de página
            continue
        starts = re.match(r"^(Art\.?\s*\d|§|Parágrafo|[IVXLC]+\s*[-–]|[a-z]\)|CAP[ÍI]TULO|T[ÍI]TULO|Se[çc][ãa]o|Subse[çc][ãa]o|ANEXO|DAS? |DOS? |DE |DA |[A-ZÁÉÍÓÚÇÃÕ ]{6,}$)", ln)
        if out and not starts and not re.search(r"[.;:]$", out[-1]) and not re.match(r"^[A-ZÁÉÍÓÚÇÃÕ ]{6,}$", out[-1]):
            out[-1] = out[-1] + " " + ln
        else:
            out.append(ln)
    return "\n".join(out)


def main(slugs, inspect=False):
    os.makedirs(OUT, exist_ok=True)
    ip = os.path.join(OUT, "index.json")
    idx = json.load(open(ip, encoding="utf-8")) if os.path.exists(ip) else {}
    for slug in slugs:
        nome, url, pdfs = NORMAS[slug]
        txt = page_text(url)
        if inspect:
            print("==", slug, len(txt), "chars | Art.:", len(re.findall(r"(?m)^Art\.? ?\d", txt)), "| CAPÍTULO:", txt.count("CAPÍTULO"), "| ANEXO:", txt.count("ANEXO"))
            print(txt[:400].replace("\n", " | ")); print("...", txt[-300:].replace("\n", " | ")); print()
            continue
        for u in pdfs:
            try:
                t = pdf_text(u)
                txt += "\n\nANEXO (texto extraído do PDF oficial)\n" + t
            except Exception as e:
                print("ERRO PDF", slug, u, e)
        txt = "\n".join(ln for ln in txt.split("\n") if ln.strip())
        with open(os.path.join(OUT, slug + ".json"), "w", encoding="utf-8") as f:
            json.dump({"n": nome, "t": txt, "url": url}, f, ensure_ascii=False)
        idx[slug] = {"n": nome, "chars": len(txt), "url": url}
        print("ok", slug, len(txt), "chars")
    if not inspect:
        with open(ip, "w", encoding="utf-8") as f:
            json.dump(idx, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    main(args or list(NORMAS.keys()), inspect="--inspect" in sys.argv)

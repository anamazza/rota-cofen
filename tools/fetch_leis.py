# -*- coding: utf-8 -*-
"""Baixa leis do Planalto e grava data/leis/<slug>.json no formato {"n": nome, "t": texto}.
Uso: python -P tools/fetch_leis.py [slug ...]   (sem argumentos baixa todas)
"""
import sys, os, re, json, html, urllib.request
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "data", "leis")
os.makedirs(OUT, exist_ok=True)

P = "https://www.planalto.gov.br/ccivil_03/"
LEIS = {
    "cf88":   ("Constituição Federal de 1988", P + "constituicao/constituicaocompilado.htm"),
    "l5905":  ("Lei 5.905/1973 — cria o Cofen e os Corens", P + "leis/l5905.htm"),
    "l7498":  ("Lei 7.498/1986 — exercício da enfermagem", P + "leis/l7498.htm"),
    "d94406": ("Decreto 94.406/1987 — regulamenta a Lei 7.498/1986", P + "decreto/1980-1989/d94406.htm"),
    "l9784":  ("Lei 9.784/1999 — processo administrativo federal", P + "leis/l9784.htm"),
    "l8429":  ("Lei 8.429/1992 — improbidade administrativa", P + "leis/l8429.htm"),
    "l12527": ("Lei 12.527/2011 — acesso à informação", P + "_ato2011-2014/2011/lei/l12527.htm"),
    "l13709": ("Lei 13.709/2018 — LGPD", P + "_ato2015-2018/2018/lei/l13709.htm"),
    "l12846": ("Lei 12.846/2013 — anticorrupção", P + "_ato2011-2014/2013/lei/l12846.htm"),
    "l14133": ("Lei 14.133/2021 — licitações e contratos", P + "_ato2019-2022/2021/lei/L14133.htm"),
    "l12514": ("Lei 12.514/2011 — anuidades dos conselhos profissionais", P + "_ato2011-2014/2011/lei/l12514.htm"),
    "lindb":  ("Decreto-Lei 4.657/1942 — LINDB", P + "decreto-lei/del4657compilado.htm"),
    "cc":     ("Lei 10.406/2002 — Código Civil", P + "leis/2002/l10406compilada.htm"),
    "cpc":    ("Lei 13.105/2015 — Código de Processo Civil", P + "_ato2015-2018/2015/lei/l13105.htm"),
    "clt":    ("Decreto-Lei 5.452/1943 — CLT", P + "decreto-lei/del5452.htm"),
    "l13467": ("Lei 13.467/2017 — reforma trabalhista", P + "_ato2015-2018/2017/lei/l13467.htm"),
    "l8906":  ("Lei 8.906/1994 — Estatuto da Advocacia e da OAB", P + "leis/l8906.htm"),
    "l13146": ("Lei 13.146/2015 — Lei Brasileira de Inclusão", P + "_ato2015-2018/2015/lei/l13146.htm"),
    "l14230": ("Lei 14.230/2021 — altera a Lei de Improbidade", P + "_ato2019-2022/2021/lei/L14230.htm"),
    "l9307":  ("Lei 9.307/1996 — arbitragem", P + "leis/l9307.htm"),
    "l12016": ("Lei 12.016/2009 — mandado de segurança", P + "_ato2007-2010/2009/lei/l12016.htm"),
    "l9868":  ("Lei 9.868/1999 — ADI e ADC", P + "leis/l9868.htm"),
    "l9882":  ("Lei 9.882/1999 — ADPF", P + "leis/l9882.htm"),
    "l8112":  ("Lei 8.112/1990 — regime jurídico dos servidores federais", P + "leis/l8112cons.htm"),
    "l12813": ("Lei 12.813/2013 — conflito de interesses", P + "_ato2011-2014/2013/lei/l12813.htm"),
    "d1171":  ("Decreto 1.171/1994 — Código de Ética do servidor federal", P + "decreto/d1171.htm"),
    "l10741": ("Lei 10.741/2003 — Estatuto da Pessoa Idosa", P + "leis/2003/l10.741.htm"),
    "l6830":  ("Lei 6.830/1980 — execução fiscal", P + "leis/l6830.htm"),
    "l11419": ("Lei 11.419/2006 — processo judicial eletrônico", P + "_ato2004-2006/2006/lei/l11419.htm"),
    "d20910": ("Decreto 20.910/1932 — prescrição contra a Fazenda Pública", P + "decreto/antigos/d20910.htm"),
    "l9873":  ("Lei 9.873/1999 — prescrição da ação punitiva federal", P + "leis/l9873.htm"),
    "l6019":  ("Lei 6.019/1974 — trabalho temporário e terceirização", P + "leis/l6019.htm"),
    "lcp95":  ("Lei Complementar 95/1998 — técnica legislativa", P + "leis/lcp/lcp95.htm"),
    "l8443":  ("Lei 8.443/1992 — Lei Orgânica do TCU", P + "leis/l8443.htm"),
    "d7724":  ("Decreto 7.724/2012 — regulamenta a LAI", P + "_ato2011-2014/2012/decreto/d7724.htm"),
    "dl200":  ("Decreto-Lei 200/1967 — organização da Administração Federal", P + "decreto-lei/del0200.htm"),
    "l13300": ("Lei 13.300/2016 — mandado de injunção", P + "_ato2015-2018/2016/lei/l13300.htm"),
    "l9507":  ("Lei 9.507/1997 — habeas data", P + "leis/l9507.htm"),
    "l4717":  ("Lei 4.717/1965 — ação popular", P + "leis/l4717.htm"),
    "l7347":  ("Lei 7.347/1985 — ação civil pública", P + "leis/l7347compilada.htm"),
    "l8080":  ("Lei 8.080/1990 — Lei Orgânica da Saúde (SUS)", P + "leis/l8080.htm"),
    "l8142":  ("Lei 8.142/1990 — participação e financiamento do SUS", P + "leis/l8142.htm"),
    "l13303": ("Lei 13.303/2016 — estatuto das estatais", P + "_ato2015-2018/2016/lei/l13303.htm"),
    "d9830":  ("Decreto 9.830/2019 — regulamenta os arts. 20 a 30 da LINDB", P + "_ato2019-2022/2019/decreto/d9830.htm"),
    "l13874": ("Lei 13.874/2019 — liberdade econômica", P + "_ato2019-2022/2019/lei/l13874.htm"),
    "l13460": ("Lei 13.460/2017 — defesa do usuário de serviços públicos", P + "_ato2015-2018/2017/lei/l13460.htm"),
    "d11129": ("Decreto 11.129/2022 — regulamenta a Lei Anticorrupção", P + "_ato2019-2022/2022/decreto/d11129.htm"),
    "d12002": ("Decreto 12.002/2024 — elaboração e redação de atos normativos", P + "_ato2023-2026/2024/decreto/d12002.htm"),
    "l6839":  ("Lei 6.839/1980 — registro de empresas nos conselhos profissionais", P + "leis/l6839.htm"),
    "l9289":  ("Lei 9.289/1996 — custas na Justiça Federal", P + "leis/l9289.htm"),
    "l10259": ("Lei 10.259/2001 — Juizados Especiais Federais", P + "leis/leis_2001/l10259.htm"),
    "l13140": ("Lei 13.140/2015 — mediação e autocomposição na Administração", P + "_ato2015-2018/2015/lei/l13140.htm"),
    "l8036":  ("Lei 8.036/1990 — FGTS", P + "leis/l8036consol.htm"),
    "l4090":  ("Lei 4.090/1962 — gratificação natalina (13º salário)", P + "leis/l4090.htm"),
    "l4749":  ("Lei 4.749/1965 — pagamento do 13º salário", P + "leis/l4749.htm"),
    "l605":   ("Lei 605/1949 — repouso semanal remunerado", P + "leis/l0605.htm"),
    "l12506": ("Lei 12.506/2011 — aviso prévio proporcional", P + "_ato2011-2014/2011/lei/l12506.htm"),
    "l11788": ("Lei 11.788/2008 — estágio", P + "_ato2007-2010/2008/lei/l11788.htm"),
    "l5584":  ("Lei 5.584/1970 — normas de processo do trabalho", P + "leis/l5584.htm"),
    "dl779":  ("Decreto-Lei 779/1969 — prerrogativas da Fazenda Pública na Justiça do Trabalho", P + "decreto-lei/del0779.htm"),
    "l13105": None,
}
LEIS = {k: v for k, v in LEIS.items() if v}


class T(HTMLParser):
    BLOCK = {"p", "div", "br", "tr", "li", "h1", "h2", "h3", "h4", "h5", "table", "blockquote", "center"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []
        self.skip = 0      # dentro de strike/s/del/script/style
        self.cur = []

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

    def handle_data(self, data):
        if self.skip:
            return
        self.cur.append(data)

    def flush(self):
        s = "".join(self.cur)
        self.cur = []
        s = re.sub(r"\s+", " ", s).strip()
        if s:
            self.out.append(s)

    def text(self):
        self.flush()
        return "\n".join(self.out)


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"})
    with urllib.request.urlopen(req, timeout=120) as r:
        raw = r.read()
    m = re.search(rb'charset=["\']?([A-Za-z0-9_-]+)', raw[:4000])
    enc = (m.group(1).decode("ascii") if m else "cp1252").lower()
    if enc in ("iso-8859-1", "latin-1", "latin1"):
        enc = "cp1252"
    try:
        return raw.decode(enc)
    except Exception:
        return raw.decode("cp1252", errors="replace")


def clean(txt):
    lines = []
    for ln in txt.split("\n"):
        ln = ln.strip()
        if not ln:
            continue
        # remove notas de rodapé "(Vide ...)" soltas em linha própria e links de navegação
        if re.match(r"^(Texto compilado|Mensagem de veto|Vigência|Regulamento|Texto para impressão|Presidência da República|Casa Civil|Subchefia para Assuntos Jurídicos|Secretaria-Geral)$", ln, re.I):
            continue
        lines.append(ln)
    return "\n".join(lines)


def main(slugs):
    idx = {}
    for slug in slugs:
        nome, url = LEIS[slug]
        try:
            htm = fetch(url)
        except Exception as e:
            print("ERRO", slug, e)
            continue
        p = T()
        p.feed(htm)
        txt = clean(p.text())
        with open(os.path.join(OUT, slug + ".json"), "w", encoding="utf-8") as f:
            json.dump({"n": nome, "t": txt, "url": url}, f, ensure_ascii=False)
        idx[slug] = {"n": nome, "chars": len(txt), "url": url}
        print("ok", slug, len(txt), "chars")
    # índice (mescla com o existente)
    ip = os.path.join(OUT, "index.json")
    old = {}
    if os.path.exists(ip):
        with open(ip, encoding="utf-8") as f:
            old = json.load(f)
    old.update(idx)
    with open(ip, "w", encoding="utf-8") as f:
        json.dump(old, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    args = sys.argv[1:] or list(LEIS.keys())
    main(args)

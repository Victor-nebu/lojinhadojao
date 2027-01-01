# Troca os links meli.la dos vídeos pelos da etiqueta "site" (mapa velho -> novo em links-site.json).
import json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = json.load(open(os.path.join(R, "ferramentas", "links-site.json"), encoding="utf-8"))
for a in ("produtos.js", "prioridade.js", "podio.js"):
    p = os.path.join(R, a)
    s = open(p, encoding="utf-8", newline="").read()
    n = re.sub(r'(?<=["/])(\w{7})(?=")', lambda m: M.get(m[1], m[1]), s)
    open(p, "w", encoding="utf-8", newline="").write(n)
    print(a, sum(s.count(k) for k in M), "trocados, sobraram", sum(n.count(k) for k in M))

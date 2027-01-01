# Atualiza prioridade.js: quais vídeos do Jão têm mais views e os produtos de cada um.
# O site usa isso para escolher as "Promoções de hoje".
# Uso: python ferramentas/gerar_prioridade.py   (depois subir o ?v= do prioridade.js nos dois index.html)
import json, os, re, sys, urllib.request
import xml.etree.ElementTree as ET

sys.stdout.reconfigure(encoding="utf-8")
CANAL = "UCJ08m7s8G-La4yQQ84D-KTQ"
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARQ = os.path.join(RAIZ, "prioridade.js")
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015", "m": "http://search.yahoo.com/mrss/"}
# link da descrição -> link do MESMO modelo que já está no site
IGUAIS = {"1czJwGM": "2PkrqKx", "1TziX1U": "1TkZpsV", "2o52kN7": "2sSo8t4", "2gqFyL3": "1sJ61gm", "1FxTeo3": "1BoS49K",
         "11p5S5a": "2TUfPGa", "1YRS9Hp": "1YRS9Hp", "2FztCtD": "2ySU9Nf", "27ZtEsU": "2m96NMF", "1PsnMRZ": "1Sssvvo",
         "1GBStYW": "158vic6", "2imyEfo": "2MisnsM", "2At1ZJd": "2UUxKVA", "1te8TkE": "2UUxKVA",
         "2NEyu3E": "2NEyu3E", "1oNy1ye": "1hmk78i", "2n1yHeP": "2e1DgRP", "1ZFThET": "1eEPmk6", "1vhC2c1": "1Weu1hp"}
# link do vídeo -> link do site com a etiqueta "site"
SITE = json.load(open(os.path.join(RAIZ, "ferramentas", "links-site.json"), encoding="utf-8"))
# palavra no título do vídeo -> começo do nome dos produtos (vale a que aparece primeiro no título)
TIPOS = {"ar-condicionado portátil": "ar-condicionado portátil", "ar-condicionado": "ar-condicionado", "geladeira": "geladeira",
         "ventilador": "ventilador", "climatizador": "climatizador", "liquidificador": "liquidificador", "robô aspirador": "robô aspirador",
         "máquina de lavar": "lavadora", "lava e seca": "lava e seca", "indução": "cooktop", "air fryer": "air fryer",
         "micro-ondas": "micro-ondas", "batedeira": "batedeira", "freezer": "freezer", "aspirador": "aspirador", "cafeteira": "cafeteira"}

site = open(os.path.join(RAIZ, "produtos.js"), encoding="utf-8").read()
videos = {}
if os.path.exists(ARQ):   # o YouTube só entrega os 15 últimos: os antigos ficam guardados aqui
    txt = open(ARQ, encoding="utf-8").read()
    videos = {v["id"]: v for v in json.loads(txt[txt.index("= [") + 2:txt.rindex("]") + 1])}

xml = urllib.request.urlopen(f"https://www.youtube.com/feeds/videos.xml?channel_id={CANAL}").read()
for e in ET.fromstring(xml).findall("a:entry", NS):
    g = e.find("m:group", NS)
    titulo, desc = e.find("a:title", NS).text, g.find("m:description", NS).text or ""
    links = list(dict.fromkeys("https://meli.la/" + SITE.get(IGUAIS.get(k, k), IGUAIS.get(k, k)) for k in re.findall(r"https://meli\.la/(\w+)", desc)))
    fora = [l for l in links if f'"{l}"' not in site]
    achados = sorted((titulo.lower().index(p), -len(p), t) for p, t in TIPOS.items() if p in titulo.lower())
    vid, views = e.find("yt:videoId", NS).text, int(g.find("m:community/m:statistics", NS).get("views"))
    videos[vid] = {"id": vid, "views": views, "titulo": titulo, "tipo": achados[0][2] if achados else "", "links": [l for l in links if l not in fora]}
    if fora:
        print(f"FALTA NO SITE ({views} views): {titulo} {fora}")

lista = sorted(videos.values(), key=lambda v: -v["views"])
with open(ARQ, "w", encoding="utf-8", newline="\n") as f:
    f.write("// Gerado por ferramentas/gerar_prioridade.py: vídeos do canal, do mais visto ao menos visto\nconst PRIORIDADE = [\n")
    f.write(",\n".join(json.dumps(v, ensure_ascii=False) for v in lista) + "\n];\n")
for v in lista:
    print(v["views"], v["tipo"], len(v["links"]), "produtos |", v["titulo"])

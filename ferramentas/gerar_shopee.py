"""Busca produtos na Shopee (API de afiliado) e escreve ../shopee.js. Rodar: python gerar_shopee.py"""
import json, re, time, shopee_api as s
# tirados do site em 24/12/2026 (genéricos, ou contra o que o vídeo recomenda): não voltam na atualização
FORA_NOMES = ("(TF7", "TURBO VENTO FORTE", "IDALI", "EPS-3091", "YOOSEE", "KIT CÂMERA DE SEGURANÇA LENTE DUPLA", "BIDOO")
# cat: [(busca, palavra obrigatória no nome, preço mínimo)]
CASA = {
 "geladeira": [("geladeira frost free", "geladeira", 1000), ("freezer horizontal", "freezer", 800)],
 "lavar": [("lava e seca", "lava e seca", 1500), ("maquina de lavar", "lavar", 800), ("lava loucas", "lava", 1000)],
 "clima": [("ar condicionado split inverter", "ar condicionado", 1200), ("ventilador", "ventilador", 90), ("climatizador", "climatizador", 150)],
 "cozinha": [("air fryer", "air fryer", 200), ("micro-ondas", "micro", 300), ("forno eletrico", "forno", 250), ("batedeira planetaria", "batedeira", 180), ("churrasqueira eletrica", "churrasqueira", 80), ("purificador de agua", "purificador", 250), ("bebedouro", "bebedouro", 200)],
 "limpeza": [("aspirador robo", "rob", 300), ("aspirador vertical", "aspirador", 150), ("lavadora alta pressao", "lavadora", 180)],
 "casa": [("camera seguranca wifi", "mera", 80), ("chuveiro eletrico", "chuveiro", 60), ("estacao de energia portatil", "energia", 800)],
}
MOTO = {
 "capacete": [("capacete moto", "capacete", 120)],
 "jaqueta": [("jaqueta motociclista", "jaqueta", 80), ("capa de chuva moto", "chuva", 50)],
 "luva": [("luva motociclista", "luva", 30), ("bota motociclista", "bota", 100)],
 "acessorios": [("intercomunicador moto", "intercomunicador", 80), ("bau moto", "ba", 80), ("suporte celular moto", "suporte", 25)],
 "manutencao": [("oleo moto 4t", "leo", 20), ("kit relacao moto", "rela", 60), ("lubrificante corrente moto", "corrente", 15)],
}
FORA = re.compile(r"cabo el[eé]trico|capa protetora|capinha|adesivo|pe[çc]a de reposi|forma de silicone|papel|filtro|resist[eê]ncia|borracha|pe[zs]inho|kit forma|tapete|organizador|refil|controle remoto|viseira|chaveiro|infantil|brinquedo|miniatura", re.I)

def pega(mapa, por_busca=2):
    out = []
    for cat, buscas in mapa.items():
        for termo, obrig, minimo in buscas:
            try: nodes = s.busca(termo, 40)
            except Exception as e: print("erro", termo, e); continue
            ok = []
            for n in nodes:
                nome = n["productName"].strip(); preco = float(n["priceMin"] or 0)
                if obrig.lower() not in nome.lower() or preco < minimo or FORA.search(nome): continue
                if float(n["ratingStar"] or 0) < 4.5 or (n["sales"] or 0) < 30: continue
                ok.append(n)
            for n in ok[:por_busca]:
                preco = round(float(n["priceMin"]), 2); r = n["priceDiscountRate"] or 0
                de = round(preco / (1 - r / 100), 2) if 0 < r < 90 else 0
                vend = n["sales"]
                out.append({"loja": "shopee", "nome": re.sub(r"\s+", " ", n["productName"])[:90], "cat": cat,
                    "preco": preco, "de": de, "img": n["imageUrl"], "link": n["offerLink"], "tag": "oferta",
                    "obs": f"+{vend:,} vendidos · nota {float(n['ratingStar']):.1f}".replace(",", ".").replace(".0 ", " ").replace("nota 4.", "nota 4,").replace("nota 5.", "nota 5,")})
            print(cat, termo, len(nodes), "->", len(ok[:por_busca]))
            time.sleep(1)
    return out

casa, moto = pega(CASA), pega(MOTO)
js = ("// Gerado por ferramentas/gerar_shopee.py em " + time.strftime("%d/%m/%Y") + " (links de afiliado Shopee)\n"
      "const SHOPEE_EM = \"" + time.strftime("%d/%m") + "\";\n"
      "const SHOPEE_CASA = " + json.dumps([p for p in casa if not any(x in p["nome"].upper() for x in FORA_NOMES)], ensure_ascii=False, indent=0) + ";\n"
      "const SHOPEE_MOTO = " + json.dumps(moto, ensure_ascii=False, indent=0) + ";\n")
open(__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "shopee.js"), "w", encoding="utf-8").write(js)
print("casa", len(casa), "moto", len(moto))

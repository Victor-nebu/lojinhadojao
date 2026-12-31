import json, time, hashlib, urllib.request
CFG = json.load(open(r"C:\Claude\pc-na-mao\ofertas\config.json", encoding="utf-8"))
def gql(q):
    corpo = json.dumps({"query": q})
    ts = str(int(time.time()))
    s = hashlib.sha256((CFG["shopee_appid"] + ts + corpo + CFG["shopee_secret"]).encode()).hexdigest()
    h = {"Content-Type": "application/json", "User-Agent": "Mozilla/5.0",
         "Authorization": f"SHA256 Credential={CFG['shopee_appid']}, Timestamp={ts}, Signature={s}"}
    return json.loads(urllib.request.urlopen(urllib.request.Request(
        "https://open-api.affiliate.shopee.com.br/graphql", data=corpo.encode(), headers=h), timeout=30).read())
def busca(palavra, n=40):
    """A API às vezes devolve 'System Error' à toa: pede de 10 em 10 e tenta de novo."""
    out = []
    for pag in range(1, n // 10 + 1):
        for tent in range(6):
            r = gql('query{productOfferV2(keyword:"%s",sortType:2,page:%d,limit:10){nodes{itemId productLink productName priceMin priceDiscountRate sales ratingStar imageUrl offerLink shopName}}}' % (palavra, pag))
            if not r.get("errors"):
                out += r["data"]["productOfferV2"]["nodes"]; break
            time.sleep(1.5 + tent)
    return out
def rastreado(n):
    """Link de afiliado com o sub-ID "site": no painel da Shopee dá para ver o que veio do site."""
    for tent in range(5):
        r = gql('mutation{generateShortLink(input:{originUrl:"%s",subIds:["site"]}){shortLink}}' % n["productLink"])
        if not r.get("errors"): return r["data"]["generateShortLink"]["shortLink"]
        time.sleep(1.5 + tent)
    print("SEM RASTREIO", n["productName"][:50]); return n["offerLink"]
if __name__ == "__main__":
    for x in busca("air fryer", 5): print(x)

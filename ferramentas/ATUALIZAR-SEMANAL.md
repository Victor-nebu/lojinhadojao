# Atualização semanal do site (toda quarta) — só depois do "sim" do dono

1. PERGUNTAR ao dono: "Posso atualizar o site?" e parar. Sem "sim", não mexer em nada.
2. **Preços do Mercado Livre** (Claude in Chrome, conta do dono):
   - Abrir uma aba em `lista.mercadolivre.com.br/<termo>`; carregar as outras buscas em iframes da mesma origem e ler `div.poly-card`.
   - Casar cada produto do site pela foto (número antes de `-ML` no campo img). Preço = `.poly-price__current`, antigo = `s`.
   - Não achou pela foto: abrir `www.mercadolivre.com.br/p/<MLB>` e ler `.ui-pdp-price__second-line`. Anúncio morto: trocar por outro do mesmo modelo.
   - Link novo: na página do produto, botão `button.generate_link_button` e ler o campo com `meli.la`.
   - O preço da busca às vezes é menor que o da página: na dúvida vale o da página.
3. **Shopee:** `python -u ferramentas/gerar_shopee.py` em segundo plano (demora mais de 5 min).
4. **Amazon:** o navegador do Claude não abre o site; conferir só se o dono mandar os preços ou liberar.
5. **Produtos novos:** todo produto citado nos vídeos editados na semana tem que estar em `produtos.js` (casa) ou `moto.js`.
6. Sem desconto (`de: 0`) não usar tag "oferta"; não escrever "% OFF" no obs (fica velho).
7. Atualizar a data no topo de `produtos.js`/`moto.js`, subir o `?v=` em `index.html` e `moto/index.html`.
8. Testar em localhost:8160 (launch.json "site-jao"), conferir se todas as fotos respondem 200.
9. `git commit` + `git push` (main) e conferir lojinhadojao.com.br no ar.

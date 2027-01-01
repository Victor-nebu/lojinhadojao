# Atualização semanal do site (toda quarta) — só depois do "sim" do dono

1. PERGUNTAR ao dono: "Posso atualizar o site?" e parar. Sem "sim", não mexer em nada.
2. **Preços do Mercado Livre** (Claude in Chrome, conta do dono):
   - Abrir uma aba em `lista.mercadolivre.com.br/<termo>`; carregar as outras buscas em iframes da mesma origem e ler `div.poly-card`.
   - Casar cada produto do site pela foto (número antes de `-ML` no campo img). Preço = `.poly-price__current`, antigo = `s`.
   - Não achou pela foto: abrir `www.mercadolivre.com.br/p/<MLB>` e ler `.ui-pdp-price__second-line`. Anúncio morto: trocar por outro do mesmo modelo.
   - Link novo: na página do produto, botão `button.generate_link_button` e ler o campo com `meli.la`.
   - MAIS RÁPIDO (23/12/2026): em www.mercadolivre.com.br/ajuda, abrir o próprio link meli.la de cada produto num iframe, 2 por vez, e ler o 1º `.poly-card` (preço, antigo e foto). ~30 produtos em 30 s, sem busca. Página vazia = link morto. `new Function`/eval não roda ali: ler produtos.js com regex.
   - O preço da busca às vezes é menor que o da página: na dúvida vale o da página.
3. **Shopee:** `python -u ferramentas/gerar_shopee.py` em segundo plano (demora mais de 5 min).
4. **Amazon:** fora da parte de casa desde 31/12/2026 (o Claude não abre a Amazon, decisão do dono). Não recolocar.
   - **Mercado Livre bloqueia** quem abre página demais: em 31/12/2026 cerca de 330 aberturas em 25 min derrubaram o acesso. No máximo umas 40 por vez, uma de cada vez, com pausa; se vier "Hubo un error", parar.
   - **Rastreio:** links do site usam a etiqueta "site" (ML) e o sub-ID "site" (Shopee, já automático no gerar_shopee.py). O que falta está em `ferramentas/pendente-ml.json`. Produto novo: gerar o link em /afiliados/linkbuilder com a etiqueta `site` e acrescentar o par (link do vídeo -> link do site) em `links-site.json`.
   - **8 em foco:** `MAIS_VENDIDOS` em produtos.js, conforme as vendas do painel de afiliados.
   - **Ordem de Ar e clima:** reler `/mais-vendidos/MLB1646` (ar) e `/mais-vendidos/MLB5726` (ventilador) e atualizar `RANKING`/`VENDIDOS` em produtos.js. Pedido do dono: mais vendidos em cima (canal primeiro, depois Mercado Livre), um de cada tamanho; preço e desconto só no filtro.
5. **Produtos novos:** todo produto citado nos vídeos editados na semana tem que estar em `produtos.js` (casa) ou `moto.js`.
6. Sem desconto (`de: 0`) não usar tag "oferta"; não escrever "% OFF" no obs (fica velho).
7. Atualizar a data no topo de `produtos.js`/`moto.js`, subir o `?v=` em `index.html` e `moto/index.html`.
   Depois rodar `node ferramentas/gerar_paginas.js`. `PRECO_EM` em produtos.js é a data que aparece nos produtos.
8. Testar em localhost:8160 (launch.json "site-jao"), conferir se todas as fotos respondem 200.
9. `git commit` + `git push` (main) e conferir lojinhadojao.com.br no ar.

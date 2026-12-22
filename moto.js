// ============================================================
//  GUIDÃO DO JÃO — lista de produtos de moto
//  Mesmo formato do produtos.js (casa). Preços de 21/12/2026.
// ============================================================

const MOTO_CANAL = "https://www.youtube.com/@Guid%C3%A3odoJ%C3%A3o";

const MOTO_CATEGORIAS = [
  { id: "ofertas",    nome: "🔥 Ofertas" },
  { id: "capacete",   nome: "🪖 Capacetes",          frase: "Capacete bom não é caro: é o que salva" },
  { id: "jaqueta",    nome: "🧥 Jaquetas e calças",  frase: "Chuva, frio e asfalto: roupa que aguenta" },
  { id: "luva",       nome: "🧤 Luvas e botas",       frase: "Mão e pé protegidos no dia a dia" },
  { id: "acessorios", nome: "📱 Acessórios",          frase: "Intercomunicador, baú e suporte que valem a pena" },
  { id: "manutencao", nome: "🔧 Manutenção",          frase: "Óleo, corrente e pneu sempre em dia" },
];

const MOTO_VIDEOS = [];

const MOTO_PRODUTOS = [
  // Capacetes
  { nome: "Capacete Escamoteável Peels Urban com Óculos Interno", cat: "capacete", preco: 474.9, de: 630, img: F + "877535-MLA99355942050_112025-O.webp", link: "https://meli.la/1K2x8j5", tag: "oferta", obs: "Abre a frente" },
  { nome: "Capacete Race Tech Signal Escamoteável Preto Fosco", cat: "capacete", preco: 397.84, de: 455.2, img: F + "842076-MLA99761055451_112025-O.webp", link: "https://meli.la/21M3jhb", tag: "rec", obs: "+1000 vendidos" },
  { nome: "Capacete Integral ASX City Preto Fosco", cat: "capacete", preco: 422.1, de: 499, img: F + "779897-MLA112448745028_062026-O.webp", link: "https://meli.la/1Mn3YNA", tag: "rec", obs: "Integral de entrada que não decepciona" },
  { nome: "Capacete FW3 GTX Star com Óculos Interno", cat: "capacete", preco: 458.16, de: 498, img: F + "644887-MLA116493612879_082026-O.webp", link: "https://meli.la/2RcHcjG", tag: "oferta", obs: "Óculos solar embutido" },
  { loja: "amazon", nome: "Capacete Pro Tork New Liberty Three", cat: "capacete", preco: 69, de: 110.97, img: AZ("51qpqUGIhpL"), link: AZL("B07X3Y9C2N"), tag: "oferta", obs: "Aberto · Inmetro · o mais barato" },
  { loja: "amazon", nome: "Capacete Pro Tork R8 Fosco", cat: "capacete", preco: 153.17, de: 208.43, img: AZ("61WBHMX5UTL"), link: AZL("B07V46MSFT"), tag: "rec", obs: "Integral barato · Inmetro" },

  // Jaquetas e calças
  { nome: "Jaqueta Motoqueiro Impermeável Style Box", cat: "jaqueta", preco: 119.98, de: 322.51, img: F + "622563-MLB114203940523_072026-O.webp", link: "https://meli.la/17kCGGf", tag: "oferta", obs: "" },
  { nome: "Jaqueta Impermeável Texx New Strike V3", cat: "jaqueta", preco: 499.99, de: 649, img: F + "624003-MLB108948764195_032026-O.webp", link: "https://meli.la/11CgQ4A", tag: "rec", obs: "Com proteções · impermeável de verdade" },
  { nome: "Calça Texx Strike V3 com Proteção Impermeável", cat: "jaqueta", preco: 459.51, de: 569.05, img: F + "624725-MLB116977084161_082026-O.webp", link: "https://meli.la/22ERowA", tag: "rec", obs: "Combina com a jaqueta Strike" },
  { loja: "amazon", nome: "Jaqueta de Couro Ecológico Motociclista Forrada", cat: "jaqueta", preco: 246.9, de: 399.9, img: AZ("61sGvFx8j8L"), link: AZL("B0GSCG2VXR"), tag: "oferta", obs: "Para o inverno · nota 4,7" },

  // Luvas e botas
  { nome: "Luva Tática Balisc com Proteção Rígida e Touch", cat: "luva", preco: 24.3, de: 36.9, img: F + "910121-MLA114720042041_072026-O.webp", link: "https://meli.la/1Diajob", tag: "oferta", obs: "usa o celular sem tirar" },
  { nome: "Luva Motoqueiro Impermeável com Proteção", cat: "luva", preco: 30.87, de: 59.87, img: F + "728896-MLA111794317638_062026-O.webp", link: "https://meli.la/1NN1SZ1", tag: "oferta", obs: "Para dias de chuva" },
  { nome: "Luva Motoqueiro Meio Dedo Reforçada com Touch", cat: "luva", preco: 19.9, de: 36.9, img: F + "730496-MLB117380345160_102026-O.webp", link: "https://meli.la/2rSzAnQ", tag: "oferta", obs: "Para o calor" },
  { loja: "amazon", nome: "Luva X11 Blackout Preta", cat: "luva", preco: 84.55, de: 129.9, img: AZ("61xlZIvyydL"), link: AZL("B09XJF2JYX"), tag: "rec", obs: "Marca de confiança · nota 4,6" },
  { nome: "Tênis Bota Motociclista em Couro", cat: "luva", preco: 273, de: 319.9, img: F + "822439-MLB121305182593_112026-O.webp", link: "https://meli.la/1LrVWov", tag: "rec", obs: "Cara de tênis, proteção de bota" },

  // Acessórios
  { nome: "Fone Bluetooth para Capacete", cat: "acessorios", preco: 38.99, de: 79.3, img: F + "622276-MLA121203733431_112026-O.webp", link: "https://meli.la/2KGPrCB", tag: "oferta", obs: "música e GPS" },
  { nome: "Intercomunicador Ejeas V6 Pro+", cat: "acessorios", preco: 297, de: 679.7, img: F + "904071-MLA81205213946_122024-O.webp", link: "https://meli.la/2roshy7", tag: "rec", obs: "Conversa com a garupa" },
  { loja: "amazon", nome: "Intercomunicador V6 Plus X6 Kit Duplo 1200 m", cat: "acessorios", preco: 242.25, de: 299, img: AZ("51GClAd8yyL"), link: AZL("B0F1FPFSNX"), tag: "oferta", obs: "Vem 2 · nota 4,7" },
  { nome: "Suporte de Celular Magnético para Moto", cat: "acessorios", preco: 26.55, de: 59, img: F + "607173-MLA120942978848_112026-O.webp", link: "https://meli.la/1uturp9", tag: "oferta", obs: "Ímã de neodímio extra forte" },
  { nome: "Bauleto Baú 65 L Universal com Encosto", cat: "acessorios", preco: 605, de: 0, img: F + "775570-MLA120806574846_112026-O.webp", link: "https://meli.la/1BX3gM4", tag: "rec", obs: "cabem 2 capacetes" },
  { nome: "Bauleto Baú 45 L Universal Preto", cat: "acessorios", preco: 359.4, de: 599, img: F + "636429-MLA120435491739_102026-O.webp", link: "https://meli.la/2Zi5orL", tag: "oferta", obs: "Cabe 1 capacete" },
  { nome: "Cadeado com Alarme e Sensor de Movimento", cat: "acessorios", preco: 58.99, de: 139, img: F + "943240-MLB117775571024_102026-O.webp", link: "https://meli.la/2j94euf", tag: "rec", obs: "Apita se mexerem na moto" },

  // Manutenção
  { nome: "Óleo Motul 5100 4T 10W40 Semissintético 4 L", cat: "manutencao", preco: 326.99, de: 459, img: F + "982346-MLA99439267820_112025-O.webp", link: "https://meli.la/14p483u", tag: "rec", obs: "Kit de 4 litros" },
  { nome: "Lubrificante de Corrente para Moto (par)", cat: "manutencao", preco: 21.99, de: 49, img: F + "798850-MLB116319520783_082026-O.webp", link: "https://meli.la/31pHgtK", tag: "oferta", obs: "Corrente dura muito mais" },
  { nome: "Compressor de Ar Portátil 150 PSI Digital Recarregável", cat: "manutencao", preco: 93.91, de: 299, img: F + "734766-MLA121995990351_112026-O.webp", link: "https://meli.la/2dmuTtW", tag: "oferta", obs: "calibra em qualquer lugar" },
  { nome: "Mini Compressor Calibrador Portátil Recarregável", cat: "manutencao", preco: 69.99, de: 199.98, img: F + "673819-MLA112851730885_062026-O.webp", link: "https://meli.la/2dYWHDP", tag: "oferta", obs: "Cabe no baú" },
  { loja: "amazon", nome: "Kit para Lavar Moto: Cera, Shampoo e Desengraxante", cat: "manutencao", preco: 116.92, de: 169.92, img: AZ("71tyjeF59SL"), link: AZL("B0GXLJSJNP"), tag: "rec", obs: "Nota 4,8" },
];

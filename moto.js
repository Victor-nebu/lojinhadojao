// ============================================================
//  GUIDÃO DO JÃO — lista de produtos de moto
//  Mesmo formato do produtos.js (casa). Preços de 04/12/2026.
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
  { nome: "Capacete Peels URB2 Dynamic Escamoteável (Robocop)", cat: "capacete", preco: 488.3, de: 1083, img: F + "854422-MLB109857317746_042026-O.webp", link: "https://meli.la/1TVxZm3", tag: "oferta", obs: "Abre a frente · 55% OFF" },
  { nome: "Capacete Race Tech Signal Escamoteável Preto Fosco", cat: "capacete", preco: 416.48, de: 649, img: F + "653103-MLA117803688237_092026-O.webp", link: "https://meli.la/2GEBeny", tag: "rec", obs: "+1000 vendidos" },
  { nome: "Capacete Integral ASX City Preto Fosco", cat: "capacete", preco: 345, de: 499, img: F + "833593-MLA113612640465_062026-O.webp", link: "https://meli.la/2jYeUZG", tag: "rec", obs: "Integral de entrada que não decepciona" },
  { nome: "Capacete FW3 GTX Star com Óculos Interno", cat: "capacete", preco: 467.1, de: 680, img: F + "644887-MLA116493612879_082026-O.webp", link: "https://meli.la/2RcHcjG", tag: "oferta", obs: "Óculos solar embutido" },
  { loja: "amazon", nome: "Capacete Pro Tork New Liberty Three", cat: "capacete", preco: 69, de: 110.97, img: AZ("51qpqUGIhpL"), link: AZL("B07X3Y9C2N"), tag: "oferta", obs: "Aberto · Inmetro · o mais barato" },
  { loja: "amazon", nome: "Capacete Pro Tork R8 Fosco", cat: "capacete", preco: 153.17, de: 208.43, img: AZ("61WBHMX5UTL"), link: AZL("B07V46MSFT"), tag: "rec", obs: "Integral barato · Inmetro" },

  // Jaquetas e calças
  { nome: "Jaqueta Motoqueiro Impermeável Style Box", cat: "jaqueta", preco: 119.99, de: 322, img: F + "622563-MLB114203940523_072026-O.webp", link: "https://meli.la/17kCGGf", tag: "oferta", obs: "63% OFF" },
  { nome: "Jaqueta Impermeável Texx New Strike V3", cat: "jaqueta", preco: 488.89, de: 637, img: F + "624003-MLB108948764195_032026-O.webp", link: "https://meli.la/1CAPy7U", tag: "rec", obs: "Com proteções · impermeável de verdade" },
  { nome: "Calça Texx Strike V3 com Proteção Impermeável", cat: "jaqueta", preco: 459.51, de: 569, img: F + "624725-MLB116977084161_082026-O.webp", link: "https://meli.la/22ERowA", tag: "rec", obs: "Combina com a jaqueta Strike" },
  { loja: "amazon", nome: "Jaqueta de Couro Ecológico Motociclista Forrada", cat: "jaqueta", preco: 246.9, de: 399.9, img: AZ("61sGvFx8j8L"), link: AZL("B0GSCG2VXR"), tag: "oferta", obs: "Para o inverno · nota 4,7" },
  { nome: "Capa de Chuva Motoqueiro Conjunto Crowley", cat: "jaqueta", preco: 49.9, de: 99, img: F + "947048-MLB118210075864_102026-O.webp", link: "https://meli.la/2o4s8B1", tag: "oferta", obs: "Jaqueta + calça" },

  // Luvas e botas
  { nome: "Luva Tática Balisc com Proteção Rígida e Touch", cat: "luva", preco: 20.86, de: 49, img: F + "910121-MLA114720042041_072026-O.webp", link: "https://meli.la/1Diajob", tag: "oferta", obs: "57% OFF · usa o celular sem tirar" },
  { nome: "Luva Motoqueiro Impermeável com Proteção", cat: "luva", preco: 30.87, de: 59, img: F + "728896-MLA111794317638_062026-O.webp", link: "https://meli.la/1NN1SZ1", tag: "oferta", obs: "Para dias de chuva" },
  { nome: "Luva Motoqueiro Meio Dedo Reforçada com Touch", cat: "luva", preco: 19.99, de: 36, img: F + "730496-MLB117380345160_102026-O.webp", link: "https://meli.la/2rSzAnQ", tag: "oferta", obs: "Para o calor" },
  { loja: "amazon", nome: "Luva X11 Blackout Preta", cat: "luva", preco: 84.55, de: 129.9, img: AZ("61xlZIvyydL"), link: AZL("B09XJF2JYX"), tag: "rec", obs: "Marca de confiança · nota 4,6" },
  { nome: "Tênis Bota Motociclista Armata Street", cat: "luva", preco: 257.62, de: 299, img: F + "822439-MLB121305182593_112026-O.webp", link: "https://meli.la/1KKrqFC", tag: "rec", obs: "Cara de tênis, proteção de bota" },

  // Acessórios
  { nome: "Fone Intercomunicador Bluetooth para Capacete", cat: "acessorios", preco: 38.56, de: 141, img: F + "601000-MLB122869462065_122026-O.webp", link: "https://meli.la/1dFJ2MT", tag: "oferta", obs: "73% OFF · música e GPS" },
  { nome: "Intercomunicador Ejeas V6 Pro+", cat: "acessorios", preco: 299, de: 679, img: F + "904071-MLA81205213946_122024-O.webp", link: "https://meli.la/2roshy7", tag: "rec", obs: "Conversa com a garupa" },
  { loja: "amazon", nome: "Intercomunicador V6 Plus X6 Kit Duplo 1200 m", cat: "acessorios", preco: 242.25, de: 299, img: AZ("51GClAd8yyL"), link: AZL("B0F1FPFSNX"), tag: "oferta", obs: "Vem 2 · nota 4,7" },
  { nome: "Suporte de Celular Magnético para Moto", cat: "acessorios", preco: 26.55, de: 59, img: F + "607173-MLA120942978848_112026-O.webp", link: "https://meli.la/1uturp9", tag: "oferta", obs: "Ímã de neodímio extra forte" },
  { nome: "Bauleto Baú 65 L Universal com Forro", cat: "acessorios", preco: 454.13, de: 1299, img: F + "941525-MLB119185969552_112026-O.webp", link: "https://meli.la/136by69", tag: "oferta", obs: "65% OFF · cabem 2 capacetes" },
  { nome: "Bauleto Baú 45 L Universal Preto", cat: "acessorios", preco: 312.68, de: 599, img: F + "636429-MLA120435491739_102026-O.webp", link: "https://meli.la/2Zi5orL", tag: "oferta", obs: "Cabe 1 capacete" },
  { nome: "Cadeado com Alarme e Sensor de Movimento", cat: "acessorios", preco: 58.99, de: 139, img: F + "943240-MLB117775571024_102026-O.webp", link: "https://meli.la/2j94euf", tag: "rec", obs: "Apita se mexerem na moto" },

  // Manutenção
  { nome: "Óleo Motul 5100 4T 10W40 Semissintético 4 L", cat: "manutencao", preco: 280.38, de: 459, img: F + "982346-MLA99439267820_112025-O.webp", link: "https://meli.la/14p483u", tag: "rec", obs: "Kit de 4 litros" },
  { nome: "Lubrificante de Corrente para Moto (par)", cat: "manutencao", preco: 21.99, de: 49, img: F + "798850-MLB116319520783_082026-O.webp", link: "https://meli.la/31pHgtK", tag: "oferta", obs: "Corrente dura muito mais" },
  { nome: "Compressor de Ar Portátil 150 PSI Digital Recarregável", cat: "manutencao", preco: 99.8, de: 499, img: F + "734766-MLA121995990351_112026-O.webp", link: "https://meli.la/2dmuTtW", tag: "oferta", obs: "80% OFF · calibra em qualquer lugar" },
  { nome: "Mini Compressor Calibrador Portátil Recarregável", cat: "manutencao", preco: 75.99, de: 199, img: F + "673819-MLA112851730885_062026-O.webp", link: "https://meli.la/2dYWHDP", tag: "oferta", obs: "Cabe no baú" },
  { loja: "amazon", nome: "Kit para Lavar Moto: Cera, Shampoo e Desengraxante", cat: "manutencao", preco: 116.92, de: 169.92, img: AZ("71tyjeF59SL"), link: AZL("B0GXLJSJNP"), tag: "rec", obs: "Nota 4,8" },
];

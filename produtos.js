// ============================================================
//  JÃO NA SUA CASA — lista de produtos
//  Para postar um produto novo, copie uma linha { ... } e troque:
//    nome, cat, preco, de (preço antigo, 0 se não tiver), img (foto),
//    link (seu link de afiliado meli.la), tag, obs, video (opcional)
//  tag: "rec" = Recomendação do canal | "oferta" = Oferta | "nao" = NÃO compre
//  Preços coletados no Mercado Livre em 27/12/2026.
// ============================================================

const CANAL = "https://www.youtube.com/@jaonasuacasa";
const GRUPO = "";                           // link do grupo de ofertas (WhatsApp/Telegram)

const CATEGORIAS = [
  { id: "ofertas",   nome: "🔥 Ofertas" },
  { id: "geladeira", nome: "🧊 Geladeira e freezer", frase: "Geladeira que gela e não dá dor de cabeça" },
  { id: "lavar",     nome: "🧺 Lavar e secar",       frase: "Lava e seca, lavadora e lava-louças que duram" },
  { id: "clima",     nome: "❄️ Ar e clima",          frase: "Verão sem susto na conta de luz" },
  { id: "cozinha",   nome: "🍳 Cozinha",             frase: "Air fryer, micro-ondas e forno que valem a pena" },
  { id: "limpeza",   nome: "🧹 Limpeza",             frase: "Casa limpa sem pegar na vassoura" },
  { id: "casa",      nome: "🏠 Casa e segurança",    frase: "Câmera, chuveiro e energia de reserva que valem a pena" },
];


const PRECO_EM = "27/12";                   // dia em que os preços do Mercado Livre foram conferidos; aparece nos produtos (em: "dd/mm" muda um só)
const F = "https://http2.mlstatic.com/D_NQ_NP_";
const AZ = id => "https://m.media-amazon.com/images/I/" + id + "._AC_SL500_.jpg";
const AZL = asin => "https://www.amazon.com.br/dp/" + asin + "?tag=pcnamao-20";
const PRODUTOS = [
  // Casa e segurança
  { nome: "Câmera Wi-Fi Intelbras Mibo iMX", cat: "casa", preco: 182, de: 0, img: F + "712515-MLA116951756064_092026-O.webp", link: "https://meli.la/1Bhatfr", tag: "rec", obs: "" },
  { nome: "Câmera Wi-Fi TP-Link Tapo C200", cat: "casa", preco: 193.85, de: 199, img: F + "984810-MLA95712397240_102025-O.webp", link: "https://meli.la/1EUF8yJ", tag: "rec", obs: "" },
  { nome: "Câmera Externa Intelbras iM5 SC", cat: "casa", preco: 259.11, de: 287.9, img: F + "956317-MLA99482016644_112025-O.webp", link: "https://meli.la/2gQyX5S", tag: "rec", obs: "" },
  { nome: "Câmera Externa TP-Link Tapo C500", cat: "casa", preco: 228.24, de: 299.9, img: F + "794417-MLA99985509435_112025-O.webp", link: "https://meli.la/32PR74n", tag: "oferta", obs: "" },
  { nome: "Câmera Externa Intelbras iM7 S", cat: "casa", preco: 356.9, de: 0, img: F + "741082-MLA99876823617_112025-O.webp", link: "https://meli.la/2mc3toh", tag: "rec", obs: "" },
  { nome: "Chuveiro Lorenzetti Maxi Ducha Ultra 5500 W", cat: "casa", preco: 63.58, de: 66.93, img: F + "741028-MLA120148149832_112026-O.webp", link: "https://meli.la/2umGhk5", tag: "rec", obs: "" },
  { nome: "Chuveiro Zagonel Optima", cat: "casa", preco: 189, de: 252, img: F + "886835-MLA115249105928_082026-O.webp", link: "https://meli.la/1j2XiWa", tag: "rec", obs: "" },
  { nome: "Chuveiro Lorenzetti Acqua Storm Ultra", cat: "casa", preco: 415.9, de: 0, img: F + "808703-MLA99523580704_122025-O.webp", link: "https://meli.la/1Uoj8fc", tag: "rec", obs: "" },
  { nome: "Chuveiro Lorenzetti Acqua Duo Ultra", cat: "casa", preco: 657, de: 0, img: F + "706063-MLA119126062688_112026-O.webp", link: "https://meli.la/1GMpEeQ", tag: "rec", obs: "" },
  { nome: "Nobreak JBR Guard 1200 VA", cat: "casa", preco: 503.01, de: 759.9, img: F + "866427-MLA111082978626_052026-O.webp", link: "https://meli.la/1rSZQka", tag: "oferta", obs: "" },
  { nome: "Estação de Energia EcoFlow River 2", cat: "casa", preco: 2211, de: 0, img: F + "941169-MLA93304329223_092025-O.webp", link: "https://meli.la/2D9bnbr", tag: "rec", obs: "" },
  { nome: "Estação de Energia EcoFlow River 3", cat: "casa", preco: 2023, de: 2199, img: F + "613617-MLA99987928343_112025-O.webp", link: "https://meli.la/1detfqk", tag: "rec", obs: "" },
  { nome: "Estação de Energia Bluetti Elite 100 V2", cat: "casa", preco: 5780, de: 0, img: F + "661920-MLA98945463817_112025-O.webp", link: "https://meli.la/2KYs4cz", tag: "rec", obs: "" },
  { nome: "Gerador a Gasolina Toyama TG3100CXR", cat: "casa", preco: 1649, de: 1901.81, img: F + "858665-MLA113771763025_062026-O.webp", link: "https://meli.la/1AUtZbV", tag: "oferta", obs: "" },
  { nome: "Gerador Inverter Toyama TG2200", cat: "casa", preco: 3200, de: 0, img: F + "832536-MLA99991061845_112025-O.webp", link: "https://meli.la/2Yk3fcT", tag: "rec", obs: "Mais silencioso" },
  // Lavadoras de alta pressão e aspirador
  { nome: "Lavadora de Alta Pressão Mondial LAP-04", cat: "limpeza", preco: 284.05, de: 479.9, img: F + "868061-MLA118695196900_102026-O.webp", link: "https://meli.la/2JEQGpx", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão Kärcher Prática Black", cat: "limpeza", preco: 332.17, de: 449.9, img: F + "894333-MLA115546000124_082026-O.webp", link: "https://meli.la/2sArHF2", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão Kärcher Compacta", cat: "limpeza", preco: 312.55, de: 480.71, img: F + "746691-MLA118789821329_102026-O.webp", link: "https://meli.la/32hLgZ6", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão WAP WL 1800", cat: "limpeza", preco: 309, de: 575, img: F + "969245-MLA99639655414_122025-O.webp", link: "https://meli.la/1KR9PYm", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão WAP WL 1820", cat: "limpeza", preco: 407.61, de: 452.9, img: F + "812803-MLA87439178751_072025-O.webp", link: "https://meli.la/1UQ8DCF", tag: "oferta", obs: "" },
  { nome: "Aspirador Vertical Sem Fio Electrolux Efficient ERG019 2 em 1", cat: "limpeza", preco: 612, de: 0, img: F + "841685-MLA99901202409_112025-O.webp", link: "https://meli.la/17wNFjv", tag: "rec", obs: "" },
  // Geladeira
  { nome: "Geladeira Brastemp Frost Free Duplex 385 L Branca BRM46MB", cat: "geladeira", preco: 2547, de: 3049, img: F + "830395-MLA104870269405_012026-O.webp", link: "https://meli.la/1E9XsLu", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Geladeira Consul Frost Free Inverter Duplex 455 L Branca CRM56", cat: "geladeira", preco: 2886, de: 3332, img: F + "755118-MLA94379321280_102025-O.webp", link: "https://meli.la/2GLHJMx", tag: "rec", obs: "Classe A · 26,9 kWh/mês · nota 4,8" },
  { nome: "Geladeira Electrolux Frost Free Inverter Inverse 490 L Branca IB51", cat: "geladeira", preco: 3403, de: 3699, img: F + "852861-MLA97452020093_112025-O.webp", link: "https://meli.la/2tbMLyc", tag: "rec", obs: "Classe A · freezer embaixo · nota 4,8" },
  { nome: "Geladeira Brastemp Frost Free Inverter Duplex 512 L Branca BRM62", cat: "geladeira", preco: 3752, de: 6989, img: F + "940707-MLA118254331193_092026-O.webp", link: "https://meli.la/1h8zR8j", tag: "rec", obs: "A maior da lista · bivolt · nota 4,8" },
  { nome: "Geladeira Electrolux Frost Free Inverter 400 L Branca IF44", cat: "geladeira", preco: 2865, de: 3359, img: F + "877156-MLA107243179571_022026-O.webp", link: "https://meli.la/1Weu1hp", tag: "rec", obs: "Classe A · 25,9 kWh/mês · nota 4,8" },
  { nome: "Geladeira Brastemp Frost Free Duplex 415 L Branca BRM52MB", cat: "geladeira", preco: 2754, de: 4089, img: F + "960830-MLA106047689844_022026-O.webp", link: "https://meli.la/1gTMXRG", tag: "oferta", obs: "Inverter · mais espaço que a BRM46" },
  { nome: "Geladeira Consul Frost Free Duplex 455 L Branca CRM53MB", cat: "geladeira", preco: 3324, de: 3499, img: F + "873031-MLA99430059608_112025-O.webp", link: "https://meli.la/17zwEBZ", tag: "oferta", obs: "Mais litros por real · nota 4,8" },
  { nome: "Geladeira LG Smart Frost Free Inverter Inverse 451 L Inox Look", cat: "geladeira", preco: 4221, de: 4444, img: F + "962497-MLA99453195020_112025-O.webp", link: "https://meli.la/1BoS49K", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Geladeira Midea Frost Free Duplex Inverter 491 L Inox", cat: "geladeira", preco: 3899, de: 0, img: F + "813958-MLA99988194159_112025-O.webp", link: "https://meli.la/2fD1u3g", tag: "rec", obs: "" },
  { nome: "Geladeira Midea Side by Side Inverter 442 L Inox", cat: "geladeira", preco: 4561.85, de: 0, img: F + "658005-MLA99970597925_112025-O.webp", link: "https://meli.la/2Cn5tCL", tag: "rec", obs: "Nota 4,8" },

  // Lavar e secar
  // Vídeo 05: NÃO COMPRE máquina de lavar (preços de 07/12/2026)
  { nome: "Máquina de Lavar Electrolux LES11 Essencial Care 11 kg", cat: "lavar", preco: 1937, de: 2600, img: F + "748014-MLA94813914874_102025-O.webp", link: "https://meli.la/1WhJR3z", tag: "rec", obs: "Para casal · nota 4,8" },
  { nome: "Máquina de Lavar Electrolux LED13 13 kg Cesto Inox Jet&Clean", cat: "lavar", preco: 1655, de: 1799, img: F + "809744-MLA84561517212_052025-O.webp", link: "https://meli.la/1jvk2fn", tag: "rec", obs: "Família de 4 · cesto inox · nota 4,9" },
  { nome: "Máquina de Lavar Brastemp 13 kg com Ciclo Tira Manchas", cat: "lavar", preco: 2019, de: 0, img: F + "663569-MLA121898932661_112026-O.webp", link: "https://meli.la/1Z1mGMm", tag: "rec", obs: "Para pele sensível · nota 4,9" },
  { nome: "Máquina de Lavar Electrolux LED17 17 kg Cesto Inox Ultra Filter", cat: "lavar", preco: 2085.88, de: 2599, img: F + "822374-MLA99957351319_112025-O.webp", link: "https://meli.la/275zbox", tag: "rec", obs: "Família grande" },
  { nome: "Lava e Seca Samsung WD11M Digital Inverter 11 kg Inox Look", cat: "lavar", preco: 3437.99, de: 3619, img: F + "687549-MLA99986849451_112025-O.webp", link: "https://meli.la/2kdi6BE", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Lava e Seca Midea 11 kg Slim Conectada Branca", cat: "lavar", preco: 3529, de: 0, img: F + "998267-MLA99503507292_112025-O.webp", link: "https://meli.la/165eQcs", tag: "rec", obs: "Nota 4,9" },
  { nome: "Lava e Seca Midea 11 kg Titanium Slim Conectada Inverter 127 V", cat: "lavar", preco: 3589, de: 0, img: F + "990916-MLA95355386089_102025-O.webp", link: "https://meli.la/27gh6wG", tag: "rec", obs: "" },
  { nome: "Máquina de Lavar Electrolux 15 kg Premium Care Cesto Inox", cat: "lavar", preco: 1939.03, de: 2699, img: F + "904132-MLA99986926583_112025-O.webp", link: "https://meli.la/26f5cCy", tag: "rec", obs: "+10 mil vendidos · nota 4,9" },
  { nome: "Máquina de Lavar Electrolux 13 kg Cesto Inox LDA13", cat: "lavar", preco: 1709, de: 2789, img: F + "634227-MLA99979901073_112025-O.webp", link: "https://meli.la/1pCkhsB", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lavadora Midea Wave Agitator 13 kg Branca 127 V", cat: "lavar", preco: 1557, de: 2489, img: F + "620472-MLA99569882884_122025-O.webp", link: "https://meli.la/2Px82ca", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lava-Louças Brastemp 8 Serviços Inox BLF08BS", cat: "lavar", preco: 1664, de: 3500, img: F + "820519-MLA99529786356_122025-O.webp", link: "https://meli.la/1qGmMPY", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Lava-Louças Electrolux 8 Serviços Inox LS08E Lava & Seca", cat: "lavar", preco: 2102.68, de: 3179, img: F + "888971-MLA95503120756_102025-O.webp", link: "https://meli.la/1tibhnw", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lava-Louças Electrolux 10 Serviços Inox LS10E Lava & Seca", cat: "lavar", preco: 2899, de: 0, img: F + "723686-MLA100004922283_112025-O.webp", link: "https://meli.la/1FHdUDv", tag: "rec", obs: "Nota 4,9" },

  // Ar e clima
  { nome: "Ar-condicionado Samsung WindFree AI Inverter 12.000 BTUs Frio", cat: "clima", preco: 2917.98, de: 3950.89, img: F + "848672-MLA99995662549_112025-O.webp", link: "https://meli.la/29B4Bsh", tag: "rec", obs: "+50 mil vendidos · nota 4,9" },
  { nome: "Ar-condicionado Samsung WindFree AI Pro Inverter 12.000 BTUs", cat: "clima", preco: 2421, de: 2549, img: F + "793295-MLA119589322329_102026-O.webp", link: "https://meli.la/1DDsnix", tag: "rec", obs: "Nota 5,0" },
  { nome: "Climatizador Ventisol Clin 16 L 5 em 1", cat: "clima", preco: 600.77, de: 0, img: F + "953990-MLB122007425805_112026-O.webp", link: "https://meli.la/12bkx9s", tag: "rec", obs: "5 em 1 · nota 5,0" },
  { nome: "Climatizador Midea AKAF2 com Controle Remoto", cat: "clima", preco: 1299, de: 0, img: F + "763592-MLA100031257761_122025-O.webp", link: "https://meli.la/1eEPmk6", tag: "rec", obs: "Subiu muito de preço · nota 4,6" },
  { nome: "Ventilador de Coluna Ventisol Turbo 6 Pás 50 cm Preto", cat: "clima", preco: 346.9, de: 0, img: F + "943360-MLA100001035423_112025-O.webp", link: "https://meli.la/2YXE1mt", tag: "rec", obs: "+50 mil vendidos" },

  // Vídeos publicados: ares-condicionados, climatizadores e Mega Turbo (23/12/2026)
  { nome: "Ar-condicionado Elgin Eco Inverter III 12.000 BTUs Frio Wi-Fi", cat: "clima", preco: 2309.9, de: 2999.9, img: F + "959476-MLA113416807343_062026-O.webp", link: "https://meli.la/2wg2gLa", tag: "rec", obs: "1º lugar do vídeo · +1.000 vendidos" },
  { nome: "Ar-condicionado Gree G-Side Auto Inverter 12.000 BTUs Frio", cat: "clima", preco: 2970, de: 0, img: F + "871721-MLA122260815624_122026-O.webp", link: "https://meli.la/23xwKtH", tag: "rec", obs: "2º lugar do vídeo · nota 4,9" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 12.000 BTUs Quente e Frio", cat: "clima", preco: 3509, de: 0, img: F + "909781-MLA99449098574_112025-O.webp", link: "https://meli.la/2ySU9Nf", tag: "rec", obs: "3º lugar do vídeo · nota 4,9" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 9.000 BTUs Frio", cat: "clima", preco: 2134, de: 0, img: F + "729324-MLA118352282962_102026-O.webp", link: "https://meli.la/2PGPvLb", tag: "rec", obs: "+5 mil vendidos · nota 4,9" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 9.000 BTUs Quente e Frio", cat: "clima", preco: 2500.81, de: 0, img: F + "811856-MLA99559677918_122025-O.webp", link: "https://meli.la/1atW9Mr", tag: "rec", obs: "+1000 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 9.000 BTUs Frio 127V", cat: "clima", preco: 3085, de: 0, img: F + "989516-MLB120940596849_112026-O.webp", link: "https://meli.la/1LuvDb6", tag: "rec", obs: "Para casa 127V" },
  { nome: "Ar-condicionado Elgin Eco II Wi-Fi Inverter 12.000 BTUs Quente e Frio", cat: "clima", preco: 2951.11, de: 3269.05, img: F + "744244-MLA100816880566_122025-O.webp", link: "https://meli.la/2m8YLXi", tag: "rec", obs: "+5 mil vendidos · nota 4,8" },
  { nome: "Ar-condicionado Elgin Eco Star Inverter 12.000 BTUs Frio 127V", cat: "clima", preco: 4064.19, de: 0, img: F + "662733-MLB116547624442_092026-O.webp", link: "https://meli.la/1awdg9W", tag: "rec", obs: "Para casa 127V" },
  { nome: "Ar-condicionado Daikin Full Inverter 12.000 BTUs Frio", cat: "clima", preco: 3878.54, de: 0, img: F + "984051-MLA118417438080_102026-O.webp", link: "https://meli.la/2fyBar2", tag: "rec", obs: "+1000 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Portátil Haier 10.000 BTUs", cat: "clima", preco: 2019, de: 0, img: F + "617452-MLA115096300220_082026-O.webp", link: "https://meli.la/32WWirV", tag: "rec", obs: "+500 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Midea AI AirVolution Inverter 12.000 BTUs Frio", cat: "clima", preco: 2624, de: 0, img: F + "603534-MLA109738347844_042026-O.webp", link: "https://meli.la/194J4PE", tag: "rec", obs: "415 kWh por ano" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 12.000 BTUs Frio", cat: "clima", preco: 2758, de: 0, img: F + "662762-MLB120150983242_112026-O.webp", link: "https://meli.la/1hmk78i", tag: "rec", obs: "+100 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Hisense Hi-Efficiency Inverter 9.000 BTUs Frio", cat: "clima", preco: 2324, de: 0, img: F + "921271-MLA115322050675_072026-O.webp", link: "https://meli.la/1ksSTpY", tag: "rec", obs: "+1000 vendidos · nota 4,8" },
  { nome: "Ar-condicionado Hisense Hi-Efficiency Inverter 12.000 BTUs Frio", cat: "clima", preco: 2549, de: 0, img: F + "971084-MLA112458464029_052026-O.webp", link: "https://meli.la/2c752TF", tag: "rec", obs: "+1000 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Agratto Zen Top Inverter 9.000 BTUs Frio", cat: "clima", preco: 2159.9, de: 3499, img: F + "622400-MLA112360791230_062026-O.webp", link: "https://meli.la/1UJowq6", tag: "rec", obs: "+5 mil vendidos · nota 4,9" },
  { nome: "Ar-condicionado Vix Inverter 9.000 BTUs Frio AS-09TW2RLDDK00", cat: "clima", preco: 1932, de: 0, img: F + "648020-MLA99568271072_122025-O.webp", link: "https://meli.la/1T34iG4", tag: "rec", obs: "O que menos gasta · nota 4,8" },
  { nome: "Ar-condicionado LG Dual Inverter AI Voice 12.000 BTUs Frio", cat: "clima", preco: 3199, de: 0, img: F + "751254-MLA111545505029_052026-O.webp", link: "https://meli.la/2m96NMF", tag: "rec", obs: "+5 mil vendidos · nota 4,9" },
  { nome: "Ar-condicionado Elgin Eco Inverter III 9.000 BTUs", cat: "clima", preco: 1985.25, de: 0, img: F + "917378-MLA115100606982_082026-O.webp", link: "https://meli.la/1Sssvvo", tag: "rec", obs: "Para quarto · nota 4,9" },
  { nome: "Climatizador Britânia BCL05A 5 L 4 em 1", cat: "clima", preco: 499, de: 750, img: F + "695471-MLA80274525928_112024-O.webp", link: "https://meli.la/1ERbDhn", tag: "rec", obs: "+5 mil vendidos · nota 4,6" },
  { nome: "Climatizador Philco PCL10QF 5 L Quente e Frio", cat: "clima", preco: 621.08, de: 799, img: F + "689459-MLU73204720786_122023-O.webp", link: "https://meli.la/158vic6", tag: "rec", obs: "Esquenta no inverno · nota 4,6" },
  { nome: "Climatizador Ventisol CLIN35 Pro 35 L", cat: "clima", preco: 1089, de: 0, img: F + "739266-MLA99963019293_112025-O.webp", link: "https://meli.la/2MisnsM", tag: "rec", obs: "+5 mil vendidos · nota 4,6" },
  { nome: "Climatizador Ventisol CLI45 Pro 2 45 L", cat: "clima", preco: 1512.9, de: 1699, img: F + "735497-MLA99509709008_112025-O.webp", link: "https://meli.la/2UUxKVA", tag: "rec", obs: "1º lugar do vídeo · nota 4,7" },
  { nome: "Ventilador Britânia Mega Turbo 40 Six 40 cm", cat: "clima", preco: 222.25, de: 233.95, img: F + "833692-MLU77123423824_062024-O.webp", link: "https://meli.la/2eT86T4", tag: "rec", obs: "2 em 1 · 135 W" },

  // Vídeo 58: ventiladores (21/12/2026)
  { nome: "Ventilador de Mesa Mondial Super Power 30 cm VSP-30", cat: "clima", preco: 139.9, de: 161.76, img: F + "991408-MLA121906699333_112026-O.webp", link: "https://meli.la/2t4n8BC", tag: "rec", obs: "O mais vendido do Brasil · uso pessoal" },
  { nome: "Ventilador de Mesa Mondial Super Power 40 cm VSP-40", cat: "clima", preco: 219.9, de: 0, img: F + "834759-MLA122423264026_122026-O.webp", link: "https://meli.la/2X2G4Dv", tag: "rec", obs: "Quarto de casal e sala" },
  { nome: "Ventilador de Coluna Mondial Super Power 40 cm VSP40C", cat: "clima", preco: 299.9, de: 0, img: F + "911216-MLA114704223805_072026-O.webp", link: "https://meli.la/29dBpFJ", tag: "rec", obs: "Vento na altura da cama" },
  { nome: "Ventilador de Mesa Arno Ultra Silence Force 40 cm", cat: "clima", preco: 589.99, de: 0, img: F + "648907-MLA118752389118_102026-O.webp", link: "https://meli.la/1WLtiJ6", tag: "rec", obs: "Para quem tem sono leve" },
  { nome: "Ventilador de Mesa Ventisol Turbo 6 Pás 40 cm Bronze", cat: "clima", preco: 199.9, de: 0, img: F + "723808-MLA99509708642_112025-O.webp", link: "https://meli.la/2jaSEkq", tag: "rec", obs: "+10 mil vendidos" },
  // Vídeo 50: fuja desses 5 ventiladores (22/12/2026)
  { nome: "Ventilador de Mesa Mallory Turbo Fresh 40 cm 6 Pás", cat: "clima", preco: 202.99, de: 299, img: F + "711989-MLA99478946818_112025-O.webp", link: "https://meli.la/23UedF3", tag: "rec", obs: "Para quem tem sono leve" },
  { nome: "Ventilador Arno Turbo Force 2 em 1 40 cm VF42", cat: "clima", preco: 312, de: 0, img: F + "944440-MLA99477884256_112025-O.webp", link: "https://meli.la/2MLxRg9", tag: "rec", obs: "Mesa e parede · +50 mil vendidos" },
  { nome: "Ventilador de Teto Ventisol Fênix Inverter Bivolt", cat: "clima", preco: 309, de: 0, img: F + "835996-MLA89574937848_082025-O.webp", link: "https://meli.la/14BFJES", tag: "rec", obs: "Controle remoto · gasta pouca luz" },
  { nome: "Ventilador de Teto Arno Ultimate VX13 Bivolt", cat: "clima", preco: 669, de: 1399, img: F + "988669-MLA95637478534_102025-O.webp", link: "https://meli.la/2HQoUxU", tag: "oferta", obs: "Sala e quarto grande · 6 velocidades" },
  { nome: "Ventilador de Teto Tron Búzios Max LED 3 Pás", cat: "clima", preco: 349.19, de: 568.79, img: F + "968244-MLA80229397485_102024-O.webp", link: "https://meli.la/2UtpMS8", tag: "rec", obs: "Silencioso · com luminária" },
  // Vídeo 138: mais vendidos do Mercado Livre (28/12/2026)
  { nome: "Ventilador de Teto Ventisol Aires Inverter 1,05 m", cat: "clima", preco: 261.75, de: 349, img: F + "802445-MLA95698063166_102025-O.webp", link: "https://meli.la/33ioaqW", tag: "rec", obs: "1º lugar do vídeo · +100 mil vendidos" },
  { nome: "Ventilador de Mesa Arno X-Treme 7 40 cm VE70", cat: "clima", preco: 299.77, de: 0, img: F + "720983-MLA100059069891_122025-O.webp", link: "https://meli.la/2axBtDB", tag: "rec", obs: "O mais forte de mesa do vídeo" },
  // Ar de janela e portátil
  { nome: "Ar-condicionado de Janela Midea 10.000 BTUs QCL108BB", cat: "clima", preco: 2422, de: 0, img: F + "675878-MLA122197229324_122026-O.webp", link: "https://meli.la/2jA2E9Q", tag: "rec", obs: "" },
  { nome: "Ar-condicionado de Janela Consul 7.500 BTUs CCB07GB", cat: "clima", preco: 2002, de: 0, img: F + "696022-MLA116088469869_082026-O.webp", link: "https://meli.la/1VzhSC3", tag: "rec", obs: "+500 vendidos · nota 4,9" },
  { nome: "Ar-condicionado de Janela Consul 10.000 BTUs CCN10GB", cat: "clima", preco: 2879, de: 0, img: F + "996036-MLA110356285492_052026-O.webp", link: "https://meli.la/1tjtRFq", tag: "rec", obs: "" },
  { nome: "Ar-condicionado Portátil Haier 12.000 BTUs", cat: "clima", preco: 2249, de: 0, img: F + "761893-MLA110083722078_042026-O.webp", link: "https://meli.la/19RmX2D", tag: "rec", obs: "Melhor custo-benefício" },
  { nome: "Ar-condicionado Portátil Springer Midea 12.000 BTUs", cat: "clima", preco: 2998, de: 0, img: F + "654804-MLB121825046747_112026-O.webp", link: "https://meli.la/2cJSWJK", tag: "rec", obs: "220V · nota 4,3" },
  // Cozinha
  // Vídeo 06: indução ou gás (preços de 07/12/2026)
  { nome: "Cooktop de Indução Britânia Portátil 1 Boca BCTE10A 127 V", cat: "cozinha", preco: 199.9, de: 299.9, img: F + "644175-MLA100007115903_122025-O.webp", link: "https://meli.la/1cptXHo", tag: "rec", obs: "Para testar a indução · nota 4,8" },
  { nome: "Cooktop de Indução Philco 4 Bocas PCT40A Touch", cat: "cozinha", preco: 1099.9, de: 2166.5, img: F + "848829-MLA101336843225_122025-O.webp", link: "https://meli.la/1UMGhsv", tag: "rec", obs: "Precisa de eletricista · nota 4,9" },
  { nome: "Cooktop a Gás Electrolux 4 Bocas Mesa de Vidro KE4GR Bivolt", cat: "cozinha", preco: 525.46, de: 619, img: F + "958953-MLA99468178484_112025-O.webp", link: "https://meli.la/1pgbifA", tag: "rec", obs: "Orçamento curto · nota 4,9" },
  { nome: "Jogo de Panelas Tramontina Solar Inox 3 Peças (serve na indução)", cat: "cozinha", preco: 535.01, de: 616.42, img: F + "660078-MLA95500981072_102025-O.webp", link: "https://meli.la/1LgaGjs", tag: "rec", obs: "Fundo triplo · nota 4,9" },
  // Vídeo 07: liquidificador até R$ 300 (preços de 07/12/2026)
  { nome: "Liquidificador Philips Walita Série 5000 RI2244 1400 W", cat: "cozinha", preco: 341.05, de: 359, img: F + "627428-MLA99989583243_112025-O.webp", link: "https://meli.la/12oLpfG", tag: "rec", obs: "2 anos de garantia" },
  { nome: "Liquidificador Mondial Turbo Glass L-1400 GI Jarra de Vidro", cat: "cozinha", preco: 280.83, de: 376.9, img: F + "767648-MLA96073243997_102025-O.webp", link: "https://meli.la/33VCNSM", tag: "rec", obs: "Jarra de vidro · nota 4,8" },
  { nome: "Liquidificador Philco PLQ2100PI 1200 W 3 L", cat: "cozinha", preco: 279.98, de: 0, img: F + "701458-MLA99438849166_112025-O.webp", link: "https://meli.la/2PkrqKx", tag: "rec", obs: "Para família grande" },
  { nome: "Liquidificador Philips Walita Série 3000 HR2270 1000 W", cat: "cozinha", preco: 137, de: 197.57, img: F + "961054-MLA120247314543_102026-O.webp", link: "https://meli.la/31LK8Rw", tag: "rec", obs: "Força sem gastar muito" },
  // Vídeo 01: Air fryer BARATA sai CARO? (preços de 07/12/2026)
  { nome: "Air Fryer Philips Walita Série 1000 XL NA130 6,2 L", cat: "cozinha", preco: 378, de: 600, img: F + "623708-MLA99577999648_122025-O.webp", link: "https://meli.la/2Gg1xFK", tag: "rec", obs: "A melhor pelo dinheiro · nota 4,9" },
  { nome: "Air Fryer Mondial AFN-40 4 L 1500 W", cat: "cozinha", preco: 284.56, de: 716.9, img: F + "866262-MLA99776946004_122025-O.webp", link: "https://meli.la/15pRpY6", tag: "rec", obs: "A mais barata que presta · nota 4,9" },
  { nome: "Air Fryer Philco 5,5 L Redstone PAF55B", cat: "cozinha", preco: 365, de: 0, img: F + "653432-MLA85652345293_062025-O.webp", link: "https://meli.la/2kM9QyM", tag: "rec", obs: "A mais fácil de limpar · nota 4,9" },
  { nome: "Air Fryer Electrolux EAF50 6,5 L (linha Rita Lobo)", cat: "cozinha", preco: 570, de: 0, img: F + "854038-MLA99456614898_112025-O.webp", link: "https://meli.la/2FfRhCB", tag: "rec", obs: "Família pequena · nota 4,9" },
  { nome: "Air Fryer Oven Mondial AFON-12L 2000 W", cat: "cozinha", preco: 565.78, de: 770.12, img: F + "743281-MLA98398038226_112025-O.webp", link: "https://meli.la/2o7kT3b", tag: "rec", obs: "Para família grande · espere promoção · nota 4,9" },
  { nome: "Micro-ondas Electrolux 20 L Branco MTO30", cat: "cozinha", preco: 499, de: 599, img: F + "787358-MLA100187065347_122025-O.webp", link: "https://meli.la/1yZ4Xn7", tag: "rec", obs: "+100 mil vendidos · nota 4,9" },
  { nome: "Micro-ondas Mondial 1200 W MO-01-21-B", cat: "cozinha", preco: 590.93, de: 1000, img: F + "847688-MLA99505291798_112025-O.webp", link: "https://meli.la/1SqP2DB", tag: "oferta", obs: "" },
  { nome: "Micro-ondas Consul 32 L Menu Fácil Cinza Espelhado", cat: "cozinha", preco: 569.05, de: 749, img: F + "770408-MLA118809263756_102026-O.webp", link: "https://meli.la/2BDF2e4", tag: "rec", obs: "Nota 4,9" },
  { nome: "Forno Elétrico Philco 44 L Dupla Resistência PFE44P", cat: "cozinha", preco: 401.58, de: 429, img: F + "991354-MLA104760409207_012026-O.webp", link: "https://meli.la/2jNNdKZ", tag: "rec", obs: "+50 mil vendidos" },
  { nome: "Forno Elétrico Philco 50 L Dupla Resistência PFE52P", cat: "cozinha", preco: 481.24, de: 529, img: F + "992228-MLA99495565436_112025-O.webp", link: "https://meli.la/1mJPMi8", tag: "oferta", obs: "" },

  // Limpeza
  // Vídeo 04: robô aspirador até R$ 1.000 (preços de 07/12/2026)
  { nome: "Robô Aspirador Ropo Laser Slim 7,6 cm 3000 Pa 2 em 1", cat: "limpeza", preco: 1799, de: 0, img: F + "637770-MLA101293872380_122025-O.webp", link: "https://meli.la/1TYNS3u", tag: "rec", obs: "Laser · entra embaixo do sofá" },
  { nome: "Robô Aspirador Philco PAS26P com Mop e Antiqueda", cat: "limpeza", preco: 660.25, de: 1099.9, img: F + "628863-MLA99488777070_112025-O.webp", link: "https://meli.la/2qrW44K", tag: "rec", obs: "Melhor custo-benefício · nota 4,8" },
  { nome: "Robô Aspirador Mondial Pratic Clean RB-12", cat: "limpeza", preco: 399, de: 658.9, img: F + "812925-MLA116436092723_082026-O.webp", link: "https://meli.la/11D9b59", tag: "rec", obs: "Para cômodo pequeno" },
  { nome: "Robô Aspirador Xiaomi S40C Branco", cat: "limpeza", preco: 1002, de: 1089, img: F + "795942-MLA117310426121_092026-O.webp", link: "https://meli.la/2sSo8t4", tag: "rec", obs: "+10 mil vendidos · nota 4,9" },
  { nome: "Robô Aspirador Xiaomi S40 10.000 Pa", cat: "limpeza", preco: 1414, de: 0, img: F + "907544-MLA113626006882_072026-O.webp", link: "https://meli.la/1XjZA6r", tag: "rec", obs: "Nota 4,9" },
  // Vídeo 136: FUJA desses 5 robôs (preços de 26/12/2026)
  { nome: "Robô Aspirador Redroad R11 com Base que se Esvazia Sozinha", cat: "limpeza", preco: 1379.31, de: 1999, img: F + "632691-MLA113719283065_062026-O.webp", link: "https://meli.la/26TULZU", tag: "rec", obs: "Laser · base de 4 litros · nota 4,8" },
  { nome: "Robô Aspirador Tapo RV20 Max Laser 5300 Pa 8,3 cm", cat: "limpeza", preco: 899, de: 1229, img: F + "942900-MLA100043038779_122025-O.webp", link: "https://meli.la/2quKAdg", tag: "rec", obs: "O mais barato com laser do vídeo · nota 4,9" },
  { nome: "Robô Aspirador Ekaza Zuno 3000 Pa Wi-Fi 7,5 cm", cat: "limpeza", preco: 789.99, de: 989.99, img: F + "891508-MLA97839854011_112025-O.webp", link: "https://meli.la/2VPrrrH", tag: "rec", obs: "Entra embaixo de móvel baixo · nota 4,8" },
  { nome: "Robô Aspirador Philco 3 em 1 PAS23 com Mop", cat: "limpeza", preco: 377.31, de: 539.79, img: F + "688438-MLA99935266235_112025-O.webp", link: "https://meli.la/2zR59nf", tag: "oferta", obs: "Aspira, varre e passa pano" },
  { nome: "Aspirador Vertical Sem Fio Oster Duo Clean 2 em 1", cat: "limpeza", preco: 869.99, de: 899.99, img: F + "664786-MLA99531167688_122025-O.webp", link: "https://meli.la/1JmWNS9", tag: "oferta", obs: "" },
  { nome: "Aspirador Vertical WAP Eco Rápido com LED", cat: "limpeza", preco: 539, de: 1120, img: F + "686228-MLA99478894450_112025-O.webp", link: "https://meli.la/29kzZSR", tag: "oferta", obs: "" },
  // Novos (04/12/2026)
  { nome: "Freezer Horizontal Electrolux 95 L Inverter HB100 Bivolt", cat: "geladeira", preco: 1299, de: 0, img: F + "898583-MLA110271497884_052026-O.webp", link: "https://meli.la/1QAxHRZ", tag: "rec", obs: "Inverter · gasta pouca energia" },
  { nome: "Frigobar Philco PFG50P 47 L Preto", cat: "geladeira", preco: 699, de: 799, img: F + "807319-MLA100072005065_122025-O.webp", link: "https://meli.la/2GFwjWP", tag: "oferta", obs: "Bom para quarto ou escritório" },
  { nome: "Robô Aspirador eufy X10 Pro 4 em 1 com Estação Autolimpante 8000 Pa", cat: "limpeza", preco: 4329, de: 7999, img: F + "625657-MLA112607550881_062026-O.webp", link: "https://meli.la/2PCH3M5", tag: "oferta", obs: "Aspira, passa pano e se limpa sozinho" },
  { nome: "Robô Aspirador e Passa Pano eufy C20 Autolimpante 7000 Pa", cat: "limpeza", preco: 5999, de: 0, img: F + "650710-MLA107154824523_022026-O.webp", link: "https://meli.la/1c2ZcRB", tag: "rec", obs: "Mapeamento a laser · ideal para pets" },
  { nome: "Aspirador de Pó Vertical Britânia BAS1295P 2 em 1 1250 W", cat: "limpeza", preco: 144.9, de: 234.29, img: F + "866250-MLA99535827666_122025-O.webp", link: "https://meli.la/2mu1Ftc", tag: "rec", obs: "Barato e resolve o dia a dia" },
  { nome: "Aspirador Vertical WAP Power Speed Max CI10 3 em 1 1600 W", cat: "limpeza", preco: 240, de: 269, img: F + "773776-MLA106648864819_022026-O.webp", link: "https://meli.la/1r48BGs", tag: "oferta", obs: "Ciclone · 3 em 1" },
  { nome: "Ventilador de Coluna Arno Essential 40 cm 6 Pás VE2C", cat: "clima", preco: 339, de: 459, img: F + "844494-MLA121473514599_112026-O.webp", link: "https://meli.la/2UYefWq", tag: "rec", obs: "Silencioso · 6 pás" },
  { nome: "Ventilador de Coluna Arno X-Treme 7 40 cm VE7C", cat: "clima", preco: 408.02, de: 429.99, img: F + "919470-MLA95669935750_102025-O.webp", link: "https://meli.la/2kpp1ky", tag: "rec", obs: "Mais vento da linha Arno" },
  { nome: "Cafeteira Espresso Oster Nova Primalatte Inox", cat: "cozinha", preco: 719.1, de: 799, img: F + "693936-MLA99460834212_112025-O.webp", link: "https://meli.la/15R1Mxa", tag: "rec", obs: "Faz cappuccino com 1 toque" },
  { nome: "Cafeteira Espresso Mondial Dolce Crema 20 Bar C-21-E-CNP", cat: "cozinha", preco: 516.6, de: 899.9, img: F + "626074-MLA107530258907_022026-O.webp", link: "https://meli.la/25zpaTy", tag: "rec", obs: "20 bar · bom custo-benefício" },
  // Mercado Livre · leva 2 (04/12/2026)
  { nome: "Secadora de Roupas Wanke Comfort 12 kg 12 Programas", cat: "lavar", preco: 1949, de: 3161.8, img: F + "758285-MLA91555025152_092025-O.webp", link: "https://meli.la/28VvYzQ", tag: "oferta", obs: "Seca 12 kg de uma vez" },
  { nome: "Máquina de Lavar Electrolux Efficient 12 kg LET12", cat: "lavar", preco: 1737, de: 2249, img: F + "852609-MLA116983782791_082026-O.webp", link: "https://meli.la/18wa79W", tag: "rec", obs: "Compacta e econômica" },
  { nome: "Lava e Seca LG VC4 14 kg Branca com IA", cat: "lavar", preco: 4799, de: 4999, img: F + "615504-MLA99524335656_122025-O.webp", link: "https://meli.la/2CHDxdL", tag: "rec", obs: "Motor Direct Drive · para família grande" },
  { nome: "Geladeira Electrolux Frost Free Inverter 380 L IF41 Branca", cat: "geladeira", preco: 2599, de: 4025, img: F + "952475-MLA108569273143_032026-O.webp", link: "https://meli.la/1sJ61gm", tag: "oferta", obs: "Inverter · economiza luz" },
  { nome: "Ar-condicionado LG Dual Inverter Compact AI 9.000 BTUs Frio", cat: "clima", preco: 2574, de: 0, img: F + "785526-MLA122877048913_122026-O.webp", link: "https://meli.la/1a8BYZf", tag: "rec", obs: "Ideal para quarto" },
  { nome: "Ar-condicionado LG Dual Inverter Voice AI 9.000 BTUs Frio", cat: "clima", preco: 3072.38, de: 3705.3, img: F + "876426-MLA99435057476_112025-O.webp", link: "https://meli.la/1wgCLM9", tag: "oferta", obs: "Comando de voz" },
  { nome: "Ar-condicionado Portátil Hisense 12.000 BTUs Wi-Fi", cat: "clima", preco: 2999, de: 0, img: F + "711674-MLA99585997938_122025-O.webp", link: "https://meli.la/1bb3Ry8", tag: "rec", obs: "Sem obra · muda de cômodo" },
  { nome: "Liquidificador Mondial Turbo Power 550 W L-99", cat: "cozinha", preco: 140.9, de: 149.9, img: F + "670795-MLA118280603132_102026-O.webp", link: "https://meli.la/1TkZpsV", tag: "oferta", obs: "Básico que resolve" },
  { nome: "Cooktop de Indução Midea Even Pro 4 Bocas", cat: "cozinha", preco: 1088.45, de: 1899, img: F + "641064-MLA99395512516_112025-O.webp", link: "https://meli.la/2rfmbFf", tag: "oferta", obs: "Quase metade do preço" },
  { nome: "Fogão 4 Bocas Brastemp Mesa de Vidro BFO4VAE Preto", cat: "cozinha", preco: 1514, de: 1819, img: F + "942918-MLA99387089740_112025-O.webp", link: "https://meli.la/1uZCHbo", tag: "oferta", obs: "Mesa de vidro fácil de limpar" },
  { nome: "Purificador de Água Consul Painel Touch 3 Temperaturas", cat: "cozinha", preco: 699.9, de: 859.9, img: F + "831065-MLA96425498190_102025-O.webp", link: "https://meli.la/2wDLr8F", tag: "rec", obs: "Água gelada, natural e fria" },
  { nome: "Purificador de Água Consul Gelada e Natural CPB34AS", cat: "cozinha", preco: 664.9, de: 0, img: F + "965144-MLA99988278209_112025-O.webp", link: "https://meli.la/1V57n6M", tag: "rec", obs: "O purificador mais vendido" },
  // Amazon (04/12/2026) · as melhores ofertas
  // Batedeira, churrasqueira, bebedouro
  { nome: "Batedeira Planetária Philco PBP90A 900 W", cat: "cozinha", preco: 313.41, de: 329.91, img: F + "881449-MLA100029987669_122025-O.webp", link: "https://meli.la/2iwnGPD", tag: "rec", obs: "Massa pesada por menos de R$ 300" },
  { nome: "Batedeira Planetária Britânia BBP900A", cat: "cozinha", preco: 359, de: 0, img: F + "937537-MLA114111696892_082026-O.webp", link: "https://meli.la/18GSuEc", tag: "rec", obs: "" },
  { nome: "Batedeira Planetária Mondial BP-03-B", cat: "cozinha", preco: 271.92, de: 489.9, img: F + "876522-MLA99990720373_112025-O.webp", link: "https://meli.la/1Sjkn9P", tag: "rec", obs: "Boa pra bolo e chantilly" },
  { nome: "Batedeira Planetária Philco PHP500 Turbo 500 W", cat: "cozinha", preco: 293.55, de: 309, img: F + "959222-MLA99415769656_112025-O.webp", link: "https://meli.la/2nJR8Tn", tag: "rec", obs: "Bolo e doce de casa" },
  { nome: "Batedeira Planetária Arno Bake Easy KM10", cat: "cozinha", preco: 569, de: 599, img: F + "634963-MLA89745058970_082025-O.webp", link: "https://meli.la/1mEBDma", tag: "rec", obs: "" },
  { nome: "Churrasqueira Elétrica INMA BBQ Prime", cat: "cozinha", preco: 112.63, de: 160.9, img: F + "732409-MLA99561713836_122025-O.webp", link: "https://meli.la/2mnpnyd", tag: "oferta", obs: "" },
  { nome: "Churrasqueira Elétrica Elgin 42CHU2001000", cat: "cozinha", preco: 118.2, de: 169.9, img: F + "630106-MLA116242903927_082026-O.webp", link: "https://meli.la/1hcakEf", tag: "rec", obs: "+50 mil vendidos" },
  { nome: "Churrasqueira Elétrica Cadence Short Grill GRL805", cat: "cozinha", preco: 117, de: 0, img: F + "779156-MLA99980683779_112025-O.webp", link: "https://meli.la/21pUkxm", tag: "rec", obs: "Compacta" },
  { nome: "Churrasqueira Elétrica Mondial CH-08", cat: "cozinha", preco: 192.67, de: 256.9, img: F + "654519-MLA109408781450_042026-O.webp", link: "https://meli.la/2aNpWZn", tag: "oferta", obs: "" },
  { nome: "Churrasqueira Elétrica Arno GPRA", cat: "cozinha", preco: 349, de: 614.99, img: F + "644438-MLA97023625163_112025-O.webp", link: "https://meli.la/1ZNNPBr", tag: "oferta", obs: "" },
  { nome: "Air Fryer WAP Barbecue", cat: "cozinha", preco: 669, de: 0, img: F + "668373-MLA111751070303_052026-O.webp", link: "https://meli.la/14YpC1X", tag: "rec", obs: "Frita e faz churrasco" },
  { nome: "Bebedouro Veronna BE200", cat: "cozinha", preco: 419.9, de: 599.9, img: F + "658567-MLA99972044863_112025-O.webp", link: "https://meli.la/1Sc1Dns", tag: "oferta", obs: "" },
  { nome: "Bebedouro Britânia Aquaplus BBE13B", cat: "cozinha", preco: 336.82, de: 349, img: F + "998446-MLA99464080784_112025-O.webp", link: "https://meli.la/2XRTMHR", tag: "rec", obs: "" },
  { nome: "Bebedouro Philco PBE53C", cat: "cozinha", preco: 609.03, de: 654.87, img: F + "684234-MLA116071146345_082026-O.webp", link: "https://meli.la/2b6u4gv", tag: "rec", obs: "" },
  { nome: "Bebedouro Esmaltec EGC35B", cat: "cozinha", preco: 727.1, de: 929, img: F + "697870-MLA111594431067_052026-O.webp", link: "https://meli.la/1eD63av", tag: "rec", obs: "" },
  { nome: "Bebedouro Colormaq Premium", cat: "cozinha", preco: 549.87, de: 699, img: F + "600911-MLA100082466757_122025-O.webp", link: "https://meli.la/2FApmHp", tag: "rec", obs: "" },
  { loja: "amazon", nome: "Air Fryer Oven Oster 3 em 1 12 L", cat: "cozinha", preco: 499.99, de: 1549, img: AZ("71wvacsxJ2L"), link: AZL("B0B726S9S3"), tag: "oferta", obs: "68% OFF · nota 4,7" },
  { loja: "amazon", nome: "Air Fryer Oven Mondial 12 L 2000 W AFON-12L-BI", cat: "cozinha", preco: 494.9, de: 1459.9, img: AZ("51G4AxVAJxL"), link: AZL("B0BZJDB39Z"), tag: "oferta", obs: "66% OFF · nota 4,8" },
  { loja: "amazon", nome: "Air Fryer Philips Walita Série 1000 XL 6,2 L", cat: "cozinha", preco: 299.9, de: 549.9, img: AZ("510Uj5C7LdL"), link: AZL("B0D98VXWXB"), tag: "rec", obs: "Nota 4,8" },
  { loja: "amazon", nome: "Micro-ondas Panasonic 30 L com Air Fryer, Grill e Convecção", cat: "cozinha", preco: 1011.09, de: 2099, img: AZ("41dEe9eGVLL"), link: AZL("B0BYP6G4VC"), tag: "oferta", obs: "4 em 1 · 52% OFF" },
  { loja: "amazon", nome: "Micro-ondas Mondial 1200 W Espelhado MO-01-21-E", cat: "cozinha", preco: 479, de: 844.9, img: AZ("415+fi93ecL"), link: AZL("B0DPNKJRRB"), tag: "oferta", obs: "Nota 4,6" },
  { loja: "amazon", nome: "Cafeteira Espresso Oster PrimaLatte Touch Red", cat: "cozinha", preco: 862.31, de: 1999, img: AZ("61Nwem6YkSL"), link: AZL("B0C7D72S7Z"), tag: "oferta", obs: "57% OFF · faz cappuccino" },
  { loja: "amazon", nome: "Cafeteira Elétrica Cadence VamBora 470 ml", cat: "cozinha", preco: 89.91, de: 189.9, img: AZ("61OTvWAnUTL"), link: AZL("B0FLZ7T6JZ"), tag: "oferta", obs: "Leva o copo junto" },
  { loja: "amazon", nome: "Liquidificador Britânia Pro Maxx 6 Inox 3 L 1200 W", cat: "cozinha", preco: 107.9, de: 249, img: AZ("51N3xVaVmWL"), link: AZL("B0C5YF36GN"), tag: "oferta", obs: "57% OFF" },
  { loja: "amazon", nome: "Liquidificador Philco PH900 3 L", cat: "cozinha", preco: 105.51, de: 229, img: AZ("51UcFkAcKDL"), link: AZL("B076BL1265"), tag: "rec", obs: "Nota 4,7" },
  { loja: "amazon", nome: "Forno Elétrico Mueller 50 L Vidro Duplo MFB50F", cat: "cozinha", preco: 567.53, de: 899, img: AZ("61kdsyUdSAL"), link: AZL("B0FCNTL43X"), tag: "oferta", obs: "Nota 5,0" },
  { loja: "amazon", nome: "Forno Elétrico Suggar 42 L Preto", cat: "cozinha", preco: 348.32, de: 540.6, img: AZ("51yP3nTY6UL"), link: AZL("B081QK9DMY"), tag: "oferta", obs: "36% OFF" },
  { loja: "amazon", nome: "Geladeira Midea Frost Free Duplex Inverter 394 L", cat: "geladeira", preco: 2305.38, de: 3199, img: AZ("31P0WVvOuzL"), link: AZL("B0G3D1NH7S"), tag: "oferta", obs: "Inverter · nota 4,7" },
  { loja: "amazon", nome: "Lava e Seca Midea 11 kg Titânio", cat: "lavar", preco: 3324.05, de: 4599, img: AZ("51dgQU5UziL"), link: AZL("B0FBJ1G4PC"), tag: "oferta", obs: "Lava 11 kg · seca 7 kg" },
  { loja: "amazon", nome: "Lava e Seca Samsung WD11A 11 kg Ecobubble", cat: "lavar", preco: 3799.9, de: 5129.23, img: AZ("41wb0lxaEhL"), link: AZL("B0BZ12DGT3"), tag: "rec", obs: "Lavagem a seco · nota 4,6" },
  { loja: "amazon", nome: "Máquina de Lavar Consul 14 kg Modo Eco CWN14AB", cat: "lavar", preco: 1509.01, de: 2199, img: AZ("51YcKfJeoGL"), link: AZL("B0GWFRN9J6"), tag: "oferta", obs: "31% OFF" },
  { loja: "amazon", nome: "Máquina de Lavar Brastemp 16 kg Tira Manchas Advanced", cat: "lavar", preco: 1710.99, de: 2449, img: AZ("51LsRlKm0RL"), link: AZL("B0GXX452HQ"), tag: "rec", obs: "Nota 5,0" },
  { loja: "amazon", nome: "Máquina de Lavar Panasonic Intuitive+ 19 kg", cat: "lavar", preco: 2378, de: 3249, img: AZ("61NBD9xxofL"), link: AZL("B00HGONW26"), tag: "oferta", obs: "Lava edredom king" },
  { loja: "amazon", nome: "Ar-condicionado Hisense Split Inverter 12.000 BTUs Wi-Fi", cat: "clima", preco: 1776.4, de: 2938.95, img: AZ("51piic43GNL"), link: AZL("B0G4R4QZM5"), tag: "oferta", obs: "40% OFF" },
  { loja: "amazon", nome: "Ar-condicionado TCL Elite Inverter 12.000 BTUs", cat: "clima", preco: 1793.39, de: 2949, img: AZ("41pwcbKnPqL"), link: AZL("B0FNRPTLZJ"), tag: "oferta", obs: "39% OFF" },
  { loja: "amazon", nome: "Ar-condicionado Vix Inverter 9.000 BTUs", cat: "clima", preco: 1597.99, de: 2588, img: AZ("4133+7ZSQZL"), link: AZL("B0DJMJJRCQ"), tag: "oferta", obs: "38% OFF · nota 4,5" },
  { loja: "amazon", nome: "Ventilador de Mesa Mondial 30 cm V-30-6P", cat: "clima", preco: 113.66, de: 277.25, img: AZ("81P0r5+MpdL"), link: AZL("B08LBQWQV4"), tag: "oferta", obs: "59% OFF" },
  { loja: "amazon", nome: "Ventilador Philco Maxx Force 2 em 1 8 Pás PVT491", cat: "clima", preco: 154.18, de: 279, img: AZ("61cPXRAIcwL"), link: AZL("B0CH8WH3VN"), tag: "rec", obs: "Mesa e parede" },
  { loja: "amazon", nome: "Climatizador Mondial Flash Air CL-03", cat: "clima", preco: 279.79, de: 599.9, img: AZ("71tgspfZK8L"), link: AZL("B07XQR5LR6"), tag: "oferta", obs: "53% OFF" },
  { loja: "amazon", nome: "Climatizador Ventisol 60 L CLIN60PRO", cat: "clima", preco: 679, de: 1399, img: AZ("51reec1dbWL"), link: AZL("B0B7Y363KH"), tag: "oferta", obs: "Para ambiente grande" },
  { loja: "amazon", nome: "Robô Aspirador Xiaomi S40C", cat: "limpeza", preco: 1111.5, de: 2699.99, img: AZ("61K3M5gPZPL"), link: AZL("B0F4K1H6X5"), tag: "oferta", obs: "59% OFF · laser" },
  { loja: "amazon", nome: "Robô Aspirador e Passa Pano Ropo Smart Laser", cat: "limpeza", preco: 854.05, de: 1999, img: AZ("51cnPLvduoL"), link: AZL("B0DCGJXYYW"), tag: "oferta", obs: "57% OFF · nota 4,8" },
  { loja: "amazon", nome: "Robô Aspirador Philco 3 em 1 PAS23 com Mop", cat: "limpeza", preco: 322.05, de: 699.9, img: AZ("510MInJ+DlL"), link: AZL("B0DXFTDS8V"), tag: "oferta", obs: "O robô mais barato" },
  { loja: "amazon", nome: "Aspirador Vertical Electrolux 2 em 1 HEPA STK13", cat: "limpeza", preco: 149, de: 279.9, img: AZ("31ixPux+cDL"), link: AZL("B08SBJVLZC"), tag: "rec", obs: "Nota 4,8" },
  { loja: "amazon", nome: "Aspirador Vertical Philco Power Clean 2000 W PAS4000V", cat: "limpeza", preco: 236.67, de: 434.9, img: AZ("415S4ZKpT9L"), link: AZL("B088MV7YB5"), tag: "oferta", obs: "2000 W" },
  { loja: "amazon", nome: "Aspirador Vertical Gaabor 2 em 1 1000 W", cat: "limpeza", preco: 105, de: 319, img: AZ("31tJYEiOd-L"), link: AZL("B0BG6D7QVB"), tag: "oferta", obs: "67% OFF" },
];

// ============================================================
//  JÃO NA SUA CASA — lista de produtos
//  Para postar um produto novo, copie uma linha { ... } e troque:
//    nome, cat, preco, de (preço antigo, 0 se não tiver), img (foto),
//    link (seu link de afiliado meli.la), tag, obs, video (opcional)
//  tag: "rec" = Recomendação do canal | "oferta" = Oferta | "nao" = NÃO compre
//  Preços coletados no Mercado Livre em 31/12/2026.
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


const PRECO_EM = "31/12";                   // dia em que os preços do Mercado Livre foram conferidos; aparece nos produtos (em: "dd/mm" muda um só)
// AZ e AZL só são usados na página de moto (moto.js)
const AZ = id => "https://m.media-amazon.com/images/I/" + id + "._AC_SL500_.jpg";
const AZL = asin => "https://www.amazon.com.br/dp/" + asin + "?tag=pcnamao-20";
const F = "https://http2.mlstatic.com/D_NQ_NP_";
// Os 8 em foco no começo do site: o que mais vendeu pelos links do canal (painel de afiliados, 22 a 29/12/2026).
// É o fim do link meli.la de cada um, na ordem em que aparecem.
const MAIS_VENDIDOS = ["2XsWzzf", "2x6xjJM", "2Z5ZM3y", "19p69HU", "1AGqjJP", "2QXbsX5", "2xZGU7s", "135KJNy"];
// Ordem de Ar e clima (31/12/2026): RANKING = lista "mais vendidos" do Mercado Livre, do 1º em diante (ar e depois ventilador);
// VENDIDOS = total de vendidos que aparece no anúncio. Quem está no RANKING vem antes.
const RANKING = ["2Z5ZM3y", "2x6xjJM", "1C8q9Nj", "1AGqjJP", "2ps7iog", "2Zfqv7p", "1SgE6er", "1WbbNRp", "29eAcFd", "2csiBUV", "1jyV7Vr", "1aEraUK", "15BTsp5", "1NZRBnd", "1CorrvF", "2o7hb6g", "12PjwQZ", "1qnRSpV", "135KJNy", "2Pzz9ho", "1Wc5b4T", "1kdjxJK", "1r3zbur"];
const VENDIDOS = {"2nCC1HN": 25, "2BvMbBE": 10000, "2hMTHM9": 250000, "2suwzRD": 1000, "2uSn73y": 1000, "2XsWzzf": 5000, "2QXbsX5": 1000, "1etPjgo": 1000, "29SxNij": 1000, "1KhpUXu": 100, "12WzdAN": 1000, "2zKgNdA": 5000, "1fS1gMh": 5000, "19p69HU": 1000, "2pCFZTH": 10000, "16j7P6U": 10000, "2MNCtyL": 10000, "2r1sb1r": 5000, "2MfaxbL": 1000, "2QBZwjw": 100000, "1ULAVYN": 10000, "1skEFTq": 10000, "1E7fawK": 1000, "2PVKkoU": 10000, "1e9eF3X": 10000, "1dgHuq7": 100000, "2Mi8U7m": 1000, "2mv7pwA": 1000, "1Dv9r8N": 1000, "1Kfy71E": 1000, "1yz4p6n": 1000, "2ZnNKAK": 1000, "1h2hjYB": 10000, "1N1rmF9": 1000, "2HpSjFf": 100, "1hki7NW": 1000, "2LzW7qE": 1000, "2iUAMf9": 5000, "1wNneYe": 100, "34h3UNj": 1000, "1WtMj6N": 1000, "2NfUMwp": 100, "1TJYQ8H": 1000, "29KadN8": 5000, "23wT9zr": 5000, "13GVYK9": 10000};
RANKING.forEach((k, i) => VENDIDOS[k] = 1e7 - i);
const PRODUTOS = [
  // Casa e segurança
  { nome: "Câmera Wi-Fi Intelbras Mibo iMX", cat: "casa", preco: 168.9, de: 0, img: F + "712515-MLA116951756064_092026-O.webp", link: "https://meli.la/2ZPqEWX", tag: "rec", obs: "" },
  { nome: "Câmera Wi-Fi TP-Link Tapo C200", cat: "casa", preco: 199, de: 0, img: F + "984810-MLA95712397240_102025-O.webp", link: "https://meli.la/1HwsmZP", tag: "rec", obs: "" },
  { nome: "Câmera Externa Intelbras iM5 SC", cat: "casa", preco: 225.58, de: 314.9, img: F + "956317-MLA99482016644_112025-O.webp", link: "https://meli.la/2xspGrH", tag: "rec", obs: "" },
  { nome: "Câmera Externa TP-Link Tapo C500", cat: "casa", preco: 216, de: 299.9, img: F + "794417-MLA99985509435_112025-O.webp", link: "https://meli.la/2fP4aE7", tag: "oferta", obs: "" },
  { nome: "Câmera Externa Intelbras iM7 S", cat: "casa", preco: 362.9, de: 0, img: F + "741082-MLA99876823617_112025-O.webp", link: "https://meli.la/1fS33oU", tag: "rec", obs: "" },
  { nome: "Chuveiro Lorenzetti Maxi Ducha Ultra 5500 W", cat: "casa", preco: 79.99, de: 0, img: F + "741028-MLA120148149832_112026-O.webp", link: "https://meli.la/1yXkX4q", tag: "rec", obs: "" },
  { nome: "Chuveiro Zagonel Optima", cat: "casa", preco: 175, de: 244.86, img: F + "886835-MLA115249105928_082026-O.webp", link: "https://meli.la/2wMfJom", tag: "rec", obs: "" },
  { nome: "Chuveiro Lorenzetti Acqua Storm Ultra", cat: "casa", preco: 450.98, de: 0, img: F + "625689-MLA120805631022_112026-O.webp", link: "https://meli.la/2FyhcVF", tag: "rec", obs: "" },
  { nome: "Chuveiro Lorenzetti Acqua Duo Ultra", cat: "casa", preco: 572.9, de: 637, img: F + "741446-MLA123570152161_122026-O.webp", link: "https://meli.la/1vH4DDg", tag: "rec", obs: "" },
  { nome: "Nobreak JBR Guard 1200 VA", cat: "casa", preco: 472.83, de: 759.9, img: F + "866427-MLA111082978626_052026-O.webp", link: "https://meli.la/2L4FWrh", tag: "oferta", obs: "" },
  { nome: "Estação de Energia EcoFlow River 2", cat: "casa", preco: 1962, de: 2085, img: F + "941169-MLA93304329223_092025-O.webp", link: "https://meli.la/1ZJhjdD", tag: "rec", obs: "" },
  { nome: "Estação de Energia EcoFlow River 3", cat: "casa", preco: 2019, de: 2439, img: F + "613617-MLA99987928343_112025-O.webp", link: "https://meli.la/1G8QaZL", tag: "rec", obs: "" },
  { nome: "Gerador a Gasolina Toyama TG3100CXR", cat: "casa", preco: 1958, de: 2500, img: F + "858665-MLA113771763025_062026-O.webp", link: "https://meli.la/1AUtZbV", tag: "oferta", obs: "" },
  { nome: "Gerador Inverter Toyama TG2200", cat: "casa", preco: 3299, de: 0, img: F + "832536-MLA99991061845_112025-O.webp", link: "https://meli.la/34eh8iS", tag: "rec", obs: "Mais silencioso" },
  // Lavadoras de alta pressão e aspirador
  { nome: "Lavadora de Alta Pressão Mondial LAP-04", cat: "limpeza", preco: 284.05, de: 479.9, img: F + "868061-MLA118695196900_102026-O.webp", link: "https://meli.la/1dvPnpX", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão Kärcher Prática Black", cat: "limpeza", preco: 345.16, de: 449.9, img: F + "894333-MLA115546000124_082026-O.webp", link: "https://meli.la/1s1wbRX", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão Kärcher Compacta", cat: "limpeza", preco: 320.02, de: 680.9, img: F + "746691-MLA118789821329_102026-O.webp", link: "https://meli.la/2m92BPi", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão WAP WL 1800", cat: "limpeza", preco: 259.99, de: 0, img: F + "969245-MLA99639655414_122025-O.webp", link: "https://meli.la/2XxHiN6", tag: "rec", obs: "" },
  { nome: "Lavadora de Alta Pressão WAP WL 1820", cat: "limpeza", preco: 413.1, de: 529.9, img: F + "812803-MLA87439178751_072025-O.webp", link: "https://meli.la/1G133G9", tag: "oferta", obs: "" },
  { nome: "Aspirador Vertical Sem Fio Electrolux Efficient ERG019 2 em 1", cat: "limpeza", preco: 635.83, de: 799, img: F + "841685-MLA99901202409_112025-O.webp", link: "https://meli.la/1xhUg9r", tag: "rec", obs: "" },
  // Geladeira
  { nome: "Geladeira Brastemp Frost Free Duplex 385 L Branca BRM46MB", cat: "geladeira", preco: 2779, de: 3049, img: F + "830395-MLA104870269405_012026-O.webp", link: "https://meli.la/2BQrPkn", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Geladeira Consul Frost Free Inverter Duplex 455 L Branca CRM56", cat: "geladeira", preco: 3399, de: 0, img: F + "755118-MLA94379321280_102025-O.webp", link: "https://meli.la/2xZGU7s", tag: "rec", obs: "Classe A · 26,9 kWh/mês · nota 4,8" },
  { nome: "Geladeira Electrolux Frost Free Inverter Inverse 490 L Branca IB51", cat: "geladeira", preco: 3403, de: 3699, img: F + "852861-MLA97452020093_112025-O.webp", link: "https://meli.la/17bpG1o", tag: "rec", obs: "Classe A · freezer embaixo · nota 4,8" },
  { nome: "Geladeira Brastemp Frost Free Inverter Duplex 512 L Branca BRM62", cat: "geladeira", preco: 3799, de: 3999, img: F + "940707-MLA118254331193_092026-O.webp", link: "https://meli.la/2q5SJCh", tag: "rec", obs: "A maior da lista · bivolt · nota 4,8" },
  { nome: "Geladeira Electrolux Frost Free Inverter 400 L Branca IF44", cat: "geladeira", preco: 2982, de: 3359, img: F + "877156-MLA107243179571_022026-O.webp", link: "https://meli.la/1dWNAAV", tag: "rec", obs: "Classe A · 25,9 kWh/mês · nota 4,8" },
  { nome: "Geladeira Brastemp Frost Free Duplex 415 L Branca BRM52MB", cat: "geladeira", preco: 2980, de: 3349, img: F + "960830-MLA106047689844_022026-O.webp", link: "https://meli.la/2S3BMnQ", tag: "oferta", obs: "Inverter · mais espaço que a BRM46" },
  { nome: "Geladeira Consul Frost Free Duplex 455 L Branca CRM53MB", cat: "geladeira", preco: 3324, de: 3499, img: F + "873031-MLA99430059608_112025-O.webp", link: "https://meli.la/1v6AREx", tag: "oferta", obs: "Mais litros por real · nota 4,8" },
  { nome: "Geladeira LG Smart Frost Free Inverter Inverse 451 L Inox Look", cat: "geladeira", preco: 5382, de: 8288, img: F + "962497-MLA99453195020_112025-O.webp", link: "https://meli.la/27xNSyt", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Geladeira Midea Frost Free Duplex Inverter 491 L Branca", cat: "geladeira", preco: 3476, de: 4499, img: F + "959707-MLA99934872769_112025-O.webp", link: "https://meli.la/2wviURA", tag: "oferta", obs: "" },
  { nome: "Geladeira Midea Side by Side Inverter 442 L Inox", cat: "geladeira", preco: 4461, de: 4561, img: F + "658005-MLA99970597925_112025-O.webp", link: "https://meli.la/1umk1VE", tag: "rec", obs: "Nota 4,8" },

  // Lavar e secar
  // Vídeo 05: NÃO COMPRE máquina de lavar (preços de 07/12/2026)
  { nome: "Máquina de Lavar Electrolux LES11 Essencial Care 11 kg", cat: "lavar", preco: 1937, de: 2600, img: F + "748014-MLA94813914874_102025-O.webp", link: "https://meli.la/1udGPPw", tag: "rec", obs: "Para casal · nota 4,8" },
  { nome: "Máquina de Lavar Electrolux LED13 13 kg Cesto Inox Jet&Clean", cat: "lavar", preco: 1799, de: 0, img: F + "809744-MLA84561517212_052025-O.webp", link: "https://meli.la/1KCMt8q", tag: "rec", obs: "Família de 4 · cesto inox · nota 4,9" },
  { nome: "Máquina de Lavar Brastemp 13 kg com Ciclo Tira Manchas", cat: "lavar", preco: 2129, de: 0, img: F + "663569-MLA121898932661_112026-O.webp", link: "https://meli.la/2RyrSkh", tag: "rec", obs: "Para pele sensível · nota 4,9" },
  { nome: "Máquina de Lavar Electrolux LED17 17 kg Cesto Inox Ultra Filter", cat: "lavar", preco: 2085, de: 2599, img: F + "822374-MLA99957351319_112025-O.webp", link: "https://meli.la/16oBRX1", tag: "rec", obs: "Família grande" },
  { nome: "Lava e Seca Samsung WD11M Digital Inverter 11 kg Inox Look", cat: "lavar", preco: 4299, de: 0, img: F + "687549-MLA99986849451_112025-O.webp", link: "https://meli.la/1zdQU5Y", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Lava e Seca Midea 11 kg Slim Conectada Branca", cat: "lavar", preco: 3281, de: 3699, img: F + "998267-MLA99503507292_112025-O.webp", link: "https://meli.la/1tMRz5B", tag: "rec", obs: "Nota 4,9" },
  { nome: "Lava e Seca Midea 11 kg Titanium Slim Conectada Inverter 127 V", cat: "lavar", preco: 3589, de: 0, img: F + "990916-MLA95355386089_102025-O.webp", link: "https://meli.la/1Pk6JTp", tag: "rec", obs: "" },
  { nome: "Máquina de Lavar Electrolux 15 kg Premium Care Cesto Inox", cat: "lavar", preco: 2143, de: 2699, img: F + "904132-MLA99986926583_112025-O.webp", link: "https://meli.la/2verJbA", tag: "rec", obs: "+10 mil vendidos · nota 4,9" },
  { nome: "Máquina de Lavar Electrolux 13 kg Cesto Inox LDA13", cat: "lavar", preco: 1901, de: 2399, img: F + "634227-MLA99979901073_112025-O.webp", link: "https://meli.la/1HisXS1", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lavadora Midea Wave Agitator 13 kg Branca 127 V", cat: "lavar", preco: 1599, de: 1980, img: F + "620472-MLA99569882884_122025-O.webp", link: "https://meli.la/2Px82ca", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lava-Louças Brastemp 8 Serviços Inox BLF08BS", cat: "lavar", preco: 1867, de: 2199, img: F + "820519-MLA99529786356_122025-O.webp", link: "https://meli.la/1Mvkqz9", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Lava-Louças Electrolux 8 Serviços Inox LS08E Lava & Seca", cat: "lavar", preco: 2102, de: 3179, img: F + "888971-MLA95503120756_102025-O.webp", link: "https://meli.la/2DJfawr", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lava-Louças Electrolux 10 Serviços Inox LS10E Lava & Seca", cat: "lavar", preco: 2899, de: 0, img: F + "723686-MLA100004922283_112025-O.webp", link: "https://meli.la/2JkLrZV", tag: "rec", obs: "Nota 4,9" },

  // Ar e clima
  { nome: "Ar-condicionado Samsung WindFree AI Inverter 12.000 BTUs Frio", cat: "clima", preco: 2892, de: 0, img: F + "818229-MLA124427120957_122026-O.webp", link: "https://meli.la/2nCC1HN", tag: "rec", obs: "" },
  { nome: "Ar-condicionado Samsung WindFree AI Pro Inverter 12.000 BTUs", cat: "clima", preco: 2785, de: 2915, img: F + "793295-MLA119589322329_102026-O.webp", link: "https://meli.la/2Z5ZM3y", tag: "rec", obs: "Nota 5,0" },
  { nome: "Climatizador Ventisol Clin 16 L 5 em 1", cat: "clima", preco: 595, de: 823.92, img: F + "843341-MLA99946710327_112025-O.webp", link: "https://meli.la/2Pzz9ho", tag: "rec", obs: "5 em 1" },
  { nome: "Climatizador Midea AKAF2 com Controle Remoto", cat: "clima", preco: 552.21, de: 645, img: F + "763592-MLA100031257761_122025-O.webp", link: "https://meli.la/2BvMbBE", tag: "rec", obs: "nota 4,6" },
  { nome: "Ventilador de Coluna Ventisol Turbo 6 Pás 50 cm Preto", cat: "clima", preco: 385, de: 0, img: F + "943360-MLA100001035423_112025-O.webp", link: "https://meli.la/2hMTHM9", tag: "rec", obs: "+250 mil vendidos" },

  // Vídeos publicados: ares-condicionados, climatizadores e Mega Turbo (23/12/2026)
  { nome: "Ar-condicionado Elgin Eco Inverter III 12.000 BTUs Frio Wi-Fi", cat: "clima", preco: 2643, de: 2773, img: F + "699729-MLB119359991071_102026-O.webp", link: "https://meli.la/2x6xjJM", tag: "rec", obs: "1º lugar do vídeo · +1.000 vendidos" },
  { nome: "Ar-condicionado Gree G-Side Auto Inverter 12.000 BTUs Frio", cat: "clima", preco: 3399, de: 3529, img: F + "657591-MLA112458460255_052026-O.webp", link: "https://meli.la/2suwzRD", tag: "rec", obs: "2º lugar do vídeo · nota 4,9" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 12.000 BTUs Quente e Frio", cat: "clima", preco: 3509, de: 0, img: F + "909781-MLA99449098574_112025-O.webp", link: "https://meli.la/2uSn73y", tag: "rec", obs: "3º lugar do vídeo · nota 4,9" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 9.000 BTUs Frio", cat: "clima", preco: 2564, de: 0, img: F + "729324-MLA118352282962_102026-O.webp", link: "https://meli.la/2XsWzzf", tag: "rec", obs: "+5 mil vendidos · nota 4,9" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 9.000 BTUs Quente e Frio", cat: "clima", preco: 2636, de: 0, img: F + "811856-MLA99559677918_122025-O.webp", link: "https://meli.la/2QXbsX5", tag: "rec", obs: "+1.000 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Elgin Eco II Wi-Fi Inverter 12.000 BTUs Quente e Frio", cat: "clima", preco: 2820, de: 3267, img: F + "744244-MLA100816880566_122025-O.webp", link: "https://meli.la/1AGqjJP", tag: "rec", obs: "+5 mil vendidos · nota 4,8" },
  { nome: "Ar-condicionado Daikin Full Inverter 12.000 BTUs Frio", cat: "clima", preco: 4121, de: 4251, img: F + "984051-MLA118417438080_102026-O.webp", link: "https://meli.la/1etPjgo", tag: "rec", obs: "+1.000 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Portátil Haier 10.000 BTUs", cat: "clima", preco: 2669, de: 2799, img: F + "617452-MLA115096300220_082026-O.webp", link: "https://meli.la/1aEraUK", tag: "rec", obs: "+1.000 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Midea AI AirVolution Inverter 12.000 BTUs Frio", cat: "clima", preco: 3104, de: 0, img: F + "603534-MLA109738347844_042026-O.webp", link: "https://meli.la/29SxNij", tag: "rec", obs: "415 kWh por ano" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 12.000 BTUs Frio", cat: "clima", preco: 3069, de: 3199, img: F + "662762-MLB120150983242_112026-O.webp", link: "https://meli.la/1KhpUXu", tag: "rec", obs: "+100 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Hisense Hi-Efficiency Inverter 12.000 BTUs Frio", cat: "clima", preco: 2989, de: 0, img: F + "971084-MLA112458464029_052026-O.webp", link: "https://meli.la/12WzdAN", tag: "rec", obs: "+1.000 vendidos · nota 4,9" },
  { nome: "Ar-condicionado Agratto Zen Top Inverter 9.000 BTUs Frio", cat: "clima", preco: 2526, de: 2673, img: F + "622400-MLA112360791230_062026-O.webp", link: "https://meli.la/2zKgNdA", tag: "rec", obs: "+5 mil vendidos · nota 4,9" },
  { nome: "Ar-condicionado LG Dual Inverter AI Voice 12.000 BTUs Frio", cat: "clima", preco: 3499, de: 0, img: F + "751254-MLA111545505029_052026-O.webp", link: "https://meli.la/1fS1gMh", tag: "rec", obs: "+5 mil vendidos · nota 4,9" },
  { nome: "Ar-condicionado Elgin Eco Inverter III 9.000 BTUs", cat: "clima", preco: 1884, de: 2048, img: F + "917378-MLA115100606982_082026-O.webp", link: "https://meli.la/19p69HU", tag: "rec", obs: "Para quarto · nota 4,9" },
  { nome: "Climatizador Britânia BCL05A 5 L 4 em 1", cat: "clima", preco: 539, de: 750, img: F + "695471-MLA80274525928_112024-O.webp", link: "https://meli.la/2pCFZTH", tag: "rec", obs: "+10 mil vendidos · nota 4,6" },
  { nome: "Climatizador Philco PCL10QF 5 L Quente e Frio", cat: "clima", preco: 1034, de: 0, img: F + "689459-MLU73204720786_122023-O.webp", link: "https://meli.la/16j7P6U", tag: "rec", obs: "Esquenta no inverno · nota 4,6" },
  { nome: "Climatizador Ventisol CLIN35 Pro 35 L", cat: "clima", preco: 1568, de: 0, img: F + "739266-MLA99963019293_112025-O.webp", link: "https://meli.la/2MNCtyL", tag: "rec", obs: "+10 mil vendidos · nota 4,6" },
  { nome: "Climatizador Ventisol CLI45 Pro 2 45 L", cat: "clima", preco: 1510, de: 1699, img: F + "735497-MLA99509709008_112025-O.webp", link: "https://meli.la/2r1sb1r", tag: "rec", obs: "1º lugar do vídeo · nota 4,7" },
  { nome: "Ventilador Britânia Mega Turbo 40 Six 40 cm", cat: "clima", preco: 222.25, de: 233.95, img: F + "833692-MLU77123423824_062024-O.webp", link: "https://meli.la/2MfaxbL", tag: "rec", obs: "2 em 1 · 135 W" },

  // Vídeo 58: ventiladores (21/12/2026)
  { nome: "Ventilador de Mesa Mondial Super Power 30 cm VSP-30", cat: "clima", preco: 139.9, de: 179.55, img: F + "991408-MLA121906699333_112026-O.webp", link: "https://meli.la/2o7hb6g", tag: "rec", obs: "O mais vendido do Brasil · uso pessoal" },
  { nome: "Ventilador de Mesa Mondial Super Power 40 cm VSP-40", cat: "clima", preco: 219.9, de: 0, img: F + "834759-MLA122423264026_122026-O.webp", link: "https://meli.la/1qnRSpV", tag: "rec", obs: "Quarto de casal e sala" },
  { nome: "Ventilador de Coluna Mondial Super Power 40 cm VSP40C", cat: "clima", preco: 299.9, de: 0, img: F + "980520-MLA113442784492_072026-O.webp", link: "https://meli.la/2QBZwjw", tag: "rec", obs: "Vento na altura da cama" },
  { nome: "Ventilador de Mesa Arno Ultra Silence Force 40 cm", cat: "clima", preco: 299, de: 589.99, img: F + "742747-MLA118752263362_102026-O.webp", link: "https://meli.la/1ULAVYN", tag: "oferta", obs: "Para quem tem sono leve" },
  { nome: "Ventilador de Mesa Ventisol Turbo 6 Pás 40 cm Bronze", cat: "clima", preco: 194, de: 0, img: F + "750727-MLA84857318577_052025-O.webp", link: "https://meli.la/1skEFTq", tag: "rec", obs: "+10 mil vendidos" },
  // Vídeo 50: fuja desses 5 ventiladores (22/12/2026)
  { nome: "Ventilador de Mesa Mallory Turbo Fresh 40 cm 6 Pás", cat: "clima", preco: 202.99, de: 299, img: F + "711989-MLA99478946818_112025-O.webp", link: "https://meli.la/1E7fawK", tag: "rec", obs: "Para quem tem sono leve" },
  { nome: "Ventilador de Teto Ventisol Fênix Inverter Bivolt", cat: "clima", preco: 309, de: 0, img: F + "835996-MLA89574937848_082025-O.webp", link: "https://meli.la/1kdjxJK", tag: "rec", obs: "Controle remoto · gasta pouca luz" },
  { nome: "Ventilador de Teto Arno Ultimate Preto VX14 127/220V", cat: "clima", preco: 569.05, de: 659.99, img: F + "985493-MLA99898163787_112025-O.webp", link: "https://meli.la/2PVKkoU", tag: "oferta", obs: "Sala e quarto grande · 1,05 m" },
  { nome: "Ventilador de Teto Tron Búzios Max LED 3 Pás", cat: "clima", preco: 330, de: 600, img: F + "968244-MLA80229397485_102024-O.webp", link: "https://meli.la/1e9eF3X", tag: "rec", obs: "Silencioso · com luminária" },
  // Vídeo 138: mais vendidos do Mercado Livre (28/12/2026)
  { nome: "Ventilador de Teto Ventisol Aires Inverter 1,05 m", cat: "clima", preco: 269, de: 359.98, img: F + "802445-MLA95698063166_102025-O.webp", link: "https://meli.la/1dgHuq7", tag: "rec", obs: "1º lugar do vídeo · +100 mil vendidos" },
  { nome: "Ventilador de Mesa Arno X-Treme 7 40 cm VE70", cat: "clima", preco: 299.77, de: 0, img: F + "720983-MLA100059069891_122025-O.webp", link: "https://meli.la/135KJNy", tag: "rec", obs: "O mais forte de mesa do vídeo" },
  // Ar de janela e portátil
  { nome: "Ar-condicionado de Janela Midea 10.000 BTUs QCL108BB", cat: "clima", preco: 2422, de: 0, img: F + "675878-MLA122197229324_122026-O.webp", link: "https://meli.la/2Mi8U7m", tag: "rec", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado de Janela Consul 7.500 BTUs CCB07GB", cat: "clima", preco: 1901, de: 2002, img: F + "696022-MLA116088469869_082026-O.webp", link: "https://meli.la/2mv7pwA", tag: "rec", obs: "+1.000 vendidos · nota 4,9" },
  { nome: "Ar-condicionado de Janela Consul 10.000 BTUs CCN10GB", cat: "clima", preco: 3019, de: 3149, img: F + "996036-MLA110356285492_052026-O.webp", link: "https://meli.la/1Dv9r8N", tag: "rec", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado Portátil Haier 12.000 BTUs 127V", cat: "clima", preco: 2686, de: 2889, img: F + "873049-MLA115547319930_082026-O.webp", link: "https://meli.la/1oeXLjR", tag: "rec", obs: "Melhor custo-benefício" },
  { nome: "Ar-condicionado Portátil Midea Conectado 12.000 BTUs", cat: "clima", preco: 2935, de: 3090, img: F + "983289-MLA100005510219_122025-O.webp", link: "https://meli.la/1Kfy71E", tag: "rec", obs: "Tem 127V e 220V" },
  // No ranking dos mais vendidos do Mercado Livre em 31/12/2026
  { nome: "Ar-condicionado LG Dual Inverter IA 12.000 BTUs Frio", cat: "clima", preco: 3495, de: 4225, img: F + "938482-MLA118557342765_102026-O.webp", link: "https://meli.la/1C8q9Nj", tag: "oferta", obs: "No ranking dos mais vendidos" },
  { nome: "Ar-condicionado TCL BreezeIN AI Inverter 9.000 BTUs Frio", cat: "clima", preco: 2422, de: 0, img: F + "951526-MLA114374608155_072026-O.webp", link: "https://meli.la/2ps7iog", tag: "", obs: "No ranking dos mais vendidos" },
  { nome: "Ar-condicionado TCL BreezeIN AI Inverter 12.000 BTUs Wi-Fi", cat: "clima", preco: 2639, de: 0, img: F + "992017-MLA113004602448_072026-O.webp", link: "https://meli.la/29eAcFd", tag: "", obs: "No ranking dos mais vendidos" },
  { nome: "Ar-condicionado Samsung WindFree Connect AI 9.000 BTUs Quente e Frio", cat: "clima", preco: 2699, de: 0, img: F + "957701-MLA99370116960_112025-O.webp", link: "https://meli.la/1SgE6er", tag: "", obs: "No ranking dos mais vendidos" },
  { nome: "Ar-condicionado Samsung WindFree AI Pro Inverter 12.000 BTUs Quente e Frio", cat: "clima", preco: 2849, de: 0, img: F + "656352-MLA107588308200_032026-O.webp", link: "https://meli.la/1jyV7Vr", tag: "", obs: "No ranking dos mais vendidos" },
  { nome: "Ar-condicionado Electrolux MaxComfort Inverter 12.000 BTUs Frio", cat: "clima", preco: 2589, de: 0, img: F + "971304-MLA115855903282_092026-O.webp", link: "https://meli.la/1WbbNRp", tag: "", obs: "No ranking dos mais vendidos" },
  { nome: "Ar-condicionado Electrolux MaxComfort 9.000 BTUs Frio", cat: "clima", preco: 2479, de: 0, img: F + "910892-MLB120019606345_102026-O.webp", link: "https://meli.la/2csiBUV", tag: "", obs: "No ranking dos mais vendidos" },
  { nome: "Ar-condicionado Elgin Eco Inverter II 9.000 BTUs Quente e Frio", cat: "clima", preco: 2692, de: 2982, img: F + "873448-MLA98140273367_112025-O.webp", link: "https://meli.la/15BTsp5", tag: "oferta", obs: "No ranking dos mais vendidos" },
  { nome: "Ar-condicionado Elgin Eco Inverter II Wi-Fi 12.000 BTUs Frio", cat: "clima", preco: 2899, de: 0, img: F + "678203-MLA99988023267_112025-O.webp", link: "https://meli.la/1NZRBnd", tag: "", obs: "No ranking dos mais vendidos" },
  { nome: "Ventilador de Mesa Arno Air Force VA46 40 cm 6 Pás", cat: "clima", preco: 359, de: 0, img: F + "608332-MLA96060708914_102025-O.webp", link: "https://meli.la/1Wc5b4T", tag: "", obs: "No ranking dos mais vendidos" },
  { nome: "Ventilador de Mesa e Parede WAP Flow Turbo 50 cm 8 Pás 180 W", cat: "clima", preco: 349, de: 0, img: F + "748801-MLA114213700223_072026-O.webp", link: "https://meli.la/1r3zbur", tag: "", obs: "No ranking dos mais vendidos" },
  // Ar-condicionado de 18 e 24 mil BTUs (pedido nos comentários)
  { nome: "Ar-condicionado Philco Inverter 18.000 BTUs Frio", cat: "clima", preco: 3499, de: 0, img: F + "778515-MLA99940510711_112025-O.webp", link: "https://meli.la/1yz4p6n", tag: "", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado Samsung WindFree AI Pro Inverter 18.000 BTUs Frio", cat: "clima", preco: 3419, de: 3549, img: F + "893374-MLA119774093251_102026-O.webp", link: "https://meli.la/2Zfqv7p", tag: "oferta", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado Gree G-Top Auto Inverter 18.000 BTUs Frio", cat: "clima", preco: 4094, de: 0, img: F + "630282-MLA99447176786_112025-O.webp", link: "https://meli.la/2ZnNKAK", tag: "", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado Samsung WindFree Inverter 18.000 BTUs Frio", cat: "clima", preco: 3519, de: 3649, img: F + "753644-MLA99451198906_112025-O.webp", link: "https://meli.la/1h2hjYB", tag: "oferta", obs: "+10 mil vendidos" },
  { nome: "Ar-condicionado Elgin Eco Inverter II 18.000 BTUs Quente e Frio", cat: "clima", preco: 3819, de: 0, img: F + "791190-MLA99993163245_112025-O.webp", link: "https://meli.la/1N1rmF9", tag: "", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado LG Dual Inverter 18.000 BTUs Frio", cat: "clima", preco: 3999, de: 0, img: F + "923839-MLA117804644859_092026-O.webp", link: "https://meli.la/2HpSjFf", tag: "", obs: "" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 18.000 BTUs Frio", cat: "clima", preco: 4422, de: 4552, img: F + "600836-MLA99450552862_112025-O.webp", link: "https://meli.la/1hki7NW", tag: "oferta", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado Agratto Liv Top Inverter 24.000 BTUs Quente e Frio", cat: "clima", preco: 4709, de: 0, img: F + "888927-MLA99924432881_112025-O.webp", link: "https://meli.la/2LzW7qE", tag: "", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado TCL Inverter 24.000 BTUs Frio", cat: "clima", preco: 4588, de: 0, img: F + "717994-MLA99448805024_112025-O.webp", link: "https://meli.la/2iUAMf9", tag: "", obs: "+5 mil vendidos" },
  { nome: "Ar-condicionado Samsung Inverter 24.000 BTUs Frio", cat: "clima", preco: 4768, de: 0, img: F + "747056-MLA114716576631_072026-O.webp", link: "https://meli.la/1wNneYe", tag: "", obs: "" },
  { nome: "Ar-condicionado Elgin Eco Inverter II 24.000 BTUs Quente e Frio", cat: "clima", preco: 4829, de: 0, img: F + "787621-MLA99988281947_112025-O.webp", link: "https://meli.la/34h3UNj", tag: "", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado Midea AI Ecomaster Inverter 24.000 BTUs Frio", cat: "clima", preco: 5144, de: 0, img: F + "645652-MLA99523387698_122025-O.webp", link: "https://meli.la/1WtMj6N", tag: "", obs: "+1.000 vendidos" },
  { nome: "Ar-condicionado LG Dual Inverter AI Voice 24.000 BTUs", cat: "clima", preco: 5847, de: 5977, img: F + "675909-MLA112265921438_062026-O.webp", link: "https://meli.la/2NfUMwp", tag: "oferta", obs: "" },
  { nome: "Ar-condicionado Hisense Inverter 9.000 BTUs Frio", cat: "clima", preco: 2151, de: 0, img: F + "874615-MLA112540043901_052026-O.webp", link: "https://meli.la/1TJYQ8H", tag: "", obs: "+1.000 vendidos" },
  { nome: "Ventilador Arno Turbo Force 2 em 1 40 cm VF42", cat: "clima", preco: 359, de: 392.9, img: F + "919585-MLA99531157672_122025-O.webp", link: "https://meli.la/29KadN8", tag: "oferta", obs: "+5 mil vendidos" },
  // Cozinha
  // Vídeo 06: indução ou gás (preços de 07/12/2026)
  { nome: "Cooktop de Indução Britânia Portátil 1 Boca BCTE10A 127 V", cat: "cozinha", preco: 199.9, de: 299.9, img: F + "644175-MLA100007115903_122025-O.webp", link: "https://meli.la/2Ab5ANu", tag: "rec", obs: "Para testar a indução · nota 4,8" },
  { nome: "Cooktop de Indução Philco 4 Bocas PCT40A Touch", cat: "cozinha", preco: 1099, de: 2166, img: F + "848829-MLA101336843225_122025-O.webp", link: "https://meli.la/1g6ch3f", tag: "rec", obs: "Precisa de eletricista · nota 4,9" },
  { nome: "Cooktop a Gás Electrolux 4 Bocas Mesa de Vidro KE4GR Bivolt", cat: "cozinha", preco: 536.53, de: 619, img: F + "958953-MLA99468178484_112025-O.webp", link: "https://meli.la/17LpMRw", tag: "rec", obs: "Orçamento curto · nota 4,9" },
  { nome: "Jogo de Panelas Tramontina Solar Inox 3 Peças (serve na indução)", cat: "cozinha", preco: 535.01, de: 616.42, img: F + "660078-MLA95500981072_102025-O.webp", link: "https://meli.la/1rPsPG4", tag: "rec", obs: "Fundo triplo · nota 4,9" },
  // Vídeo 07: liquidificador até R$ 300 (preços de 07/12/2026)
  { nome: "Liquidificador Philips Walita Série 5000 RI2244 1400 W", cat: "cozinha", preco: 377.91, de: 449.9, img: F + "627428-MLA99989583243_112025-O.webp", link: "https://meli.la/27P28pU", tag: "rec", obs: "2 anos de garantia" },
  { nome: "Liquidificador Mondial Turbo Glass L-1400 GI Jarra de Vidro", cat: "cozinha", preco: 280.86, de: 376.9, img: F + "767648-MLA96073243997_102025-O.webp", link: "https://meli.la/2uHjy4N", tag: "rec", obs: "Jarra de vidro · nota 4,8" },
  { nome: "Liquidificador Philco PLQ2100PI 1200 W 3 L", cat: "cozinha", preco: 249.9, de: 0, img: F + "701458-MLA99438849166_112025-O.webp", link: "https://meli.la/1AvHyER", tag: "rec", obs: "Para família grande" },
  { nome: "Liquidificador Philips Walita Série 3000 HR2270 1000 W", cat: "cozinha", preco: 158.1, de: 219.9, img: F + "961054-MLA120247314543_102026-O.webp", link: "https://meli.la/1PCKBbs", tag: "rec", obs: "Força sem gastar muito" },
  // Vídeo 01: Air fryer BARATA sai CARO? (preços de 07/12/2026)
  { nome: "Air Fryer Philips Walita Série 1000 XL NA130 6,2 L", cat: "cozinha", preco: 439, de: 579.9, img: F + "623708-MLA99577999648_122025-O.webp", link: "https://meli.la/17zoEGR", tag: "rec", obs: "A melhor pelo dinheiro · nota 4,9" },
  { nome: "Air Fryer Mondial AFN-40 4 L 1500 W", cat: "cozinha", preco: 306.08, de: 716.9, img: F + "848991-MLA99969870569_112025-O.webp", link: "https://meli.la/1dNZoUR", tag: "rec", obs: "A mais barata que presta · nota 4,9" },
  { nome: "Air Fryer Philco 5,5 L Redstone PAF55B", cat: "cozinha", preco: 398.64, de: 420, img: F + "653432-MLA85652345293_062025-O.webp", link: "https://meli.la/3195DDj", tag: "rec", obs: "A mais fácil de limpar · nota 4,9" },
  { nome: "Air Fryer Electrolux EAF50 6,5 L (linha Rita Lobo)", cat: "cozinha", preco: 539.99, de: 570, img: F + "854038-MLA99456614898_112025-O.webp", link: "https://meli.la/1eoK7TX", tag: "rec", obs: "Família pequena · nota 4,9" },
  { nome: "Air Fryer Oven Mondial AFON-12L 2000 W", cat: "cozinha", preco: 565.78, de: 770.12, img: F + "743281-MLA98398038226_112025-O.webp", link: "https://meli.la/1QLBZxB", tag: "rec", obs: "Para família grande · espere promoção · nota 4,9" },
  { nome: "Micro-ondas Electrolux 20 L Branco MTO30", cat: "cozinha", preco: 514.44, de: 599, img: F + "787358-MLA100187065347_122025-O.webp", link: "https://meli.la/28BMvS6", tag: "rec", obs: "+100 mil vendidos · nota 4,9" },
  { nome: "Micro-ondas Mondial 1200 W MO-01-21-B", cat: "cozinha", preco: 504.3, de: 636.9, img: F + "847688-MLA99505291798_112025-O.webp", link: "https://meli.la/15Az2H2", tag: "oferta", obs: "" },
  { nome: "Micro-ondas Consul 32 L Menu Fácil Cinza Espelhado", cat: "cozinha", preco: 569.05, de: 749, img: F + "770408-MLA118809263756_102026-O.webp", link: "https://meli.la/2rgmZqx", tag: "rec", obs: "Nota 4,9" },
  { nome: "Forno Elétrico Philco 44 L Dupla Resistência PFE44P", cat: "cozinha", preco: 417.11, de: 429, img: F + "991354-MLA104760409207_012026-O.webp", link: "https://meli.la/1Ax7VFV", tag: "rec", obs: "+50 mil vendidos" },
  { nome: "Forno Elétrico Philco 50 L Dupla Resistência PFE52P", cat: "cozinha", preco: 470.74, de: 529, img: F + "604591-MLA100763517075_122025-O.webp", link: "https://meli.la/1iEWCuC", tag: "oferta", obs: "" },

  // Limpeza
  // Vídeo 04: robô aspirador até R$ 1.000 (preços de 07/12/2026)
  { nome: "Robô Aspirador Ropo Laser Slim 7,6 cm 3000 Pa 2 em 1", cat: "limpeza", preco: 999.9, de: 1799, img: F + "637770-MLA101293872380_122025-O.webp", link: "https://meli.la/11mF5BX", tag: "rec", obs: "Laser · entra embaixo do sofá" },
  { nome: "Robô Aspirador Philco PAS26P com Mop e Antiqueda", cat: "limpeza", preco: 647.05, de: 1099, img: F + "628863-MLA99488777070_112025-O.webp", link: "https://meli.la/2upkWNF", tag: "rec", obs: "Melhor custo-benefício · nota 4,8" },
  { nome: "Robô Aspirador Mondial Pratic Clean RB-12", cat: "limpeza", preco: 379.99, de: 658.9, img: F + "812925-MLA116436092723_082026-O.webp", link: "https://meli.la/2Qbe72q", tag: "rec", obs: "Para cômodo pequeno" },
  { nome: "Robô Aspirador Xiaomi S40C Branco", cat: "limpeza", preco: 989.91, de: 1099, img: F + "795942-MLA117310426121_092026-O.webp", link: "https://meli.la/1whR2HJ", tag: "rec", obs: "+10 mil vendidos · nota 4,9" },
  { nome: "Robô Aspirador Xiaomi S40 10.000 Pa", cat: "limpeza", preco: 1259, de: 1359, img: F + "907544-MLA113626006882_072026-O.webp", link: "https://meli.la/13X27Sf", tag: "rec", obs: "Nota 4,9" },
  // Vídeo 136: FUJA desses 5 robôs (preços de 26/12/2026)
  { nome: "Robô Aspirador Redroad R11 com Base que se Esvazia Sozinha", cat: "limpeza", preco: 1382, de: 1999, img: F + "632691-MLA113719283065_062026-O.webp", link: "https://meli.la/1AkMHUB", tag: "rec", obs: "Laser · base de 4 litros · nota 4,8" },
  { nome: "Robô Aspirador Tapo RV20 Max Laser 5300 Pa 8,3 cm", cat: "limpeza", preco: 1598, de: 2199, img: F + "942900-MLA100043038779_122025-O.webp", link: "https://meli.la/2huzj7M", tag: "rec", obs: "Laser · nota 4,9" },
  { nome: "Robô Aspirador Ekaza Zuno 3000 Pa Wi-Fi 7,5 cm", cat: "limpeza", preco: 789.99, de: 989.99, img: F + "891508-MLA97839854011_112025-O.webp", link: "https://meli.la/1s9T1Ye", tag: "rec", obs: "Entra embaixo de móvel baixo · nota 4,8" },
  { nome: "Robô Aspirador Philco 3 em 1 PAS23 com Mop", cat: "limpeza", preco: 312.79, de: 539.79, img: F + "688438-MLA99935266235_112025-O.webp", link: "https://meli.la/1BEtdpn", tag: "oferta", obs: "Aspira, varre e passa pano" },
  { nome: "Aspirador Vertical Sem Fio Oster Duo Clean 2 em 1", cat: "limpeza", preco: 572.08, de: 950, img: F + "664786-MLA99531167688_122025-O.webp", link: "https://meli.la/32VWmez", tag: "oferta", obs: "" },
  { nome: "Aspirador Vertical WAP Eco Rápido com LED", cat: "limpeza", preco: 530.91, de: 971.29, img: F + "686228-MLA99478894450_112025-O.webp", link: "https://meli.la/1QAWD1o", tag: "oferta", obs: "" },
  // Novos (04/12/2026)
  { nome: "Freezer Horizontal Electrolux 95 L Inverter HB100 Bivolt", cat: "geladeira", preco: 1626, de: 0, img: F + "898583-MLA110271497884_052026-O.webp", link: "https://meli.la/1QAxHRZ", tag: "rec", obs: "Inverter · gasta pouca energia" },
  { nome: "Frigobar Philco PFG50P 47 L Preto", cat: "geladeira", preco: 814.9, de: 999, img: F + "807319-MLA100072005065_122025-O.webp", link: "https://meli.la/31PLnsR", tag: "oferta", obs: "Bom para quarto ou escritório" },
  { nome: "Robô Aspirador eufy X10 Pro 4 em 1 com Estação Autolimpante 8000 Pa", cat: "limpeza", preco: 4199, de: 7999, img: F + "625657-MLA112607550881_062026-O.webp", link: "https://meli.la/2RW2XNM", tag: "oferta", obs: "Aspira, passa pano e se limpa sozinho" },
  { nome: "Aspirador de Pó Vertical Britânia BAS1295P 2 em 1 1250 W", cat: "limpeza", preco: 129.92, de: 239.89, img: F + "866250-MLA99535827666_122025-O.webp", link: "https://meli.la/2twVTmW", tag: "rec", obs: "Barato e resolve o dia a dia" },
  { nome: "Aspirador Vertical WAP Power Speed Max CI10 3 em 1 1600 W", cat: "limpeza", preco: 269, de: 0, img: F + "773776-MLA106648864819_022026-O.webp", link: "https://meli.la/1oixee8", tag: "rec", obs: "Ciclone · 3 em 1" },
  { nome: "Ventilador de Coluna Arno Essential 40 cm 6 Pás VE2C", cat: "clima", preco: 339, de: 459, img: F + "844494-MLA121473514599_112026-O.webp", link: "https://meli.la/12PjwQZ", tag: "rec", obs: "Silencioso · 6 pás" },
  { nome: "Ventilador de Coluna Arno X-Treme 7 40 cm VE7C", cat: "clima", preco: 408.02, de: 429.99, img: F + "919470-MLA95669935750_102025-O.webp", link: "https://meli.la/23wT9zr", tag: "rec", obs: "Mais vento da linha Arno" },
  { nome: "Cafeteira Espresso Oster Nova Primalatte Inox", cat: "cozinha", preco: 1399, de: 0, img: F + "833524-MLA99953407515_112025-O.webp", link: "https://meli.la/22ghSU6", tag: "rec", obs: "Faz cappuccino com 1 toque" },
  { nome: "Cafeteira Espresso Mondial Dolce Crema 20 Bar C-21-E-CNP", cat: "cozinha", preco: 539, de: 719.9, img: F + "626074-MLA107530258907_022026-O.webp", link: "https://meli.la/1haauJ7", tag: "rec", obs: "20 bar · bom custo-benefício" },
  // Mercado Livre · leva 2 (04/12/2026)
  { nome: "Secadora de Roupas Wanke Comfort 12 kg 12 Programas", cat: "lavar", preco: 1839, de: 3161, img: F + "758285-MLA91555025152_092025-O.webp", link: "https://meli.la/2pxFgmF", tag: "oferta", obs: "Seca 12 kg de uma vez" },
  { nome: "Máquina de Lavar Electrolux Efficient 12 kg LET12", cat: "lavar", preco: 1810, de: 2249, img: F + "852609-MLA116983782791_082026-O.webp", link: "https://meli.la/1eqE3EU", tag: "rec", obs: "Compacta e econômica" },
  { nome: "Lava e Seca LG VC4 14 kg Branca com IA", cat: "lavar", preco: 5178, de: 0, img: F + "615504-MLA99524335656_122025-O.webp", link: "https://meli.la/2PCHRvV", tag: "rec", obs: "Motor Direct Drive · para família grande" },
  { nome: "Geladeira Electrolux Frost Free Inverter 380 L IF41 Branca", cat: "geladeira", preco: 2659, de: 3399, img: F + "952475-MLA108569273143_032026-O.webp", link: "https://meli.la/19UzPRK", tag: "oferta", obs: "Inverter · economiza luz" },
  { nome: "Ar-condicionado LG Dual Inverter Compact AI 9.000 BTUs Frio", cat: "clima", preco: 2942, de: 3705, img: F + "915000-MLA99433689578_112025-O.webp", link: "https://meli.la/1CorrvF", tag: "rec", obs: "Ideal para quarto" },
  { nome: "Ar-condicionado LG Dual Inverter Voice AI 9.000 BTUs Frio", cat: "clima", preco: 2669, de: 3705, img: F + "876426-MLA99435057476_112025-O.webp", link: "https://meli.la/13GVYK9", tag: "oferta", obs: "Comando de voz" },
  { nome: "Liquidificador Mondial Turbo Power 550 W L-99", cat: "cozinha", preco: 119.99, de: 0, img: F + "670795-MLA118280603132_102026-O.webp", link: "https://meli.la/2Q5qohe", tag: "rec", obs: "Básico que resolve" },
  { nome: "Cooktop de Indução Midea Even Pro 4 Bocas", cat: "cozinha", preco: 1179, de: 1899, img: F + "641064-MLA99395512516_112025-O.webp", link: "https://meli.la/1M4W5Q5", tag: "oferta", obs: "4 bocas · nota 4,9" },
  { nome: "Fogão 4 Bocas Brastemp Mesa de Vidro BFO4VAE Preto", cat: "cozinha", preco: 1554, de: 1747, img: F + "942918-MLA99387089740_112025-O.webp", link: "https://meli.la/1uZCHbo", tag: "oferta", obs: "Mesa de vidro fácil de limpar" },
  { nome: "Purificador de Água Consul Painel Touch 3 Temperaturas", cat: "cozinha", preco: 589.95, de: 621, img: F + "831065-MLA96425498190_102025-O.webp", link: "https://meli.la/2PQWxFM", tag: "rec", obs: "Água gelada, natural e fria" },
  { nome: "Purificador de Água Consul Gelada e Natural CPB34AS", cat: "cozinha", preco: 519, de: 729, img: F + "965144-MLA99988278209_112025-O.webp", link: "https://meli.la/2rJNZko", tag: "rec", obs: "O purificador mais vendido" },
  // Amazon (04/12/2026) · as melhores ofertas
  // Batedeira, churrasqueira, bebedouro
  { nome: "Batedeira Planetária Philco PBP90A 900 W", cat: "cozinha", preco: 313.41, de: 329.91, img: F + "881449-MLA100029987669_122025-O.webp", link: "https://meli.la/26n4hT3", tag: "rec", obs: "Dá conta de massa pesada" },
  { nome: "Batedeira Planetária Britânia BBP900A", cat: "cozinha", preco: 382.75, de: 444.15, img: F + "937537-MLA114111696892_082026-O.webp", link: "https://meli.la/2oBtSy9", tag: "rec", obs: "" },
  { nome: "Batedeira Planetária Mondial BP-03-B", cat: "cozinha", preco: 349.29, de: 489.9, img: F + "876522-MLA99990720373_112025-O.webp", link: "https://meli.la/23G2Wcw", tag: "rec", obs: "Boa pra bolo e chantilly" },
  { nome: "Batedeira Planetária Philco PHP500 Turbo 500 W", cat: "cozinha", preco: 265.05, de: 279, img: F + "959222-MLA99415769656_112025-O.webp", link: "https://meli.la/1J6uh2K", tag: "rec", obs: "Bolo e doce de casa" },
  { nome: "Batedeira Planetária Arno Bake Easy KM10", cat: "cozinha", preco: 473, de: 699.99, img: F + "634963-MLA89745058970_082025-O.webp", link: "https://meli.la/2vzF6SL", tag: "rec", obs: "" },
  { nome: "Churrasqueira Elétrica INMA BBQ Prime", cat: "cozinha", preco: 112.63, de: 160.9, img: F + "732409-MLA99561713836_122025-O.webp", link: "https://meli.la/1z31JAq", tag: "oferta", obs: "" },
  { nome: "Churrasqueira Elétrica Elgin 42CHU2001000", cat: "cozinha", preco: 108, de: 149, img: F + "630106-MLA116242903927_082026-O.webp", link: "https://meli.la/1et5iEM", tag: "rec", obs: "+50 mil vendidos" },
  { nome: "Churrasqueira Elétrica Cadence Short Grill GRL805", cat: "cozinha", preco: 117, de: 0, img: F + "779156-MLA99980683779_112025-O.webp", link: "https://meli.la/1ajqQhP", tag: "rec", obs: "Compacta" },
  { nome: "Churrasqueira Elétrica Mondial CH-08", cat: "cozinha", preco: 185, de: 269.9, img: F + "654519-MLA109408781450_042026-O.webp", link: "https://meli.la/2CuM5sT", tag: "oferta", obs: "" },
  { nome: "Churrasqueira Elétrica Arno GPRA", cat: "cozinha", preco: 419, de: 505.06, img: F + "644438-MLA97023625163_112025-O.webp", link: "https://meli.la/259Jbob", tag: "oferta", obs: "" },
  { nome: "Air Fryer WAP Barbecue", cat: "cozinha", preco: 648.93, de: 999, img: F + "668373-MLA111751070303_052026-O.webp", link: "https://meli.la/255FaDJ", tag: "rec", obs: "Frita e faz churrasco" },
  { nome: "Bebedouro Britânia Aquaplus BBE13B", cat: "cozinha", preco: 344.03, de: 349, img: F + "998446-MLA99464080784_112025-O.webp", link: "https://meli.la/1o6SqDH", tag: "rec", obs: "" },
  { nome: "Bebedouro Philco PBE53C", cat: "cozinha", preco: 670.48, de: 720.95, img: F + "684234-MLA116071146345_082026-O.webp", link: "https://meli.la/1Lrd4df", tag: "rec", obs: "" },
  { nome: "Bebedouro Esmaltec EGC35B", cat: "cozinha", preco: 727.1, de: 929, img: F + "697870-MLA111594431067_052026-O.webp", link: "https://meli.la/1CncDuj", tag: "rec", obs: "" },
  { nome: "Bebedouro Colormaq Premium", cat: "cozinha", preco: 758.9, de: 900, img: F + "600911-MLA100082466757_122025-O.webp", link: "https://meli.la/1pKdmHX", tag: "rec", obs: "" },
];

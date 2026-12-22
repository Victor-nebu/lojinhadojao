// ============================================================
//  JÃO NA SUA CASA — lista de produtos
//  Para postar um produto novo, copie uma linha { ... } e troque:
//    nome, cat, preco, de (preço antigo, 0 se não tiver), img (foto),
//    link (seu link de afiliado meli.la), tag, obs, video (opcional)
//  tag: "rec" = Recomendação do canal | "oferta" = Oferta | "nao" = NÃO compre
//  Preços coletados no Mercado Livre em 21/12/2026.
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

// Quando sair um vídeo, adicione aqui e coloque video: "id" nos produtos dele.
// Ex.: { id: "v1", nome: "Qual geladeira comprar?", titulo: "Qual Geladeira Comprar em 2026?", url: "https://youtu.be/..." }
const VIDEOS = [];

const F = "https://http2.mlstatic.com/D_NQ_NP_";
const AZ = id => "https://m.media-amazon.com/images/I/" + id + "._AC_SL500_.jpg";
const AZL = asin => "https://www.amazon.com.br/dp/" + asin + "?tag=pcnamao-20";
const PRODUTOS = [
  // Casa e segurança
  { nome: "Câmera Wi-Fi Intelbras Mibo iMX", cat: "casa", preco: 155.9, de: 182, img: F + "712515-MLA116951756064_092026-O.webp", link: "https://meli.la/1Bhatfr", tag: "rec", obs: "" },
  { nome: "Câmera Wi-Fi TP-Link Tapo C200", cat: "casa", preco: 182.61, de: 199, img: F + "984810-MLA95712397240_102025-O.webp", link: "https://meli.la/1EUF8yJ", tag: "rec", obs: "" },
  { nome: "Câmera Externa Intelbras iM5 SC", cat: "casa", preco: 203.91, de: 314.9, img: F + "956317-MLA99482016644_112025-O.webp", link: "https://meli.la/2gQyX5S", tag: "oferta", obs: "" },
  { nome: "Câmera Externa TP-Link Tapo C500", cat: "casa", preco: 215.92, de: 299.9, img: F + "794417-MLA99985509435_112025-O.webp", link: "https://meli.la/32PR74n", tag: "oferta", obs: "" },
  { nome: "Câmera Externa Intelbras iM7 S", cat: "casa", preco: 263.03, de: 352, img: F + "741082-MLA99876823617_112025-O.webp", link: "https://meli.la/2mc3toh", tag: "rec", obs: "" },
  { nome: "Chuveiro Lorenzetti Maxi Ducha Ultra 5500 W", cat: "casa", preco: 80.68, de: 0, img: F + "741028-MLA120148149832_112026-O.webp", link: "https://meli.la/2umGhk5", tag: "rec", obs: "" },
  { nome: "Chuveiro Zagonel Optima", cat: "casa", preco: 189, de: 252, img: F + "886835-MLA115249105928_082026-O.webp", link: "https://meli.la/1j2XiWa", tag: "oferta", obs: "" },
  { nome: "Chuveiro Lorenzetti Acqua Storm Ultra", cat: "casa", preco: 415.9, de: 0, img: F + "808703-MLA99523580704_122025-O.webp", link: "https://meli.la/1Uoj8fc", tag: "rec", obs: "" },
  { nome: "Chuveiro Lorenzetti Acqua Duo Ultra", cat: "casa", preco: 657, de: 0, img: F + "706063-MLA119126062688_112026-O.webp", link: "https://meli.la/1GMpEeQ", tag: "rec", obs: "" },
  { nome: "Nobreak JBR Guard 1200 VA", cat: "casa", preco: 579.99, de: 759.9, img: F + "866427-MLA111082978626_052026-O.webp", link: "https://meli.la/1rSZQka", tag: "oferta", obs: "" },
  { nome: "Estação de Energia EcoFlow River 2", cat: "casa", preco: 1650, de: 2211.65, img: F + "941169-MLA93304329223_092025-O.webp", link: "https://meli.la/2D9bnbr", tag: "oferta", obs: "" },
  { nome: "Estação de Energia EcoFlow River 3", cat: "casa", preco: 1782, de: 2064.99, img: F + "613617-MLA99987928343_112025-O.webp", link: "https://meli.la/1detfqk", tag: "rec", obs: "" },
  { nome: "Estação de Energia Jackery Explorer 300", cat: "casa", preco: 3298.9, de: 0, img: F + "647334-MLA100041295735_122025-O.webp", link: "https://meli.la/1nJsPp9", tag: "rec", obs: "" },
  { nome: "Estação de Energia Bluetti Elite 100 V2", cat: "casa", preco: 5780, de: 0, img: F + "661920-MLA98945463817_112025-O.webp", link: "https://meli.la/2KYs4cz", tag: "rec", obs: "" },
  { nome: "Gerador a Gasolina Toyama TG3100CXR", cat: "casa", preco: 1519, de: 1846.26, img: F + "858665-MLA113771763025_062026-O.webp", link: "https://meli.la/1AUtZbV", tag: "oferta", obs: "" },
  { nome: "Gerador Inverter Toyama TG2200", cat: "casa", preco: 3104.87, de: 0, img: F + "832536-MLA99991061845_112025-O.webp", link: "https://meli.la/2Yk3fcT", tag: "rec", obs: "Mais silencioso" },
  // Lavadoras de alta pressão e aspirador
  { nome: "Lavadora de Alta Pressão Mondial LAP-04", cat: "limpeza", preco: 284.05, de: 479.9, img: F + "868061-MLA118695196900_102026-O.webp", link: "https://meli.la/2JEQGpx", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão Kärcher Prática Black", cat: "limpeza", preco: 324.81, de: 449.9, img: F + "894333-MLA115546000124_082026-O.webp", link: "https://meli.la/2sArHF2", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão Kärcher Compacta", cat: "limpeza", preco: 309, de: 550, img: F + "746691-MLA118789821329_102026-O.webp", link: "https://meli.la/32hLgZ6", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão WAP WL 1800", cat: "limpeza", preco: 301.11, de: 575, img: F + "969245-MLA99639655414_122025-O.webp", link: "https://meli.la/1KR9PYm", tag: "oferta", obs: "" },
  { nome: "Lavadora de Alta Pressão WAP WL 1820", cat: "limpeza", preco: 379.93, de: 728, img: F + "812803-MLA87439178751_072025-O.webp", link: "https://meli.la/1UQ8DCF", tag: "oferta", obs: "" },
  { nome: "Aspirador Vertical Sem Fio Electrolux Efficient ERG019 2 em 1", cat: "limpeza", preco: 436.05, de: 799, img: F + "841685-MLA99901202409_112025-O.webp", link: "https://meli.la/17wNFjv", tag: "oferta", obs: "" },
  // Geladeira
  { nome: "Geladeira Brastemp Frost Free Duplex 385 L Branca BRM46MB", cat: "geladeira", preco: 2649, de: 3049, img: F + "830395-MLA104870269405_012026-O.webp", link: "https://meli.la/1E9XsLu", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Geladeira Electrolux Frost Free Inverter 400 L Inox IF44S", cat: "geladeira", preco: 3406.10, de: 0, img: F + "786569-MLA106288211504_022026-O.webp", link: "https://meli.la/1vhC2c1", tag: "rec", obs: "A melhor da lista do canal · 25,9 kWh/mês" },
  { nome: "Geladeira Brastemp Frost Free Duplex 415 L Branca BRM52MB", cat: "geladeira", preco: 2899, de: 3349, img: F + "960830-MLA106047689844_022026-O.webp", link: "https://meli.la/1gTMXRG", tag: "oferta", obs: "Inverter · mais espaço que a BRM46" },
  { nome: "Geladeira Consul Frost Free Duplex 455 L Branca CRM53MB", cat: "geladeira", preco: 2999, de: 3499, img: F + "873031-MLA99430059608_112025-O.webp", link: "https://meli.la/17zwEBZ", tag: "oferta", obs: "Mais litros por real · nota 4,8" },
  { nome: "Geladeira Electrolux Frost Free 431 L Inox Bivolt (ES40S)", cat: "geladeira", preco: 4869, de: 6879, img: F + "964067-MLA108363449011_032026-O.webp", link: "https://meli.la/2hdgc7W", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Geladeira LG Smart Frost Free Inverter Inverse 451 L Inox Look", cat: "geladeira", preco: 3799, de: 4444, img: F + "962497-MLA99453195020_112025-O.webp", link: "https://meli.la/1BoS49K", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Geladeira Midea Frost Free Duplex Inverter 491 L Inox", cat: "geladeira", preco: 3172, de: 5289, img: F + "813958-MLA99988194159_112025-O.webp", link: "https://meli.la/2fD1u3g", tag: "oferta", obs: "" },
  { nome: "Geladeira Midea Side by Side Inverter 442 L Inox", cat: "geladeira", preco: 4561, de: 0, img: F + "658005-MLA99970597925_112025-O.webp", link: "https://meli.la/2Cn5tCL", tag: "rec", obs: "Nota 4,8" },

  // Lavar e secar
  // Vídeo 05: NÃO COMPRE máquina de lavar (preços de 07/12/2026)
  { nome: "Máquina de Lavar Electrolux LES11 Essencial Care 11 kg", cat: "lavar", preco: 1549, de: 0, img: F + "748014-MLA94813914874_102025-O.webp", link: "https://meli.la/1WhJR3z", tag: "rec", obs: "Para casal · nota 4,8" },
  { nome: "Máquina de Lavar Electrolux LED13 13 kg Cesto Inox Jet&Clean", cat: "lavar", preco: 1799, de: 0, img: F + "809744-MLA84561517212_052025-O.webp", link: "https://meli.la/1jvk2fn", tag: "rec", obs: "Família de 4 · cesto inox · nota 4,9" },
  { nome: "Máquina de Lavar Brastemp 13 kg com Ciclo Tira Manchas", cat: "lavar", preco: 1799, de: 0, img: F + "663569-MLA121898932661_112026-O.webp", link: "https://meli.la/1Z1mGMm", tag: "rec", obs: "Para pele sensível · nota 4,9" },
  { nome: "Máquina de Lavar Electrolux LED17 17 kg Cesto Inox Ultra Filter", cat: "lavar", preco: 2085, de: 2599, img: F + "822374-MLA99957351319_112025-O.webp", link: "https://meli.la/275zbox", tag: "rec", obs: "Família grande" },
  { nome: "Lava e Seca Samsung WD11M Digital Inverter 11 kg Inox Look", cat: "lavar", preco: 3619, de: 0, img: F + "687549-MLA99986849451_112025-O.webp", link: "https://meli.la/2kdi6BE", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Lava e Seca Midea 11 kg Slim Conectada Branca", cat: "lavar", preco: 3369, de: 4676, img: F + "998267-MLA99503507292_112025-O.webp", link: "https://meli.la/165eQcs", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lava e Seca Midea 11 kg Titanium Slim Conectada Inverter 127 V", cat: "lavar", preco: 3589, de: 0, img: F + "990916-MLA95355386089_102025-O.webp", link: "https://meli.la/27gh6wG", tag: "rec", obs: "" },
  { nome: "Máquina de Lavar Electrolux 15 kg Premium Care Cesto Inox", cat: "lavar", preco: 1939, de: 2699, img: F + "904132-MLA99986926583_112025-O.webp", link: "https://meli.la/26f5cCy", tag: "rec", obs: "+10 mil vendidos · nota 4,9" },
  { nome: "Máquina de Lavar Electrolux 13 kg Cesto Inox LDA13", cat: "lavar", preco: 1709, de: 2789, img: F + "634227-MLA99979901073_112025-O.webp", link: "https://meli.la/1pCkhsB", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lavadora Midea Wave Agitator 13 kg Branca 127 V", cat: "lavar", preco: 1475, de: 2489, img: F + "620472-MLA99569882884_122025-O.webp", link: "https://meli.la/2Px82ca", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lava-Louças Brastemp 8 Serviços Inox BLF08BS", cat: "lavar", preco: 1664, de: 3500, img: F + "820519-MLA99529786356_122025-O.webp", link: "https://meli.la/1qGmMPY", tag: "rec", obs: "+10 mil vendidos · nota 4,8" },
  { nome: "Lava-Louças Electrolux 8 Serviços Inox LS08E Lava & Seca", cat: "lavar", preco: 2279.9, de: 3189, img: F + "888971-MLA95503120756_102025-O.webp", link: "https://meli.la/1tibhnw", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Lava-Louças Electrolux 10 Serviços Inox LS10E Lava & Seca", cat: "lavar", preco: 3199, de: 0, img: F + "723686-MLA100004922283_112025-O.webp", link: "https://meli.la/1FHdUDv", tag: "rec", obs: "Nota 4,9" },

  // Ar e clima
  { nome: "Ar-condicionado Samsung WindFree AI Inverter 12.000 BTUs Frio", cat: "clima", preco: 2917, de: 3950, img: F + "848672-MLA99995662549_112025-O.webp", link: "https://meli.la/29B4Bsh", tag: "rec", obs: "+50 mil vendidos · nota 4,9" },
  { nome: "Ar-condicionado Elgin Eco Inverter II Wi-Fi 12.000 BTUs", cat: "clima", preco: 2315, de: 2490, img: F + "622513-MLA99521778628_122025-O.webp", link: "https://meli.la/2V6ahgM", tag: "oferta", obs: "O mais barato dos bons" },
  { nome: "Ar-condicionado Samsung WindFree AI Pro Inverter 12.000 BTUs", cat: "clima", preco: 2468, de: 0, img: F + "793295-MLA119589322329_102026-O.webp", link: "https://meli.la/1DDsnix", tag: "rec", obs: "Nota 5,0" },
  { nome: "Climatizador Ventisol Clin 16 L 5 em 1", cat: "clima", preco: 562.6, de: 1299, img: F + "843341-MLA99946710327_112025-O.webp", link: "https://meli.la/2NEyu3E", tag: "oferta", obs: "+50 mil vendidos" },
  { nome: "Climatizador WAP Air Fresh 4 em 1 Torre 127 V", cat: "clima", preco: 531.12, de: 629, img: F + "878415-MLA96100900769_102025-O.webp", link: "https://meli.la/1EgNM7R", tag: "oferta", obs: "Nota 4,8" },
  { nome: "Climatizador Midea AKAF2 com Controle Remoto", cat: "clima", preco: 588.73, de: 654.15, img: F + "671917-MLA99442019644_112025-O.webp", link: "https://meli.la/1ZFThET", tag: "oferta", obs: "" },
  { nome: "Ventilador de Coluna Ventisol Turbo 6 Pás 50 cm Preto", cat: "clima", preco: 272, de: 390, img: F + "943360-MLA100001035423_112025-O.webp", link: "https://meli.la/2YXE1mt", tag: "rec", obs: "+50 mil vendidos" },
  { nome: "Ventilador de Coluna Turbo 6 Pás 50 cm Preto", cat: "clima", preco: 279, de: 0, img: F + "698391-MLA95694772172_102025-O.webp", link: "https://meli.la/2pzp9mb", tag: "rec", obs: "+50 mil vendidos" },
  { nome: "Ventilador de Coluna Ventisol Turbo 6 Pás 40 cm", cat: "clima", preco: 248.8, de: 0, img: F + "953439-MLA99450372734_112025-O.webp", link: "https://meli.la/1yXHEJB", tag: "rec", obs: "" },

  // Vídeo 58: ventiladores (21/12/2026)
  { nome: "Ventilador de Mesa Mondial Super Power 30 cm VSP-30", cat: "clima", preco: 139.9, de: 161.76, img: F + "991408-MLA121906699333_112026-O.webp", link: "https://meli.la/2t4n8BC", tag: "rec", obs: "O mais vendido do Brasil · uso pessoal" },
  { nome: "Ventilador de Mesa Mondial Super Power 40 cm VSP-40", cat: "clima", preco: 212.3, de: 0, img: F + "834759-MLA122423264026_122026-O.webp", link: "https://meli.la/2X2G4Dv", tag: "rec", obs: "Quarto de casal e sala" },
  { nome: "Ventilador de Coluna Mondial Super Power 40 cm VSP40C", cat: "clima", preco: 227.9, de: 239.9, img: F + "911216-MLA114704223805_072026-O.webp", link: "https://meli.la/29dBpFJ", tag: "rec", obs: "Vento na altura da cama" },
  { nome: "Ventilador de Mesa Arno Ultra Silence Force 40 cm", cat: "clima", preco: 299, de: 589.99, img: F + "648907-MLA118752389118_102026-O.webp", link: "https://meli.la/1WLtiJ6", tag: "rec", obs: "Para quem tem sono leve" },
  { nome: "Ventilador de Mesa Ventisol Turbo 6 Pás 40 cm Bronze", cat: "clima", preco: 177.48, de: 305.7, img: F + "723808-MLA99509708642_112025-O.webp", link: "https://meli.la/2jaSEkq", tag: "oferta", obs: "+10 mil vendidos" },
  // Vídeo 50: fuja desses 5 ventiladores (22/12/2026)
  { nome: "Ventilador de Mesa Mallory Turbo Fresh 40 cm 6 Pás", cat: "clima", preco: 204.77, de: 0, img: F + "711989-MLA99478946818_112025-O.webp", link: "https://meli.la/23UedF3", tag: "rec", obs: "Para quem tem sono leve" },
  { nome: "Ventilador Arno Turbo Force 2 em 1 40 cm VF42", cat: "clima", preco: 279, de: 312, img: F + "944440-MLA99477884256_112025-O.webp", link: "https://meli.la/2MLxRg9", tag: "oferta", obs: "Mesa e parede · +50 mil vendidos" },
  { nome: "Ventilador de Teto Ventisol Fênix Inverter Bivolt", cat: "clima", preco: 307.9, de: 0, img: F + "835996-MLA89574937848_082025-O.webp", link: "https://meli.la/14BFJES", tag: "rec", obs: "Controle remoto · gasta pouca luz" },
  { nome: "Ventilador de Teto Arno Ultimate VX13 Bivolt", cat: "clima", preco: 669, de: 1399, img: F + "988669-MLA95637478534_102025-O.webp", link: "https://meli.la/2HQoUxU", tag: "oferta", obs: "Sala e quarto grande · 6 velocidades" },
  { nome: "Ventilador de Teto Tron Búzios Max LED 3 Pás", cat: "clima", preco: 318.4, de: 359.9, img: F + "968244-MLA80229397485_102024-O.webp", link: "https://meli.la/2UtpMS8", tag: "rec", obs: "Silencioso · com luminária" },
  // Ar de janela e portátil
  { nome: "Ar-condicionado de Janela Orion Nexy 10.000 BTUs", cat: "clima", preco: 1819.99, de: 2499.9, img: F + "904554-MLA123120284293_122026-O.webp", link: "https://meli.la/2YYzr4X", tag: "oferta", obs: "" },
  { nome: "Ar-condicionado de Janela Midea 10.000 BTUs QCL108BB", cat: "clima", preco: 2422, de: 0, img: F + "675878-MLA122197229324_122026-O.webp", link: "https://meli.la/2jA2E9Q", tag: "rec", obs: "" },
  { nome: "Ar-condicionado de Janela Consul 7.500 BTUs CCB07GB", cat: "clima", preco: 2002, de: 0, img: F + "744854-MLA122301302785_112026-O.webp", link: "https://meli.la/26gAL2h", tag: "rec", obs: "" },
  { nome: "Ar-condicionado de Janela Consul 10.000 BTUs CCN10GB", cat: "clima", preco: 2199, de: 0, img: F + "996036-MLA110356285492_052026-O.webp", link: "https://meli.la/1tjtRFq", tag: "rec", obs: "" },
  { nome: "Ar-condicionado Portátil Gallant 10.000 BTUs", cat: "clima", preco: 1999, de: 0, img: F + "647675-MLA99908701974_122025-O.webp", link: "https://meli.la/1drRZFm", tag: "rec", obs: "Quarto pequeno · o mais barato" },
  { nome: "Ar-condicionado Portátil Haier 12.000 BTUs", cat: "clima", preco: 2249, de: 0, img: F + "761893-MLA110083722078_042026-O.webp", link: "https://meli.la/19RmX2D", tag: "rec", obs: "Melhor custo-benefício" },
  { nome: "Ar-condicionado Portátil Springer Midea 12.000 BTUs", cat: "clima", preco: 3199, de: 0, img: F + "714444-MLA99508300712_112025-O.webp", link: "https://meli.la/2n1yHeP", tag: "rec", obs: "Assistência fácil" },
  { nome: "Ar-condicionado Portátil EOS Inverter 14.000 BTUs", cat: "clima", preco: 4000.93, de: 0, img: F + "852440-MLA96895315648_112025-O.webp", link: "https://meli.la/1Y7QBiY", tag: "rec", obs: "Inverter · quente e frio" },
  // Cozinha
  // Vídeo 06: indução ou gás (preços de 07/12/2026)
  { nome: "Cooktop de Indução Britânia Portátil 1 Boca BCTE10A 127 V", cat: "cozinha", preco: 199.9, de: 299.9, img: F + "644175-MLA100007115903_122025-O.webp", link: "https://meli.la/1cptXHo", tag: "rec", obs: "Para testar a indução · nota 4,8" },
  { nome: "Cooktop de Indução Philco 4 Bocas PCT40A Touch", cat: "cozinha", preco: 1044, de: 2166, img: F + "848829-MLA101336843225_122025-O.webp", link: "https://meli.la/1UMGhsv", tag: "rec", obs: "Precisa de eletricista · nota 4,9" },
  { nome: "Cooktop a Gás Electrolux 4 Bocas Mesa de Vidro KE4GR Bivolt", cat: "cozinha", preco: 486.2, de: 0, img: F + "958953-MLA99468178484_112025-O.webp", link: "https://meli.la/1pgbifA", tag: "rec", obs: "Orçamento curto · nota 4,9" },
  { nome: "Jogo de Panelas Tramontina Solar Inox 3 Peças (serve na indução)", cat: "cozinha", preco: 535.01, de: 616.42, img: F + "660078-MLA95500981072_102025-O.webp", link: "https://meli.la/1LgaGjs", tag: "rec", obs: "Fundo triplo · nota 4,9" },
  // Vídeo 07: liquidificador até R$ 300 (preços de 07/12/2026)
  { nome: "Liquidificador Philips Walita Série 5000 RI2244 1400 W", cat: "cozinha", preco: 275.4, de: 499.9, img: F + "627428-MLA99989583243_112025-O.webp", link: "https://meli.la/12oLpfG", tag: "rec", obs: "O melhor até R$ 300 · 2 anos de garantia" },
  { nome: "Liquidificador Mondial Turbo Glass L-1400 GI Jarra de Vidro", cat: "cozinha", preco: 280.83, de: 376.9, img: F + "767648-MLA96073243997_102025-O.webp", link: "https://meli.la/33VCNSM", tag: "rec", obs: "Jarra de vidro · nota 4,8" },
  { nome: "Liquidificador Philco PLQ2100PI 1200 W 3 L", cat: "cozinha", preco: 168.63, de: 0, img: F + "701458-MLA99438849166_112025-O.webp", link: "https://meli.la/2PkrqKx", tag: "rec", obs: "Para família grande" },
  { nome: "Liquidificador Philips Walita Série 3000 HR2270 1000 W", cat: "cozinha", preco: 124, de: 197.57, img: F + "961054-MLA120247314543_102026-O.webp", link: "https://meli.la/31LK8Rw", tag: "rec", obs: "Força sem gastar muito" },
  // Vídeo 01: Air fryer BARATA sai CARO? (preços de 07/12/2026)
  { nome: "Air Fryer Philips Walita Série 1000 XL NA130 6,2 L", cat: "cozinha", preco: 349, de: 579.9, img: F + "623708-MLA99577999648_122025-O.webp", link: "https://meli.la/2Gg1xFK", tag: "rec", obs: "A melhor pelo dinheiro · nota 4,9" },
  { nome: "Air Fryer Mondial AFN-40 4 L 1500 W", cat: "cozinha", preco: 242.91, de: 716.9, img: F + "866262-MLA99776946004_122025-O.webp", link: "https://meli.la/15pRpY6", tag: "rec", obs: "A mais barata que presta · nota 4,9" },
  { nome: "Air Fryer Philco 5,5 L Redstone PAF55B", cat: "cozinha", preco: 398.64, de: 420, img: F + "653432-MLA85652345293_062025-O.webp", link: "https://meli.la/2kM9QyM", tag: "rec", obs: "A mais fácil de limpar · nota 4,9" },
  { nome: "Air Fryer Electrolux EAF50 6,5 L (linha Rita Lobo)", cat: "cozinha", preco: 379.9, de: 0, img: F + "854038-MLA99456614898_112025-O.webp", link: "https://meli.la/2FfRhCB", tag: "rec", obs: "Família pequena · nota 4,9" },
  { nome: "Air Fryer Oven Mondial AFON-12L 2000 W", cat: "cozinha", preco: 565.78, de: 770.12, img: F + "743281-MLA98398038226_112025-O.webp", link: "https://meli.la/2o7kT3b", tag: "rec", obs: "Para família grande · espere promoção · nota 4,9" },
  { nome: "Air Fryer Mondial 4 L 1500 W AFN-40-B", cat: "cozinha", preco: 242.91, de: 716.9, img: F + "775407-MLA99776749612_122025-O.webp", link: "https://meli.la/26voAJN", tag: "rec", obs: "+250 mil vendidos · nota 4,9" },
  { nome: "Air Fryer Oven Mondial 12 L AFON-12L-BG", cat: "cozinha", preco: 469.9, de: 899, img: F + "900387-MLA109507200694_042026-O.webp", link: "https://meli.la/2gs1Zcw", tag: "oferta", obs: "+100 mil vendidos" },
  { nome: "Air Fryer Quad Fry 4,2 L 1400 W", cat: "cozinha", preco: 199, de: 299, img: F + "831652-MLA119453464213_102026-O.webp", link: "https://meli.la/1aw65Dt", tag: "oferta", obs: "A mais barata bem avaliada" },
  { nome: "Micro-ondas Electrolux 20 L Branco MTO30", cat: "cozinha", preco: 513.13, de: 599, img: F + "787358-MLA100187065347_122025-O.webp", link: "https://meli.la/1yZ4Xn7", tag: "rec", obs: "+100 mil vendidos · nota 4,9" },
  { nome: "Micro-ondas Mondial 1200 W MO-01-21-B", cat: "cozinha", preco: 471.82, de: 636.9, img: F + "847688-MLA99505291798_112025-O.webp", link: "https://meli.la/1SqP2DB", tag: "oferta", obs: "" },
  { nome: "Micro-ondas Consul 32 L Menu Fácil Cinza Espelhado", cat: "cozinha", preco: 557.67, de: 749, img: F + "770408-MLA118809263756_102026-O.webp", link: "https://meli.la/2BDF2e4", tag: "rec", obs: "Nota 4,9" },
  { nome: "Forno Elétrico Philco 44 L Dupla Resistência PFE44P", cat: "cozinha", preco: 399, de: 420, img: F + "991354-MLA104760409207_012026-O.webp", link: "https://meli.la/2jNNdKZ", tag: "rec", obs: "+50 mil vendidos" },
  { nome: "Forno Elétrico Philco 50 L Dupla Resistência PFE52P", cat: "cozinha", preco: 443.92, de: 529, img: F + "992228-MLA99495565436_112025-O.webp", link: "https://meli.la/1mJPMi8", tag: "oferta", obs: "" },
  { nome: "Forno Elétrico Britânia 44 L Dupla Resistência BFE44P 127 V", cat: "cozinha", preco: 399, de: 0, img: F + "692583-MLA100276103564_122025-O.webp", link: "https://meli.la/2fcCwmK", tag: "rec", obs: "" },

  // Limpeza
  // Vídeo 04: robô aspirador até R$ 1.000 (preços de 07/12/2026)
  { nome: "Robô Aspirador Ropo Laser Slim 7,6 cm 3000 Pa 2 em 1", cat: "limpeza", preco: 901, de: 1799, img: F + "637770-MLA101293872380_122025-O.webp", link: "https://meli.la/1TYNS3u", tag: "rec", obs: "Laser até R$ 1.000 · entra embaixo do sofá" },
  { nome: "Robô Aspirador Philco PAS26P com Mop e Antiqueda", cat: "limpeza", preco: 560, de: 0, img: F + "628863-MLA99488777070_112025-O.webp", link: "https://meli.la/2qrW44K", tag: "rec", obs: "Melhor custo-benefício · nota 4,8" },
  { nome: "Robô Aspirador Positivo PRA90 3 em 1 Wi-Fi", cat: "limpeza", preco: 280.8, de: 934.29, img: F + "908675-MLA122564004921_112026-O.webp", link: "https://meli.la/1G4UVYd", tag: "rec", obs: "Wi-Fi e Alexa · nota 4,7" },
  { nome: "Robô Aspirador Mondial Pratic Clean RB-12", cat: "limpeza", preco: 379.9, de: 599.9, img: F + "812925-MLA116436092723_082026-O.webp", link: "https://meli.la/11D9b59", tag: "rec", obs: "Para cômodo pequeno" },
  { nome: "Robô Aspirador Xiaomi S40C Branco", cat: "limpeza", preco: 995, de: 0, img: F + "795942-MLA117310426121_092026-O.webp", link: "https://meli.la/2sSo8t4", tag: "rec", obs: "+10 mil vendidos · nota 4,9" },
  { nome: "Robô Aspirador Xiaomi S40 10.000 Pa", cat: "limpeza", preco: 1309, de: 1439, img: F + "907544-MLA113626006882_072026-O.webp", link: "https://meli.la/1XjZA6r", tag: "oferta", obs: "Nota 4,9" },
  { nome: "Robô Aspirador Philco 3 em 1 PAS23 com Mop", cat: "limpeza", preco: 377.31, de: 539.79, img: F + "688438-MLA99935266235_112025-O.webp", link: "https://meli.la/2zR59nf", tag: "oferta", obs: "O mais barato" },
  { nome: "Aspirador Vertical Sem Fio Oster Duo Clean 2 em 1", cat: "limpeza", preco: 639.9, de: 729.9, img: F + "664786-MLA99531167688_122025-O.webp", link: "https://meli.la/1JmWNS9", tag: "oferta", obs: "" },
  { nome: "Aspirador Vertical WAP Eco Rápido com LED", cat: "limpeza", preco: 539, de: 1120, img: F + "686228-MLA99478894450_112025-O.webp", link: "https://meli.la/29kzZSR", tag: "oferta", obs: "" },
  // Novos (04/12/2026)
  { nome: "Freezer Horizontal Electrolux 95 L Inverter HB100 Bivolt", cat: "geladeira", preco: 1299, de: 0, img: F + "898583-MLA110271497884_052026-O.webp", link: "https://meli.la/1QAxHRZ", tag: "rec", obs: "Inverter · gasta pouca energia" },
  { nome: "Frigobar Philco PFG50P 47 L Preto", cat: "geladeira", preco: 759.9, de: 999, img: F + "807319-MLA100072005065_122025-O.webp", link: "https://meli.la/2GFwjWP", tag: "oferta", obs: "Bom para quarto ou escritório" },
  { nome: "Frigobar HQ BC-52 52 L Branco", cat: "geladeira", preco: 774.24, de: 0, img: F + "936198-MLA100647249933_122025-O.webp", link: "https://meli.la/2Tk9sbd", tag: "rec", obs: "O mais barato da lista" },
  { nome: "Robô Aspirador eufy X10 Pro 4 em 1 com Estação Autolimpante 8000 Pa", cat: "limpeza", preco: 4629, de: 7999, img: F + "625657-MLA112607550881_062026-O.webp", link: "https://meli.la/2PCH3M5", tag: "oferta", obs: "Aspira, passa pano e se limpa sozinho" },
  { nome: "Robô Aspirador e Passa Pano eufy C20 Autolimpante 7000 Pa", cat: "limpeza", preco: 3299, de: 5999, img: F + "650710-MLA107154824523_022026-O.webp", link: "https://meli.la/1c2ZcRB", tag: "oferta", obs: "Mapeamento a laser · ideal para pets" },
  { nome: "Aspirador de Pó Vertical Britânia BAS1295P 2 em 1 1250 W", cat: "limpeza", preco: 144.9, de: 234.29, img: F + "866250-MLA99535827666_122025-O.webp", link: "https://meli.la/2mu1Ftc", tag: "rec", obs: "Barato e resolve o dia a dia" },
  { nome: "Aspirador Vertical WAP Power Speed Max CI10 3 em 1 1600 W", cat: "limpeza", preco: 229.9, de: 359.9, img: F + "773776-MLA106648864819_022026-O.webp", link: "https://meli.la/1r48BGs", tag: "oferta", obs: "Ciclone · 3 em 1" },
  { nome: "Ventilador de Coluna Arno Essential 40 cm 6 Pás VE2C", cat: "clima", preco: 309.9, de: 0, img: F + "844494-MLA121473514599_112026-O.webp", link: "https://meli.la/2UYefWq", tag: "rec", obs: "Silencioso · 6 pás" },
  { nome: "Ventilador de Coluna Arno X-Treme 7 40 cm VE7C", cat: "clima", preco: 408.02, de: 429.99, img: F + "919470-MLA95669935750_102025-O.webp", link: "https://meli.la/2kpp1ky", tag: "rec", obs: "Mais vento da linha Arno" },
  { nome: "Cafeteira Espresso Oster Nova Primalatte Inox", cat: "cozinha", preco: 719.1, de: 799, img: F + "693936-MLA99460834212_112025-O.webp", link: "https://meli.la/15R1Mxa", tag: "rec", obs: "Faz cappuccino com 1 toque" },
  { nome: "Cafeteira Espresso Mondial Dolce Crema 20 Bar C-21-E-CNP", cat: "cozinha", preco: 599.99, de: 799.99, img: F + "626074-MLA107530258907_022026-O.webp", link: "https://meli.la/25zpaTy", tag: "oferta", obs: "20 bar · bom custo-benefício" },
  // Mercado Livre · leva 2 (04/12/2026)
  { nome: "Secadora de Roupas Wanke Comfort 12 kg 12 Programas", cat: "lavar", preco: 1949, de: 3161, img: F + "758285-MLA91555025152_092025-O.webp", link: "https://meli.la/28VvYzQ", tag: "oferta", obs: "Seca 12 kg de uma vez" },
  { nome: "Máquina de Lavar Electrolux Efficient 12 kg LET12", cat: "lavar", preco: 1720, de: 2249, img: F + "852609-MLA116983782791_082026-O.webp", link: "https://meli.la/18wa79W", tag: "rec", obs: "Compacta e econômica" },
  { nome: "Lava e Seca LG VC4 14 kg Branca com IA", cat: "lavar", preco: 5178, de: 0, img: F + "615504-MLA99524335656_122025-O.webp", link: "https://meli.la/2CHDxdL", tag: "rec", obs: "Motor Direct Drive · para família grande" },
  { nome: "Geladeira Electrolux Frost Free Inverter 380 L IF41 Branca", cat: "geladeira", preco: 2253.73, de: 3399, img: F + "952475-MLA108569273143_032026-O.webp", link: "https://meli.la/1sJ61gm", tag: "oferta", obs: "Inverter · economiza luz" },
  { nome: "Geladeira Brastemp Frost Free Duplex 385 L Inox BRM46MK", cat: "geladeira", preco: 2899, de: 3199, img: F + "649286-MLA104374120634_012026-O.webp", link: "https://meli.la/336NqA5", tag: "oferta", obs: "Versão inox da mais vendida" },
  { nome: "Adega Brastemp 12 Garrafas Painel Touch BZC12BE", cat: "geladeira", preco: 901.55, de: 949, img: F + "788229-MLA99948839567_112025-O.webp", link: "https://meli.la/2epSNUJ", tag: "oferta", obs: "Painel touch" },
  { nome: "Ar-condicionado LG Dual Inverter Compact AI 9.000 BTUs Frio", cat: "clima", preco: 2730, de: 3705, img: F + "915000-MLA99433689578_112025-O.webp", link: "https://meli.la/29nvoCC", tag: "rec", obs: "Ideal para quarto" },
  { nome: "Ar-condicionado LG Dual Inverter Voice AI 9.000 BTUs Frio", cat: "clima", preco: 2730, de: 3705, img: F + "876426-MLA99435057476_112025-O.webp", link: "https://meli.la/1wgCLM9", tag: "oferta", obs: "Comando de voz" },
  { nome: "Ar-condicionado Portátil Hisense 12.000 BTUs Wi-Fi", cat: "clima", preco: 2169.99, de: 3599, img: F + "711674-MLA99585997938_122025-O.webp", link: "https://meli.la/1bb3Ry8", tag: "oferta", obs: "Sem obra · muda de cômodo" },
  { nome: "Aquecedor Elétrico Kian 2 em 1 1800 W AQ100", cat: "clima", preco: 55.07, de: 135, img: F + "657629-MLA112943541875_062026-O.webp", link: "https://meli.la/12nkskQ", tag: "oferta", obs: "Aquece e ventila" },
  { nome: "Aquecedor Termoventilador Kookin KNA1500 1500 W", cat: "clima", preco: 84.32, de: 119, img: F + "686146-MLA113035879827_062026-O.webp", link: "https://meli.la/1Mqm9Bf", tag: "rec", obs: "Desliga sozinho se tombar" },
  { nome: "Desumidificador Komeco Antimofo KDP 250", cat: "clima", preco: 248.39, de: 399, img: F + "639891-MLA99454639540_112025-O.webp", link: "https://meli.la/1jeE7ET", tag: "rec", obs: "Acaba com o mofo do armário" },
  { nome: "Liquidificador Philco PLQ14A 1300 W 2,7 L", cat: "cozinha", preco: 141.9, de: 214.14, img: F + "751052-MLA110007392285_042026-O.webp", link: "https://meli.la/2eVQeUr", tag: "rec", obs: "Potente e barato" },
  { nome: "Liquidificador Mondial Turbo Power 550 W L-99", cat: "cozinha", preco: 100.64, de: 172.9, img: F + "670795-MLA118280603132_102026-O.webp", link: "https://meli.la/1TkZpsV", tag: "oferta", obs: "Básico que resolve" },
  { nome: "Panela Elétrica de Arroz Dako 4 L 10 Xícaras", cat: "cozinha", preco: 191.02, de: 278, img: F + "827947-MLA91559019150_092025-O.webp", link: "https://meli.la/1qWDAjz", tag: "oferta", obs: "Arroz soltinho sem vigiar" },
  { nome: "Panela Elétrica de Arroz Mondial 700 W PE-42-10X", cat: "cozinha", preco: 251.56, de: 366.9, img: F + "696825-MLA99507479294_112025-O.webp", link: "https://meli.la/1fd6X6T", tag: "oferta", obs: "10 xícaras" },
  { nome: "Cooktop de Indução Midea Even Pro 4 Bocas", cat: "cozinha", preco: 1088, de: 1899, img: F + "641064-MLA99395512516_112025-O.webp", link: "https://meli.la/2rfmbFf", tag: "oferta", obs: "Quase metade do preço" },
  { nome: "Fogão 4 Bocas Brastemp Mesa de Vidro BFO4VAE Preto", cat: "cozinha", preco: 1440, de: 1819, img: F + "942918-MLA99387089740_112025-O.webp", link: "https://meli.la/1uZCHbo", tag: "oferta", obs: "Mesa de vidro fácil de limpar" },
  { nome: "Sanduicheira Elétrica Midea Inox", cat: "cozinha", preco: 199, de: 0, img: F + "713134-MLA116546196071_082026-O.webp", link: "https://meli.la/26ZMaoL", tag: "rec", obs: "Bonita e barata" },
  { nome: "Purificador de Água Consul Painel Touch 3 Temperaturas", cat: "cozinha", preco: 699.9, de: 859.9, img: F + "831065-MLA96425498190_102025-O.webp", link: "https://meli.la/2wDLr8F", tag: "rec", obs: "Água gelada, natural e fria" },
  { nome: "Purificador de Água Consul Gelada e Natural CPB34AS", cat: "cozinha", preco: 519, de: 729, img: F + "965144-MLA99988278209_112025-O.webp", link: "https://meli.la/1V57n6M", tag: "oferta", obs: "O purificador mais vendido" },
  { nome: "Ferro de Passar a Vapor Electrolux Efficient ESI11", cat: "limpeza", preco: 109.9, de: 151.07, img: F + "926837-MLA99450924966_112025-O.webp", link: "https://meli.la/2co6Yis", tag: "rec", obs: "Vapor vertical" },
  { nome: "Ferro de Passar a Vapor Oster Aeroceramic", cat: "limpeza", preco: 130, de: 319.99, img: F + "823046-MLA106225144092_022026-O.webp", link: "https://meli.la/2anXDPD", tag: "oferta", obs: "Base cerâmica desliza fácil" },
  // Amazon (04/12/2026) · as melhores ofertas
  // Batedeira, churrasqueira, bebedouro
  { nome: "Batedeira Planetária Philco PBP90A 900 W", cat: "cozinha", preco: 278.91, de: 379.9, img: F + "881449-MLA100029987669_122025-O.webp", link: "https://meli.la/2iwnGPD", tag: "rec", obs: "Massa pesada por menos de R$ 300" },
  { nome: "Batedeira Planetária Britânia BBP900A", cat: "cozinha", preco: 269, de: 444.15, img: F + "937537-MLA114111696892_082026-O.webp", link: "https://meli.la/18GSuEc", tag: "oferta", obs: "" },
  { nome: "Batedeira Planetária Mondial BP-03-B", cat: "cozinha", preco: 271.92, de: 489.9, img: F + "876522-MLA99990720373_112025-O.webp", link: "https://meli.la/1Sjkn9P", tag: "oferta", obs: "" },
  { nome: "Batedeira Planetária Arno Bake Easy KM10", cat: "cozinha", preco: 510, de: 599, img: F + "634963-MLA89745058970_082025-O.webp", link: "https://meli.la/1mEBDma", tag: "rec", obs: "" },
  { nome: "Churrasqueira Elétrica INMA BBQ Prime", cat: "cozinha", preco: 112.63, de: 160.9, img: F + "732409-MLA99561713836_122025-O.webp", link: "https://meli.la/2mnpnyd", tag: "oferta", obs: "" },
  { nome: "Churrasqueira Elétrica Elgin 42CHU2001000", cat: "cozinha", preco: 116, de: 169.9, img: F + "630106-MLA116242903927_082026-O.webp", link: "https://meli.la/1hcakEf", tag: "rec", obs: "+50 mil vendidos" },
  { nome: "Churrasqueira Elétrica Cadence Short Grill GRL805", cat: "cozinha", preco: 117, de: 0, img: F + "779156-MLA99980683779_112025-O.webp", link: "https://meli.la/21pUkxm", tag: "rec", obs: "Compacta" },
  { nome: "Churrasqueira Elétrica Mondial CH-08", cat: "cozinha", preco: 169.9, de: 256.9, img: F + "654519-MLA109408781450_042026-O.webp", link: "https://meli.la/2aNpWZn", tag: "oferta", obs: "" },
  { nome: "Churrasqueira Elétrica Arno GPRA", cat: "cozinha", preco: 349, de: 614.99, img: F + "644438-MLA97023625163_112025-O.webp", link: "https://meli.la/1ZNNPBr", tag: "oferta", obs: "" },
  { nome: "Air Fryer WAP Barbecue", cat: "cozinha", preco: 603.49, de: 669, img: F + "668373-MLA111751070303_052026-O.webp", link: "https://meli.la/14YpC1X", tag: "rec", obs: "Frita e faz churrasco" },
  { nome: "Bebedouro Veronna BE200", cat: "cozinha", preco: 349.2, de: 567.7, img: F + "658567-MLA99972044863_112025-O.webp", link: "https://meli.la/1Sc1Dns", tag: "oferta", obs: "" },
  { nome: "Bebedouro Britânia Aquaplus BBE13B", cat: "cozinha", preco: 344.03, de: 0, img: F + "998446-MLA99464080784_112025-O.webp", link: "https://meli.la/2XRTMHR", tag: "rec", obs: "" },
  { nome: "Bebedouro Philco PBE53C", cat: "cozinha", preco: 511.41, de: 579, img: F + "684234-MLA116071146345_082026-O.webp", link: "https://meli.la/2b6u4gv", tag: "rec", obs: "" },
  { nome: "Bebedouro Esmaltec EGC35B", cat: "cozinha", preco: 605.27, de: 929, img: F + "697870-MLA111594431067_052026-O.webp", link: "https://meli.la/1eD63av", tag: "oferta", obs: "" },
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

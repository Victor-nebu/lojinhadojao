const $ = s => document.querySelector(s);
const nomeCat = c => c.nome.replace(/^\S+\s/, "");
const TAG = { rec: ic("estrela") + `<span>Recomendação<span class="so-pc"> do canal</span></span>`, oferta: ic("ofertas") + "Oferta", nao: ic("proibido") + "NÃO compre" };

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const off = p => p.de && p.de > p.preco ? Math.round((1 - p.preco / p.de) * 100) : 0;
const brl = n => n.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
const centavos = n => { const c = Math.round((n % 1) * 100); return c ? `<sup>${String(c).padStart(2, "0")}</sup>` : ""; };

// os dois "sites" dentro do mesmo: Casa (/) e Moto (/moto), sem botão de troca
const MUNDOS = {
  casa: {
    titulo: "Lojinha do Jão · as indicações do Jão para a sua casa",
    marca: "Jão <span>na sua Casa</span>", avatar: "/img/jao-256.webp", tarja: "Jão · na sua Casa",
    h1: "Eu testo e comparo,<br><em>qualidade e custo-benefício.</em>",
    desc: "Geladeira, lava e seca, ar e cozinha pelo menor preço.",
    busca: "Buscar geladeira, lava e seca, air fryer…",
    canal: CANAL, cats: CATEGORIAS, produtos: PRODUTOS,
    videos: typeof PRIORIDADE !== "undefined" ? PRIORIDADE : [], minimo: 150,
    sugestoes: ["Ar-condicionado", "Geladeira", "Lava e seca", "Air fryer", "Robô aspirador", "Ventilador"],
  },
  moto: {
    titulo: "Lojinha do Jão · Moto · os achados de moto do Jão",
    marca: "Guidão <span>do Jão</span>", avatar: "/img/guidao-256.webp", tarja: "Guidão do Jão",
    h1: "Equipamento bom<br><em>sem pagar caro.</em>",
    desc: "Capacete, jaqueta, luva e acessórios com o maior desconto.",
    busca: "Buscar capacete, jaqueta, intercomunicador…",
    canal: MOTO_CANAL, cats: MOTO_CATEGORIAS, produtos: MOTO_PRODUTOS,
    videos: [], minimo: 60,
    sugestoes: ["Capacete", "Jaqueta", "Intercomunicador", "Baú", "Luva", "Óleo"],
  },
};
// junta as lojas e tira repetidos: se o mesmo produto aparece em duas lojas, fica o mais barato
const LOJAS = { ml: ["ml", "Mercado Livre"], amazon: ["amz", "Amazon"], shopee: ["shp", "Shopee"] };
const VAZIAS = new Set("com para sem de da do das dos e em kit novo nova original oficial cor preto preta branco branca inox bivolt 110v 220v unidade ar condicionado split inverter btus btu frio quente wi fi geladeira refrigerador frost free duplex freezer lava seca maquina lavar louca loucas servicos kg air fryer oven fritadeira eletrica eletrico forno micro ondas aspirador po robo mop vertical ventilador coluna climatizador moto motociclista motoqueiro capacete aberto integral jaqueta capa chuva luva bota intercomunicador bluetooth bau bauleto suporte celular oleo lubrificante corrente relacao litros 4t".split(" "));
const _pal = new Map();   // cada nome é quebrado em palavras uma vez só (a comparação passa por ele centenas de vezes)
const palavras = n => _pal.get(n) || _pal.set(n, quebra(n)).get(n);
const quebra = n => new Set(n.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").split(/[^a-z0-9]+/).filter(w => (w.length > 1 || /[0-9]/.test(w)) && !VAZIAS.has(w)));
const codigo = s => [...s].filter(w => /\d/.test(w) && /[a-z]/.test(w) && w.length >= 4);
function mesmo(a, b) {
  if (a.cat !== b.cat) return false;
  // quente e frio não é o mesmo que só frio, e 127V não é o mesmo que 220V
  if ([/quente/i, /\b(127|110) ?v\b/i].some(r => r.test(a.nome) !== r.test(b.nome)) && /ar[- ]condicionado/i.test(a.nome)) return false;
  const A = palavras(a.nome), B = palavras(b.nome);
  const num = S => [...S].filter(w => /\d/.test(w));
  const medida = w => /^\d+([.,]\d+)?(l|w|kg|cm|mm|btus?|v|pa|gb|ml)?$/.test(w) || /^\d+w\d+$/.test(w);
  const cod = S => num(S).filter(w => /[a-z]/.test(w) && w.length >= 5 && !medida(w));
  if (cod(A).some(c => B.has(c))) return true;               // mesmo modelo (ex.: brm46mb, pas23)
  const nA = num(A), nB = num(B);
  if (nA.length && nB.length && !nA.some(w => B.has(w))) return false;   // números diferentes = produto diferente
  const tipo = n => n.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "").split(" ")[0];
  if (tipo(a.nome) !== tipo(b.nome)) return false;            // jaqueta x calça
  const comum = [...A].filter(w => B.has(w)).length;
  return comum / Math.max(A.size, B.size) >= 0.85 && comum >= 3;
}
function juntar(...listas) {
  const fica = [];
  for (const p of listas.flat().sort((a, b) => a.preco - b.preco))
    if (!fica.some(q => mesmo(p, q))) fica.push(p);
  return fica;
}
MUNDOS.casa.produtos = juntar(PRODUTOS, typeof SHOPEE_CASA !== "undefined" ? SHOPEE_CASA : []);
MUNDOS.moto.produtos = juntar(MOTO_PRODUTOS, typeof SHOPEE_MOTO !== "undefined" ? SHOPEE_MOTO : []);
// banners do celular: frase curta de cada categoria
const FRASE_CEL = {
  geladeira: "Geladeira sem dor de cabeça", lavar: "Lavadora feita pra durar", clima: "Verão sem susto na luz",
  cozinha: "Cozinha que vale a pena", limpeza: "Casa limpa sem vassoura", casa: "Casa segura e sem apagão",
  capacete: "Capacete bom sem pagar caro", jaqueta: "Roupa que aguenta a estrada", luva: "Mão e pé protegidos",
  acessorios: "Acessório que vale a pena", manutencao: "Moto sempre em dia",
};
const CURTO = { ofertas: "Ofertas", geladeira: "Geladeira", lavar: "Lavar", clima: "Clima", cozinha: "Cozinha", limpeza: "Limpeza", casa: "Segurança",
  capacete: "Capacete", jaqueta: "Jaqueta", luva: "Luva", acessorios: "Acessório", manutencao: "Oficina" };
const celular = matchMedia("(max-width:800px)");
let M = MUNDOS.casa, PRODS = [], cats = [];
// endereço de cada categoria: página própria na Casa (/geladeira/), # na Moto e nas ofertas
const comeco = () => M === MUNDOS.moto ? "/moto/" : "/";
const pagina = id => M === MUNDOS.casa && PAGINAS[id];
const endereco = id => pagina(id) ? `/${pagina(id).slug}/` : comeco() + (id ? "#" + id : "");
const conferido = p => p.em || ({ ml: M === MUNDOS.casa && PRECO_EM, shopee: typeof SHOPEE_EM !== "undefined" && SHOPEE_EM }[lojaDe(p)]) || "";

function card(p) {
  const foto = p.img ? `<img src="${esc(p.img)}" alt="${esc(p.nome)}" loading="lazy" decoding="async">` : `<span class="sem-foto">${ic(p.cat)}</span>`;
  return `<a class="card" href="${esc(p.link)}" target="_blank" rel="noopener sponsored">
    ${off(p) ? `<span class="fita">${off(p)}% OFF</span>` : ""}
    <div class="foto">${foto}<span class="loja ${LOJAS[p.loja || "ml"][0]}">${LOJAS[p.loja || "ml"][1]}</span></div>
    <span class="tag ${p.tag === "nao" ? "nao" : ""}">${TAG[p.tag] || ""}</span>
    <h3>${esc(p.nome)}</h3>
    <span class="de">${off(p) ? "R$ " + brl(p.de) : ""}</span>
    <span class="preco"><small>R$</small>${brl(Math.floor(p.preco))}${centavos(p.preco)}${off(p) ? `<i>${off(p)}% OFF</i>` : ""}</span>
    <span class="obs">${esc((p.obs || "").replace(/^\d+% OFF(\s·\s)?/, ""))}</span>
    ${conferido(p) ? `<span class="conferido">Preço conferido em ${conferido(p)}</span>` : ""}
    <span class="comprar"><span>${p.tag === "nao" ? "Ver mesmo assim" : "Comprar"}</span>${M === MUNDOS.moto ? `<span class="rastro"><i></i><i></i><i></i></span>` : ""}<span class="seta">${ic("seta")}${M === MUNDOS.moto ? ic("roda", "roda") : ""}<b class="cifrao">$</b></span></span>
  </a>`;
}
const grade = l => l.length ? l.map(card).join("") : `<p style="color:var(--sub)">Nenhum produto aqui ainda.</p>`;
// Categoria com VENDIDOS (produtos.js): abre pelos mais vendidos, um de cada grupo por vez, para todo tamanho aparecer em cima.
// O 1º nome que combinar define o grupo; a ordem das linhas é a ordem na tela.
const GRUPOS = { clima: [[/^ar.condicionado .*(portátil|janela)/i, 6], [/^ar.condicionado.*\b12\.?000/i, 0], [/^ar.condicionado.*\b9\.?000/i, 1],
  [/^ar.condicionado.*\b18\.?000/i, 2], [/^ar.condicionado.*\b24\.?000/i, 3], [/^ventilador/i, 4], [/^climatizador/i, 5], [/./, 7]] };
// 1º os campeões do canal (MAIS_VENDIDOS), 2º o ranking do Mercado Livre, 3º o total de vendidos do anúncio
const doCanal = p => { const i = MAIS_VENDIDOS.indexOf(p.link.split("/").pop()); return i < 0 ? 0 : 2e7 - i; };
const vendidos = p => doCanal(p) || VENDIDOS[p.link.split("/").pop()] || +(/\+([\d.]+) vendidos/.exec(p.obs) || [0, "0"])[1].replace(/\./g, "");
function porVendas(l, grupos) {
  const g = [];
  l.forEach(p => { const n = grupos.find(([re]) => re.test(p.nome))[1]; (g[n] = g[n] || []).push(p); });
  return g.flatMap((x, n) => x.sort((a, b) => vendidos(b) - vendidos(a) || off(b) - off(a)).map((p, i) => [i, n, p]))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
}
const doCat = id => {
  const l = PRODS.filter(p => p.cat === id);
  return GRUPOS[id] && M === MUNDOS.casa ? porVendas(l, GRUPOS[id]) : l.sort((a, b) => off(b) - off(a));
};
// Promoções de hoje: primeiro o que apareceu nos vídeos mais vistos do canal (prioridade.js).
// São sempre 4: 2 do vídeo campeão, 1 do segundo mais visto e 1 que reveza entre os vídeos seguintes.
// Só entra o que está com desconto de verdade; os produtos também revezam a cada dia.
// Na Casa, quem abre o site são os campeões de venda do canal (MAIS_VENDIDOS, em produtos.js).
function deHoje() {
  if (M === MUNDOS.casa) return MAIS_VENDIDOS.map(k => PRODUTOS.find(p => p.link.endsWith("/" + k))).filter(Boolean);
  const d = new Date(), dia = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const vale = p => off(p) >= 5 && p.preco >= M.minimo && p.tag !== "nao";
  const res = [], usados = new Set(), emVideo = new Set(M.videos.flatMap(v => v.links));
  const pega = (l, n) => {
    for (let i = 0; i < l.length && n > 0 && res.length < 4; i++) {
      const p = l[(dia + i) % l.length];
      if (!res.includes(p)) { res.push(p); n--; }
    }
  };
  const doVideo = (v, n) => {
    if (!v.tipo || usados.has(v.tipo)) return;
    const ehTipo = p => v.tipo === "lavadora" ? p.cat === "lavar" && /^(lavadora|máquina)/i.test(p.nome) : p.nome.toLowerCase().startsWith(v.tipo);
    let citados = v.links.map(l => PRODS.find(p => p.link === l)).filter(p => p && vale(p));
    if (citados.some(ehTipo)) citados = citados.filter(ehTipo);   // vídeo de cooktop mostra cooktop, não a panela
    const tipo = PRODS.filter(p => vale(p) && ehTipo(p) && !citados.includes(p)).sort((a, b) => emVideo.has(b.link) - emVideo.has(a.link) || off(b) - off(a)).slice(0, 5);
    const antes = res.length;
    pega(citados, n); pega(tipo, n - (res.length - antes));
    if (res.length > antes) usados.add(v.tipo);
  };
  const unicos = M.videos.filter((v, i, t) => v.tipo && t.findIndex(x => x.tipo === v.tipo) === i);
  unicos.slice(0, 2).forEach((v, i) => doVideo(v, 2 - i));
  const resto = unicos.slice(2, 8);
  resto.forEach((_, i) => { if (res.length < 4) doVideo(resto[(dia + i) % resto.length], 1); });
  // completa (e, na Moto, monta tudo) com uma boa queda de preço por categoria
  cats.forEach(c => { if (res.length < 4) pega(doCat(c.id).filter(p => vale(p) && off(p) >= 10).slice(0, 5), 1); });
  return res;
}
// Destaques da semana: as maiores quedas de preço, sem repetir as de hoje
function destaques(id) {
  const hoje = id === "todos" ? deHoje() : [];
  return (id === "todos" ? PRODS : doCat(id)).filter(p => off(p) && !hoje.includes(p)).sort((a, b) => off(b) - off(a)).slice(0, 12);
}

// carrossel
let slides = [], atual = 0, timer, arrasto = null;
function vai(i) {
  atual = (i + slides.length) % slides.length;
  $("#slides").style.transform = `translateX(-${atual * 100}%)`;
  document.querySelectorAll("#pontos button").forEach((b, j) => b.classList.toggle("on", j === atual));
  clearTimeout(timer); if (!arrasto && !$("#carrossel").matches(":hover")) timer = setTimeout(() => vai(atual + 1), 6000);
}
$("#pontos").onclick = e => e.target.dataset.i && vai(+e.target.dataset.i);
const car = $("#carrossel");
car.insertAdjacentHTML("beforeend", ["ant", "prox"].map(l => `<button class="navseta ${l}" aria-label="${l === "ant" ? "Anterior" : "Próximo"}">${ic("seta")}${ic("roda", "roda")}<span class="rastro"><i></i><i></i><i></i></span></button>`).join(""));
car.querySelector(".ant").onclick = () => vai(atual - 1);
car.querySelector(".prox").onclick = () => vai(atual + 1);
car.onmouseenter = () => clearTimeout(timer);
car.onmouseleave = () => { clearTimeout(timer); timer = setTimeout(() => vai(atual + 1), 6000); };
car.onmousemove = e => {
  const s = e.target.closest(".slide"); if (!s) return;
  const r = s.getBoundingClientRect();
  s.style.setProperty("--mx", e.clientX - r.left + "px"); s.style.setProperty("--my", e.clientY - r.top + "px");
};

// puxar o banner com o dedo (ou com o mouse)
const trilho = $("#slides");
let puxou = false;
car.addEventListener("dragstart", e => e.preventDefault());
car.addEventListener("pointerdown", e => {
  puxou = false;
  if (!e.isPrimary || e.button || e.target.closest("button")) return;
  arrasto = { id: e.pointerId, x: e.clientX, t: e.timeStamp, dx: 0 }; clearTimeout(timer);
});
car.addEventListener("pointermove", e => {
  if (!arrasto || e.pointerId !== arrasto.id) return;
  arrasto.dx = e.clientX - arrasto.x;
  if (!puxou && Math.abs(arrasto.dx) > 8) { puxou = true; car.setPointerCapture(e.pointerId); trilho.style.transition = "none"; }
  if (puxou) trilho.style.transform = `translateX(calc(${-atual * 100}% + ${arrasto.dx}px))`;
});
function solta(e) {
  if (!arrasto || e.pointerId !== arrasto.id) return;
  const { dx, t } = arrasto, rapido = e.timeStamp - t < 300 && Math.abs(dx) > 25;
  arrasto = null; trilho.style.transition = "";
  const passa = puxou && e.type === "pointerup" && (rapido || Math.abs(dx) > car.offsetWidth * .2);
  vai(atual + (passa ? (dx < 0 ? 1 : -1) : 0));
}
car.addEventListener("pointerup", solta);
car.addEventListener("pointercancel", solta);
// quem puxou não quis clicar: não abre a categoria
car.addEventListener("click", e => { if (puxou) { e.preventDefault(); e.stopPropagation(); puxou = false; } }, true);

$("#dest-filtro").onclick = e => {
  const f = e.target.dataset.f; if (!f) return;
  document.querySelectorAll("#dest-filtro button").forEach(b => b.classList.toggle("on", b === e.target));
  movePilula(true);
  $("#destaques").innerHTML = grade(destaques(f));
};
// a seleção laranja desliza até o botão escolhido (o movimento está no style.css)
function movePilula(anima) {
  const box = $("#dest-filtro"), b = box.querySelector("button.on"), t = box.querySelector(".tinta");
  if (!b) return;
  t.style.transition = anima ? "" : "none";
  t.style.width = b.offsetWidth + "px"; t.style.transform = `translateX(${b.offsetLeft}px)`;
  box.scrollTo({ left: b.offsetLeft - 40, behavior: anima ? "smooth" : "auto" });   // só a barra: não mexe na página
}
addEventListener("resize", () => movePilula(false));
document.fonts.ready.then(() => movePilula(false));

// versão do banner só para o celular: texto curto à esquerda, uma foto grande à direita
const bannerCel = (tarja, titulo, cta, foto, extra = "") => `<div class="cel ${extra}"><div class="cel-txt"><span class="tarja">${tarja}</span><h2>${titulo}</h2>${cta}</div><div class="cel-foto">${foto}</div></div>`;

// monta tudo do mundo escolhido
function monta(nome) {
  M = MUNDOS[nome] || MUNDOS.casa; PRODS = M.produtos; cats = M.cats.filter(c => c.id !== "ofertas");
  document.body.classList.toggle("moto", nome === "moto");
  document.title = M.titulo;
  document.querySelectorAll(".marca img, .rodape img").forEach(i => i.src = M.avatar);
  $(".marca").innerHTML = `<img src="${M.avatar}" alt="">${M.marca}`;
  $(".rodape b").innerHTML = M.marca.replace(/<\/?span>/g, "");
  $("#q").placeholder = M.busca; $("#q").value = "";
  $("#link-canal").href = M.canal; $(".marca").href = comeco();

  $("#abas").innerHTML = `<a href="${comeco()}" data-cat="inicio">${ic("inicio")}Início</a>` + M.cats.map(c => `<a href="${endereco(c.id)}" data-cat="${c.id}">${ic(c.id)}${nomeCat(c)}</a>`).join("");
  $("#atalhos").innerHTML = M.cats.map(c => `<a href="${endereco(c.id)}" data-cat="${c.id}"><span class="vidro">${ic(c.id)}</span>${CURTO[c.id] || nomeCat(c)}</a>`).join("");
  const quantos = c => c.id === "ofertas" ? PRODS.filter(off).length : doCat(c.id).length;
  $("#menu").innerHTML = `<div class="menu-topo"><img src="${M.avatar}" alt=""><b>${M.marca}</b><button class="botao-topo" type="button" data-fecha aria-label="Fechar menu">${ic("fechar")}</button></div>
    <nav><a href="${comeco()}" data-cat="inicio">${ic("inicio")}Início</a>${M.cats.map(c => `<a href="${endereco(c.id)}" data-cat="${c.id}">${ic(c.id)}${nomeCat(c)}<small>${quantos(c)}</small></a>`).join("")}</nav>
    <a class="menu-canal" href="${M.canal}" target="_blank" rel="noopener"><b>${ic("play")}</b>Ver o canal no YouTube</a>`;

  slides = [
    `<div class="slide slide-marca">
       <div class="marca-txt"><span class="tarja">${M.tarja}</span><h1>${M.h1}</h1></div>
       <p class="descricao">${M.desc}</p>
       <img class="avatar" src="${M.avatar}" alt="Avatar do canal">
       ${bannerCel(M.tarja, M.h1, "", `<img src="${M.avatar}" alt="">`, "cel-marca")}
     </div>`,
    ...cats.map(c => {
      const l = doCat(c.id), min = Math.min(...l.map(p => p.preco));
      return `<a class="slide slide-cat" href="${endereco(c.id)}" data-cat="${c.id}">
        <div class="slide-txt"><span class="tarja">${ic(c.id)}${nomeCat(c)}</span><h2>${esc(c.frase)}</h2>
          <p>${l.length} produtos escolhidos a dedo, do mais barato ao topo de linha.</p>
          <span class="slide-cta">A partir de <b>R$ ${brl(min)}</b> · Ver todos ${ic("seta")}</span></div>
        <div class="minis">${l.slice(0, 3).map(p => `<span class="mini"><img src="${esc(p.img)}" alt=""></span>`).join("")}</div>
        ${bannerCel(ic(c.id) + nomeCat(c), FRASE_CEL[c.id] || esc(c.frase), `<span class="slide-cta">A partir de R$ ${brl(min)} ${ic("seta")}</span>`,
          `<img src="${esc((l.find(p => p.tag === "rec" && (c.id !== "lavar" || /^(lava e seca|lavadora|máquina)/i.test(p.nome))) || l[0]).img)}" alt="" loading="lazy">`)}
      </a>`;
    }),
  ];
  $("#slides").innerHTML = slides.join("");
  $("#pontos").innerHTML = slides.map((_, i) => `<button aria-label="Banner ${i + 1}" data-i="${i}"></button>`).join("");
  vai(0);

  const h = deHoje();
  $("#hoje").hidden = !h.length;
  $("#grade-hoje").innerHTML = grade(h);
  if (M === MUNDOS.moto) $("#hoje-data").textContent = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

  $("#dest-filtro").innerHTML = `<span class="tinta"></span><button data-f="todos" class="on">Todos</button>` + cats.map(c => `<button data-f="${c.id}">${nomeCat(c)}</button>`).join("");
  $("#dest-filtro").classList.add("desliza");
  requestAnimationFrame(() => movePilula(false));
  $("#destaques").innerHTML = grade(destaques("todos"));

  $("#secoes").innerHTML = "";
  mostraVistos();
  rota();
}
// seções da página inicial: só são montadas quando a página inicial aparece; no celular, só os 6 que ele mostra
function montaSecoes() {
  if ($("#secoes").firstChild) return;
  const max = celular.matches ? 6 : 999;
  $("#secoes").innerHTML = cats.map(c => {
    const l = doCat(c.id);
    return `<section class="secao"><div class="secao-topo"><h2>${ic(c.id)}${nomeCat(c)} <small>${l.length} produtos</small></h2><a class="ver" href="${endereco(c.id)}" data-cat="${c.id}">Ver todos ${ic("seta")}</a></div>
      <div class="grade">${grade(l.slice(0, max))}</div>${l.length > 6 ? `<a class="ver-tudo" href="${endereco(c.id)}" data-cat="${c.id}">Ver os ${l.length} produtos ${ic("seta")}</a>` : ""}</section>`;
  }).join("");
}
celular.addEventListener("change", () => { if (!$("#inicio").hidden) { $("#secoes").innerHTML = ""; montaSecoes(); } else $("#secoes").innerHTML = ""; });

// filtros da lateral
const FAIXAS = [["Qualquer preço", () => true], ["Até R$ 500", p => p.preco <= 500],
  ["R$ 500 a R$ 1.000", p => p.preco > 500 && p.preco <= 1000], ["Acima de R$ 1.000", p => p.preco > 1000]];
const ORDENS = [["Maior desconto", (a, b) => off(b) - off(a)], ["Menor preço", (a, b) => a.preco - b.preco], ["Maior preço", (a, b) => b.preco - a.preco]];
let base = [], porVenda = false, faixa = 0, ordem = -1, loja = "";   // ordem -1 = a que veio da busca ou da categoria
const lojaDe = p => p.loja || "ml";
const opcao = (attr, v, on, nome, n = "") => `<button class="f-op ${on ? "on" : ""}" data-${attr}="${v}" type="button"><i></i>${nome}<span>${n}</span></button>`;
function filtra() {
  const so = $("#f-desc").checked, l1 = so ? base.filter(off) : base, l0 = l1.filter(p => !loja || lojaDe(p) === loja);
  const lojas = Object.keys(LOJAS).filter(k => base.some(p => lojaDe(p) === k));
  $("#f-loja-bloco").hidden = lojas.length < 2;
  $("#f-loja").innerHTML = opcao("loja", "", !loja, "Todas", l1.length) + lojas.map(k => opcao("loja", k, loja === k, LOJAS[k][1], l1.filter(p => lojaDe(p) === k).length)).join("");
  $("#f-ordem").innerHTML = (porVenda ? opcao("ordem", -1, ordem < 0, "Mais vendidos") : "") + ORDENS.map(([n], i) => opcao("ordem", i, i === ordem, n)).join("");
  $("#f-preco").innerHTML = FAIXAS.map(([n, f], i) =>
    `<button class="f-op ${i === faixa ? "on" : ""}" data-fx="${i}" type="button"><i></i>${n}<span>${l0.filter(f).length}</span></button>`).join("");
  const nd = base.filter(off).length;
  $("#f-desc-n").textContent = `${nd} produto${nd === 1 ? "" : "s"} com preço em queda`;
  $("#f-resumo").textContent = [ordem >= 0 ? ORDENS[ordem][0] : "", faixa ? FAIXAS[faixa][0] : "", loja ? LOJAS[loja][1] : "", so ? "com desconto" : ""].filter(Boolean).map(t => " · " + t).join("");
  const l = l0.filter(FAIXAS[faixa][1]);
  $("#grade-resultado").innerHTML = grade(ordem >= 0 ? [...l].sort(ORDENS[ordem][1]) : l);
}
$("#filtros").addEventListener("click", e => {
  const b = e.target.closest(".f-op"); if (!b) return;
  if (b.dataset.fx) faixa = +b.dataset.fx;
  else if (b.dataset.ordem) ordem = +b.dataset.ordem;
  else loja = b.dataset.loja;
  filtra(); if (celular.matches) fechaFiltros(true);
});
$("#f-desc").onchange = filtra;
$("#f-limpar").onclick = () => { faixa = 0; ordem = -1; loja = ""; $("#f-desc").checked = false; filtra(); };
function fechaFiltros(sim) {
  $("#filtros").classList.toggle("fechado", sim);
  $("#filtros-topo").setAttribute("aria-expanded", !sim);
}
$("#filtros-topo").onclick = () => fechaFiltros(!$("#filtros").classList.contains("fechado"));

// pódio da categoria: o mais barato que presta, o melhor custo-benefício e o melhor de todos (podio.js)
const LUGARES = [["barato", "O mais barato que presta"], ["custo", "Melhor custo-benefício"], ["melhor", "O melhor de todos"]];
const previa = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
function mostraPodio(cat) {
  const d = M === MUNDOS.casa && PODIO[cat], cx = $("#podio");
  // se a mesma peça está mais barata em outra loja, juntar() deixou só a outra: usa ela
  const acha = k => { const o = PRODUTOS.find(p => p.link.endsWith("/" + k)); return o && (PRODS.find(p => p === o) || PRODS.find(p => mesmo(p, o))); };
  const l = d && (d.aprovado || previa) ? LUGARES.map(([k, nome]) => [k, nome, acha(d[k])]).filter(x => x[2]) : [];
  cx.hidden = l.length < 3; if (cx.hidden) return cx.innerHTML = "";
  cx.innerHTML = `<h3>${ic("estrela")}Escolha do Jão <small>${d.nome}</small></h3><div class="lugares">${l.map(([k, nome, p]) => `<div class="lugar ${k}"><b>${nome}</b>${card(p)}</div>`).join("")}</div>`;
}

// navegação
function abre(cat, termo) {
  document.querySelectorAll("#abas a,#menu nav a,#atalhos a").forEach(a => a.classList.toggle("on", !termo && a.dataset.cat === cat));
  const inicio = cat === "inicio" && !termo;
  $("#inicio").hidden = !inicio;
  if (inicio) montaSecoes();
  $("#carrossel").hidden = !inicio;
  $("#resultado").hidden = inicio;
  document.title = (!termo && pagina(cat)?.titulo) || M.titulo;
  mostraPodio(termo ? "" : cat);
  $("#sobre").textContent = (!termo && pagina(cat)?.sobre) || "";
  if (!inicio) {
    let lista, titulo;
    if (termo) {
      lista = procura(termo);
      titulo = lista.length ? `${ic("busca")}"${esc(termo)}" <small>${lista.length} produto${lista.length === 1 ? "" : "s"}</small>`
        : `${ic("busca")}Nada para "${esc(termo)}" <small>veja ${M === MUNDOS.casa ? "os mais vendidos" : "as promoções de hoje"}</small>`;
      if (!lista.length) lista = deHoje();
    } else {
      const c = M.cats.find(x => x.id === cat);
      lista = cat === "ofertas" ? PRODS.filter(p => off(p)).sort((a, b) => off(b) - off(a)) : doCat(cat);
      titulo = `${ic(c.id)}${nomeCat(c)} <small>${lista.length} produtos</small>`;
    }
    $("#resultado-titulo").innerHTML = titulo;
    base = lista; porVenda = !termo && M === MUNDOS.casa && !!GRUPOS[cat]; faixa = 0; ordem = -1; loja = ""; $("#f-desc").checked = false;
    document.querySelector(".f-desc").hidden = cat === "ofertas" && !termo;
    filtra(); fechaFiltros(celular.matches);
  }
  const aba = document.querySelector("#abas a.on");
  if (aba) $("#abas").scrollTo({ left: aba.offsetLeft - 60, behavior: "smooth" });
  document.body.classList.toggle("no-inicio", inicio);
  scrollTo({ top: 0, behavior: "instant" });
}

// endereço de cada tela: /geladeira/ (ou #geladeira), #ofertas, #busca=air fryer. Dá para mandar o link direto e o "voltar" do celular funciona
let posInicio = 0;
function rota() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith("busca=")) { $("#q").value = h.slice(6); return abre("", h.slice(6)); }
  $("#q").value = "";
  const pasta = location.pathname.split("/")[1];
  abre(M.cats.some(c => c.id === h) ? h : cats.find(c => pagina(c.id)?.slug === pasta)?.id || "inicio");
}
function vaiPara(hash) {
  if (document.body.classList.contains("no-inicio")) posInicio = scrollY;
  const url = endereco(hash);
  // com menu ou busca abertos, a tela nova ocupa o lugar deles no histórico
  history[history.state?.painel ? "replaceState" : "pushState"](null, "", url);
  fechaPaineis(); rota();
}
addEventListener("popstate", () => {
  if (fechaPaineis()) return;                      // o "voltar" só fechou o menu ou a busca
  rota();
  if (document.body.classList.contains("no-inicio")) scrollTo({ top: posInicio, behavior: "instant" });
});
history.scrollRestoration = "manual";

// menu e busca do celular
function abrePainel(qual) {
  document.body.classList.add("travado", qual);
  if (!history.state?.painel) history.pushState({ painel: qual }, "");
}
function fechaPaineis() {
  const b = document.body.classList, tinha = b.contains("com-menu") || b.contains("com-busca");
  b.remove("travado", "com-menu", "com-busca");
  $("#menu").inert = true; $("#abre-menu").setAttribute("aria-expanded", "false");
  $("#sugere").hidden = true;
  return tinha;
}
const voltaPainel = () => history.state?.painel ? history.back() : fechaPaineis();
$("#abre-menu").onclick = () => {
  abrePainel("com-menu"); $("#menu").inert = false; $("#abre-menu").setAttribute("aria-expanded", "true");
  $("#menu [data-fecha]").focus({ preventScroll: true });
};
$("#fundo-menu").onclick = voltaPainel;
$("#menu").addEventListener("click", e => { if (e.target.closest("[data-fecha]")) voltaPainel(); });
$("#abre-busca").onclick = () => { abrePainel("com-busca"); $("#q").focus(); sugere(); };
$("#fecha-busca").onclick = voltaPainel;
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (document.body.classList.contains("travado")) voltaPainel(); else { $("#sugere").hidden = true; $("#q").blur(); }
});
celular.addEventListener("change", fechaPaineis);

document.addEventListener("click", e => {
  const a = e.target.closest("[data-cat]");
  if (a) { e.preventDefault(); vaiPara(a.dataset.cat === "inicio" ? "" : a.dataset.cat); }
});

// ---------- pesquisa: entende acento, plural, sinônimo e erro de uma letra
const limpo = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const SINONIMOS = [[/maquinas? de lavar louca/g, "lava loucas"], [/maquinas? de lavar( roupas?)?/g, "lavadora"], [/refrigerador/g, "geladeira"], [/fritadeira( eletrica)?/g, "air fryer"],
  [/airfryer/g, "air fryer"], [/microondas/g, "micro ondas"], [/ar condicionado/g, "ar condicionado"], [/lava louca\b/g, "lava loucas"], [/fogao de inducao/g, "cooktop inducao"]];
const LIGA = new Set(["de", "da", "do", "das", "dos", "para", "pra", "com", "e", "o", "a", "em", "um", "uma",
  "bom", "boa", "barato", "barata", "baratos", "baratas", "melhor", "melhores", "comprar", "preco", "oferta", "ofertas", "promocao"]);
const pedacos = s => limpo(s).split(/[^a-z0-9]+/).filter(Boolean);
const raiz = w => w.length > 4 ? w.replace(/(es|s)$/, "") : w;
function quase(a, b) {   // até 1 letra trocada, faltando ou sobrando
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const r = (x, y) => a.slice(i + x) === b.slice(i + y);
  return r(1, 1) || r(1, 0) || r(0, 1);
}
const troca = s => SINONIMOS.reduce((t, [de, para]) => t.replace(de, para), limpo(s).replace(/-/g, " "));   // vale para a busca e para o nome do produto
function procura(termo) {
  const t = limpo(termo).replace(/-/g, " ");
  const roupa = /maquinas? de lavar(?! louca)/.test(t);   // máquina de lavar não é lavadora de alta pressão
  const ws = pedacos(troca(termo)).filter(w => !LIGA.has(w)).map(raiz);
  if (!ws.length) return [];
  const busca = igual => PRODS.filter(p => !roupa || p.cat === "lavar").map(p => {
    const nome = pedacos(troca(p.nome)), resto = pedacos(nomeCat(M.cats.find(c => c.id === p.cat)));
    let nota = 0;
    for (const w of ws) {
      if (nome.some(n => igual(n, w))) nota += 2;
      else if (resto.some(n => igual(n, w))) nota += 1;
      else return null;
    }
    return { p, nota: nota + (igual(nome[0], ws[0]) ? 2 : 0) };
  }).filter(Boolean).sort((a, b) => b.nota - a.nota || off(b.p) - off(a.p)).map(x => x.p);
  const l = busca((n, w) => w.length < 3 ? n === w : n.startsWith(w));
  return l.length ? l : busca((n, w) => n.startsWith(w) || (w.length > 4 && quase(raiz(n), w)));
}

// histórico: fica só no aparelho da pessoa
const guarda = {
  chave: n => n + (M === MUNDOS.moto ? "-moto" : "-casa"),
  le(n) { try { return JSON.parse(localStorage.getItem(this.chave(n))) || []; } catch { return []; } },
  poe(n, v, max) { this.salva(n, [v, ...this.le(n).filter(x => limpo(x) !== limpo(v))].slice(0, max)); },
  salva(n, l) { try { localStorage.setItem(this.chave(n), JSON.stringify(l)); } catch {} },
};
function sugere() {
  const t = $("#q").value.trim(), cx = $("#sugere");
  if (!t) {
    const h = guarda.le("buscas");
    cx.innerHTML = (h.length ? `<div class="sug-titulo">Pesquisas recentes<button type="button" data-limpa>Limpar</button></div>` +
        h.map(x => `<div class="sug-linha"><button type="button" data-termo="${esc(x)}">${ic("relogio")}<span>${esc(x)}</span></button><button class="sug-tira" type="button" data-tira="${esc(x)}" aria-label="Apagar ${esc(x)} do histórico">${ic("fechar")}</button></div>`).join("") : "") +
      `<div class="sug-titulo">Sugestões</div><div class="sug-chips">${M.sugestoes.map(x => `<button type="button" data-termo="${esc(x)}">${esc(x)}</button>`).join("")}</div>`;
  } else {
    const l = procura(t), c = M.cats.filter(c => pedacos(nomeCat(c)).some(n => n.length > 2 && n.startsWith(limpo(t))));
    cx.innerHTML = c.map(c => `<div class="sug-linha"><button type="button" data-cat="${c.id}">${ic(c.id)}<span>Ver tudo em <b>${nomeCat(c)}</b></span></button></div>`).join("") +
      (l.length ? l.slice(0, 5).map(p => `<a class="sug-prod" href="${esc(p.link)}" target="_blank" rel="noopener sponsored"><img src="${esc(p.img)}" alt=""><span><em>${esc(p.nome)}</em><b>R$ ${brl(Math.floor(p.preco))}${off(p) ? ` <i>${off(p)}% OFF</i>` : ""}</b></span></a>`).join("") +
        `<button class="sug-todos" type="button" data-termo="${esc(t)}">Ver ${l.length === 1 ? "o resultado" : `os ${l.length} resultados`} ${ic("seta")}</button>`
        : `<p class="sug-nada">Nada para "${esc(t)}". Tente o nome do produto ou a marca.</p>`);
  }
  cx.hidden = false;
}
function pesquisa(t) { t = t.trim(); if (!t) return; guarda.poe("buscas", t, 6); $("#sugere").hidden = true; $("#q").blur(); vaiPara("busca=" + encodeURIComponent(t)); }
$("#q").onfocus = sugere; $("#q").oninput = sugere;
$("#busca").onsubmit = e => { e.preventDefault(); const t = $("#q").value.trim(); if (t) pesquisa(t); else if (!celular.matches) vaiPara(""); };
$("#sugere").addEventListener("mousedown", e => e.preventDefault());   // não deixa o campo perder o foco antes do clique
$("#sugere").addEventListener("click", e => {
  const b = e.target.closest("[data-termo],[data-tira],[data-limpa],.sug-prod"); if (!b) return;
  if (b.dataset.termo) return pesquisa(b.dataset.termo);
  if (b.dataset.tira) guarda.salva("buscas", guarda.le("buscas").filter(x => x !== b.dataset.tira));
  else if ("limpa" in b.dataset) guarda.salva("buscas", []);
  else { guarda.poe("buscas", $("#q").value.trim(), 6); return; }
  e.stopPropagation(); sugere();
});
document.addEventListener("pointerdown", e => { if (!celular.matches && !e.target.closest("#busca-caixa")) $("#sugere").hidden = true; });
$("#busca-caixa").addEventListener("focusout", e => { if (!celular.matches && e.relatedTarget && !e.relatedTarget.closest("#busca-caixa")) $("#sugere").hidden = true; });
$("#q").addEventListener("keydown", e => {
  if (e.key !== "ArrowDown") return;
  e.preventDefault(); $("#sugere button,#sugere a")?.focus();
});
$("#sugere").addEventListener("keydown", e => {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  e.preventDefault();
  const l = [...$("#sugere").querySelectorAll("button:not(.sug-tira),a")], i = l.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1);
  (i < 0 ? $("#q") : l[i])?.focus();
});

// "Você viu": os produtos em que a pessoa clicou, para ela achar de novo quando voltar
function mostraVistos() {
  const l = guarda.le("vistos").map(k => PRODS.find(p => p.link === k)).filter(Boolean);
  $("#vistos").hidden = !l.length; $("#grade-vistos").innerHTML = l.map(card).join("");
}
document.addEventListener("click", e => {
  const c = e.target.closest("a.card,.sug-prod"); if (!c) return;
  guarda.salva("vistos", [c.getAttribute("href"), ...guarda.le("vistos").filter(x => x !== c.getAttribute("href"))].slice(0, 10));
  setTimeout(mostraVistos, 400);
});
$("#limpa-vistos").onclick = () => { guarda.salva("vistos", []); mostraVistos(); };

// voltar ao topo
const sobe = $("#subir");
addEventListener("scroll", () => sobe.classList.toggle("on", scrollY > 1200), { passive: true });
sobe.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

// ícones: começam quando o mouse entra (ou no toque) e, quando ele sai, terminam o movimento em vez de cortar no meio
const MEXE = "#abas a,#atalhos a,#menu nav a,.secao h2";
function acende(el) {
  el.dentro = true; el.classList.add("toca");
  el.getAnimations({ subtree: true }).forEach(a => a.semFim && a.effect.updateTiming({ iterations: Infinity }));
}
function apaga(el) {
  el.dentro = false;
  const l = el.getAnimations({ subtree: true }).filter(a => a.animationName);
  l.forEach(a => {
    const t = a.effect.getComputedTiming();
    if (t.iterations !== Infinity) return;
    a.semFim = true; a.effect.updateTiming({ iterations: t.currentIteration === null ? 0 : t.currentIteration + 1 });
  });
  Promise.allSettled(l.map(a => a.finished)).then(() => { if (!el.dentro) el.classList.remove("toca"); });
}
document.addEventListener("pointerover", e => {
  const a = e.target.closest?.(MEXE); if (!a || a.dentro || a.contains(e.relatedTarget)) return;
  acende(a); if (e.pointerType === "touch") setTimeout(() => apaga(a), 150);
});
document.addEventListener("pointerout", e => {
  const a = e.target.closest?.(MEXE); if (a?.dentro && e.pointerType !== "touch" && !a.contains(e.relatedTarget)) apaga(a);
});
// vidro que entorta o fundo: só o Chrome e o Edge sabem fazer; nos outros fica o vidro fosco
if (navigator.userAgentData?.brands?.some(b => b.brand === "Chromium")) document.documentElement.classList.add("lente");
// tema claro / escuro (escuro é o padrão; a escolha fica salva)
if (localStorage.getItem("tema") === "claro" && !celular.matches) document.body.classList.add("claro");
$("#tema").onclick = () => localStorage.setItem("tema", document.body.classList.toggle("claro") ? "claro" : "escuro");
monta(/^\/moto(\/|$)/.test(location.pathname) ? "moto" : "casa");

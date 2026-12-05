const $ = s => document.querySelector(s);
const nomeCat = c => c.nome.replace(/^\S+\s/, "");
const TAG = { rec: ic("estrela") + "Recomendação do canal", oferta: ic("ofertas") + "Oferta", nao: ic("proibido") + "NÃO compre" };

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const off = p => p.de && p.de > p.preco ? Math.round((1 - p.preco / p.de) * 100) : 0;
const brl = n => n.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
const centavos = n => { const c = Math.round((n % 1) * 100); return c ? `<sup>${String(c).padStart(2, "0")}</sup>` : ""; };

// os dois "sites" dentro do mesmo: Casa (/) e Moto (/moto), sem botão de troca
const MUNDOS = {
  casa: {
    titulo: "Lojinha do Jão · as indicações do Jão para a sua casa",
    marca: "Lojinha <span>do Jão</span>", avatar: "/img/jao-256.png", tarja: "Lojinha do Jão",
    h1: "Eu testo e comparo,<br><em>qualidade e custo-benefício.</em>",
    desc: "Geladeira, lava e seca, ar e cozinha pelo menor preço.",
    busca: "Buscar geladeira, lava e seca, air fryer…",
    canal: CANAL, cats: CATEGORIAS, produtos: PRODUTOS, videos: VIDEOS,
  },
  moto: {
    titulo: "Lojinha do Jão · Moto · os achados de moto do Jão",
    marca: "Lojinha do Jão <span>Moto</span>", avatar: "/img/guidao-256.jpg", tarja: "Lojinha do Jão · Moto",
    h1: "Equipamento bom<br><em>sem pagar caro.</em>",
    desc: "Capacete, jaqueta, luva e acessórios com o maior desconto.",
    busca: "Buscar capacete, jaqueta, intercomunicador…",
    canal: MOTO_CANAL, cats: MOTO_CATEGORIAS, produtos: MOTO_PRODUTOS, videos: MOTO_VIDEOS,
  },
};
let M = MUNDOS.casa, PRODS = [], cats = [];

function card(p) {
  const foto = p.img ? `<img src="${esc(p.img)}" alt="${esc(p.nome)}" loading="lazy">` : `<span class="sem-foto">${ic(p.cat)}</span>`;
  return `<a class="card" href="${esc(p.link)}" target="_blank" rel="noopener sponsored">
    ${off(p) ? `<span class="fita">${off(p)}% OFF</span>` : ""}
    <div class="foto">${foto}<span class="loja ${p.loja === "amazon" ? "amz" : "ml"}">${p.loja === "amazon" ? "Amazon" : "Mercado Livre"}</span></div>
    <span class="tag ${p.tag === "nao" ? "nao" : ""}">${TAG[p.tag] || ""}</span>
    <h3>${esc(p.nome)}</h3>
    <span class="de">${off(p) ? "R$ " + brl(p.de) : ""}</span>
    <span class="preco"><small>R$</small>${brl(Math.floor(p.preco))}${centavos(p.preco)}${off(p) ? `<i>${off(p)}% OFF</i>` : ""}</span>
    <span class="obs">${esc(p.obs || "")}</span>
    <span class="comprar"><span>${p.tag === "nao" ? "Ver mesmo assim" : "Comprar"}</span>${M === MUNDOS.moto ? `<span class="rastro"><i></i><i></i><i></i></span>` : ""}<span class="seta">${ic("seta")}${M === MUNDOS.moto ? ic("roda", "roda") : ""}<b class="cifrao">$</b></span></span>
  </a>`;
}
const grade = l => l.length ? l.map(card).join("") : `<p style="color:var(--sub)">Nenhum produto aqui ainda.</p>`;
const doCat = id => PRODS.filter(p => p.cat === id).sort((a, b) => off(b) - off(a));
const destaques = id => (id === "todos" ? PRODS : doCat(id)).filter(p => off(p)).sort((a, b) => off(b) - off(a)).slice(0, 12);

// carrossel
let slides = [], atual = 0, timer;
function vai(i) {
  atual = (i + slides.length) % slides.length;
  $("#slides").style.transform = `translateX(-${atual * 100}%)`;
  document.querySelectorAll("#pontos button").forEach((b, j) => b.classList.toggle("on", j === atual));
  clearTimeout(timer); if (!$("#carrossel").matches(":hover")) timer = setTimeout(() => vai(atual + 1), 6000);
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

// vídeos
function mostraVideo(id) {
  const v = M.videos.find(x => x.id === id);
  document.querySelectorAll("#chips button").forEach(b => b.classList.toggle("on", b.dataset.v === id));
  $("#video-titulo").innerHTML = v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.titulo)}</a>` : esc(v.titulo);
  $("#grade-video").innerHTML = grade(PRODS.filter(p => p.video === id));
}
$("#chips").onclick = e => e.target.dataset.v && mostraVideo(e.target.dataset.v);

$("#dest-filtro").onclick = e => {
  const f = e.target.dataset.f; if (!f) return;
  document.querySelectorAll("#dest-filtro button").forEach(b => b.classList.toggle("on", b === e.target));
  movePilula(true);
  $("#destaques").innerHTML = grade(destaques(f));
};
// a pílula colorida desliza até o filtro escolhido em vez de pular
function movePilula(anima) {
  const box = $("#dest-filtro"), b = box.querySelector("button.on"), p = box.querySelector(".pilula");
  if (!b || !p) return;
  if (!anima) p.style.transition = "none";
  p.style.width = b.offsetWidth + "px";
  p.style.transform = `translateX(${b.offsetLeft}px)`;
  if (!anima) { p.offsetWidth; p.style.transition = ""; }
  b.scrollIntoView({ block: "nearest", inline: "nearest", behavior: anima ? "smooth" : "auto" });
}
addEventListener("resize", () => movePilula(false));
document.fonts.ready.then(() => movePilula(false));

// monta tudo do mundo escolhido
function monta(nome) {
  M = MUNDOS[nome] || MUNDOS.casa; PRODS = M.produtos; cats = M.cats.filter(c => c.id !== "ofertas");
  document.body.classList.toggle("moto", nome === "moto");
  document.title = M.titulo;
  document.querySelectorAll(".marca img, .rodape img").forEach(i => i.src = M.avatar);
  $(".marca").innerHTML = `<img src="${M.avatar}" alt="">${M.marca}`;
  $(".rodape b").innerHTML = M.marca.replace(/<\/?span>/g, "");
  $("#q").placeholder = M.busca; $("#q").value = "";
  $("#link-canal").href = M.canal;

  $("#abas").innerHTML = `<a href="#" data-cat="inicio">${ic("inicio")}Início</a>` + M.cats.map(c => `<a href="#" data-cat="${c.id}">${ic(c.id)}${nomeCat(c)}</a>`).join("");

  slides = [
    `<div class="slide slide-marca">
       <div class="marca-txt"><span class="tarja">${M.tarja}</span><h1>${M.h1}</h1></div>
       <p class="descricao">${M.desc}</p>
       <img class="avatar" src="${M.avatar}" alt="Avatar do canal">
     </div>`,
    ...cats.map(c => {
      const l = doCat(c.id), min = Math.min(...l.map(p => p.preco));
      return `<a class="slide slide-cat" href="#" data-cat="${c.id}">
        <div class="slide-txt"><span class="tarja">${ic(c.id)}${nomeCat(c)}</span><h2>${esc(c.frase)}</h2>
          <p>${l.length} produtos escolhidos a dedo, do mais barato ao topo de linha.</p>
          <span class="slide-cta">A partir de <b>R$ ${brl(min)}</b> · Ver todos ${ic("seta")}</span></div>
        <div class="minis">${l.slice(0, 3).map(p => `<span class="mini"><img src="${esc(p.img)}" alt=""></span>`).join("")}</div>
      </a>`;
    }),
  ];
  $("#slides").innerHTML = slides.join("");
  $("#pontos").innerHTML = slides.map((_, i) => `<button aria-label="Banner ${i + 1}" data-i="${i}"></button>`).join("");
  vai(0);

  if (M.videos.length) {
    $("#videos").hidden = false;
    $("#chips").innerHTML = M.videos.map(v => `<button data-v="${v.id}">${esc(v.nome)}</button>`).join("");
    mostraVideo(M.videos[0].id);
  } else $("#videos").hidden = true;

  $("#dest-filtro").innerHTML = `<span class="pilula"></span><button data-f="todos" class="on">Todos</button>` + cats.map(c => `<button data-f="${c.id}">${nomeCat(c)}</button>`).join("");
  $("#dest-filtro").classList.add("desliza");
  requestAnimationFrame(() => movePilula(false));
  $("#destaques").innerHTML = grade(destaques("todos"));

  $("#secoes").innerHTML = cats.map(c => {
    const l = doCat(c.id);
    return `<section class="secao"><div class="secao-topo"><h2>${ic(c.id)}${nomeCat(c)} <small>${l.length} produtos</small></h2><a class="ver" href="#" data-cat="${c.id}">Ver todos ${ic("seta")}</a></div>
      <div class="grade">${grade(l)}</div></section>`;
  }).join("");
  abre("inicio");
}

// filtros da lateral
const FAIXAS = [["Qualquer preço", () => true], ["Até R$ 500", p => p.preco <= 500],
  ["R$ 500 a R$ 1.000", p => p.preco > 500 && p.preco <= 1000], ["Acima de R$ 1.000", p => p.preco > 1000]];
let base = [], faixa = 0;
function filtra() {
  const so = $("#f-desc").checked, l0 = so ? base.filter(off) : base;
  $("#f-preco").innerHTML = FAIXAS.map(([n, f], i) =>
    `<button class="f-op ${i === faixa ? "on" : ""}" data-fx="${i}" type="button"><i></i>${n}<span>${l0.filter(f).length}</span></button>`).join("");
  const nd = base.filter(off).length;
  $("#f-desc-n").textContent = `${nd} produto${nd === 1 ? "" : "s"} com preço em queda`;
  $("#grade-resultado").innerHTML = grade(l0.filter(FAIXAS[faixa][1]));
}
$("#f-preco").onclick = e => { const b = e.target.closest("[data-fx]"); if (b) { faixa = +b.dataset.fx; filtra(); } };
$("#f-desc").onchange = filtra;
$("#f-limpar").onclick = () => { faixa = 0; $("#f-desc").checked = false; filtra(); };
$("#filtros-topo").onclick = () => $("#filtros").classList.toggle("fechado");

// navegação
function abre(cat, termo) {
  document.querySelectorAll("#abas a").forEach(a => a.classList.toggle("on", !termo && a.dataset.cat === cat));
  const inicio = cat === "inicio" && !termo;
  $("#inicio").hidden = !inicio;
  $("#carrossel").hidden = !inicio;
  $("#resultado").hidden = inicio;
  if (!inicio) {
    let lista, titulo;
    if (termo) {
      const t = termo.toLowerCase();
      lista = PRODS.filter(p => (p.nome + " " + p.cat).toLowerCase().includes(t));
      titulo = `${ic("busca")}"${esc(termo)}" <small>${lista.length} produtos</small>`;
    } else {
      const c = M.cats.find(x => x.id === cat);
      lista = cat === "ofertas" ? PRODS.filter(p => off(p)).sort((a, b) => off(b) - off(a)) : doCat(cat);
      titulo = `${ic(c.id)}${nomeCat(c)} <small>${lista.length} produtos</small>`;
    }
    $("#resultado-titulo").innerHTML = titulo;
    base = lista; faixa = 0; $("#f-desc").checked = false;
    document.querySelector(".f-desc").hidden = cat === "ofertas" && !termo;
    filtra();
  }
  scrollTo({ top: 0, behavior: "smooth" });
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-cat]");
  if (a) { e.preventDefault(); $("#q").value = ""; abre(a.dataset.cat); }
});
$("#busca").onsubmit = e => { e.preventDefault(); const t = $("#q").value.trim(); t ? abre("", t) : abre("inicio"); };
// tema claro / escuro (escuro é o padrão; a escolha fica salva)
if (localStorage.getItem("tema") === "claro") document.body.classList.add("claro");
$("#tema").onclick = () => localStorage.setItem("tema", document.body.classList.toggle("claro") ? "claro" : "escuro");
monta(/^\/moto(\/|$)/.test(location.pathname) ? "moto" : "casa");

// Gera a página de cada categoria (/geladeira/ ...), o sitemap.xml e o robots.txt a partir do index.html.
// Rodar SEMPRE que mudar o index.html (inclusive o ?v=), o paginas.js ou a lista de produtos:
//   node ferramentas/gerar_paginas.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const RAIZ = path.dirname(__dirname), SITE = "https://lojinhadojao.com.br";
const le = f => fs.readFileSync(path.join(RAIZ, f), "utf8");
const { PAGINAS, PRODUTOS, CATEGORIAS } = vm.runInNewContext(le("produtos.js") + le("paginas.js") + ";({PAGINAS,PRODUTOS,CATEGORIAS})");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const base = le("index.html").replace(/\r\n/g, "\n");
function troca(s, de, para) {
  if (s.split(de).length !== 2) throw new Error("index.html mudou, não achei 1 vez: " + de);
  return s.replace(de, () => para);
}
const meta = (s, re, v) => { if (!re.test(s)) throw new Error("não achei " + re); return s.replace(re, (_, a, b) => a + esc(v) + b); };
for (const [id, p] of Object.entries(PAGINAS)) {
  const url = `${SITE}/${p.slug}/`, nome = CATEGORIAS.find(c => c.id === id).nome.replace(/^\S+\s/, "");
  let s = base;
  s = meta(s, /(<title>).*?(<\/title>)/, p.titulo);
  s = meta(s, /(<meta name="description" content=").*?(">)/, p.desc);
  s = meta(s, /(<meta property="og:title" content=").*?(">)/, p.titulo);
  s = meta(s, /(<meta property="og:description" content=").*?(">)/, p.desc);
  s = meta(s, /(<link rel="canonical" href=").*?(">)/, url);
  s = troca(s, '<section class="carrossel" id="carrossel">', '<section class="carrossel" id="carrossel" hidden>');
  s = troca(s, '<div id="inicio">', '<div id="inicio" hidden>');
  s = troca(s, '<section class="secao" id="resultado" hidden>', '<section class="secao" id="resultado">');
  s = troca(s, '<h2 id="resultado-titulo"></h2>', `<h2 id="resultado-titulo">${esc(nome)}</h2>`);
  // só nome e link: o preço quem põe é o app.js, para nunca ficar velho aqui
  const nomes = PRODUTOS.filter(x => x.cat === id).map(x => `<a class="card" href="${esc(x.link)}" target="_blank" rel="noopener sponsored"><h3>${esc(x.nome)}</h3></a>`).join("\n");
  s = troca(s, '<div class="grade" id="grade-resultado"></div>', `<div class="grade" id="grade-resultado">\n${nomes}\n</div>`);
  s = troca(s, '<p class="sobre" id="sobre"></p>', `<p class="sobre" id="sobre">${esc(p.sobre)}</p>`);
  fs.mkdirSync(path.join(RAIZ, p.slug), { recursive: true });
  fs.writeFileSync(path.join(RAIZ, p.slug, "index.html"), s);
}
const urls = ["/", ...Object.values(PAGINAS).map(p => `/${p.slug}/`), "/moto/"];
fs.writeFileSync(path.join(RAIZ, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(RAIZ, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(urls.length + " endereços no sitemap");

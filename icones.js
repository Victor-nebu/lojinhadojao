// Ícones de linha (24x24). O degradê laranja vem do <linearGradient id="gl"> injetado abaixo.
const ICONES = {
  inicio: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/><path class="x po" d="M2.5 21.5H1M21.5 21.5H23"/>',
  ofertas: '<path class="chama" d="M12 3c.8 3.2 5 5.2 5 10a5 5 0 0 1-10 0c0-2.4 1.4-3.9 2.4-4.9.3 1.9 1.4 2.9 2.4 2.9-1-2.9 0-5.8.2-8z"/><path class="x brasa" d="M12 17.2a2.2 2.2 0 0 1-2.2-2.2c0-1.4 1.4-2 2-3.6 1.1 1 2.4 2.1 2.4 3.6a2.2 2.2 0 0 1-2.2 2.2z"/><path class="x fagulha" d="M7.5 7h.01"/><path class="x fagulha f2" d="M16.5 6h.01"/><path class="x fagulha f3" d="M12.5 3h.01"/>',
  geladeira: '<rect x="6" y="2" width="12" height="20" rx="2"/><path class="luz" d="M7 3h10v18H7z"/><g class="porta"><path d="M6 10h12M9 5.5v2M9 13v3"/></g><path class="x aberta" d="M18 2.500l5 2.500v14l-5 2.500zM18 10h5M21 7v1.500M21 12v2"/><path class="x frio" d="M4 6h.01"/><path class="x frio f2" d="M3 12h.01"/><path class="x frio f3" d="M4.5 17h.01"/>',
  lavar: '<g class="maquina"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M7.5 5.5h.01M10.5 5.5h.01"/><circle cx="12" cy="13.5" r="4.5"/><path class="x tambor" d="M8.6 13.5q1.7-2 3.4 0t3.4 0M12 10.1v1"/></g><circle class="x bolha" cx="8" cy="1" r="1"/><circle class="x bolha f2" cx="13" cy="0" r="1.4"/><circle class="x bolha f3" cx="17" cy="1" r=".9"/>',
  clima: '<g class="floco"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9.5 4 2.5 2 2.5-2M9.5 20l2.5-2 2.5 2"/></g><path class="x neve" d="M4 2h.01"/><path class="x neve f2" d="M20 1h.01"/><path class="x neve f3" d="M17 3h.01"/>',
  cozinha: '<g class="panela"><path d="M4 11h13v1a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z"/><path d="M17 12.5h4"/></g><path class="vapor" d="M8 4.5v3"/><path class="vapor f2" d="M11.5 4.5v3"/><path class="x fogo" d="M7 21.5q.8-1.6 1.6 0t1.6 0 1.6 0 1.6 0"/>',
  limpeza: '<path class="brilho" d="M11 3 12.8 7.7 17.5 9.5 12.8 11.3 11 16 9.2 11.3 4.5 9.5 9.2 7.7z"/><path class="brilho f2" d="m18.5 14 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/><path class="x brilho f3" d="m5 16 .7 1.6 1.6.7-1.6.7L5 20.600l-.7-1.6-1.6-.7 1.6-.7z"/>',
  busca: '<g class="lente"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></g>',
  estrela: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
  proibido: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  video: '<rect x="2" y="5" width="15" height="14" rx="2.5"/><path d="m17 10 5-3v10l-5-3z"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  casa: '<path class="escudo" d="M12 2.500 20 5.500v6c0 4.700-3.300 8.200-8 10-4.700-1.800-8-5.300-8-10v-6z"/><path class="certo" pathLength="1" d="m8.500 11.800 2.500 2.500 4.500-5"/>',
  moto: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 10h5l4.5 6.5M14 10l-1.5-4H16M9 10l-2-3H4.5"/>',
  capacete: '<path d="M3 15a9 9 0 0 1 18 0v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path class="viseira" d="M3.5 13H14a3 3 0 0 0 3-3"/>',
  jaqueta: '<path d="M9 3h6l5 3v15h-4v-8M9 3 4 6v15h4v-8M9 3l3 4 3-4"/><path class="ziper" pathLength="1" d="M12 21V7"/>',
  luva: '<g class="mao"><path d="M7 21v-5L4.5 12a1.5 1.5 0 0 1 2.5-1.7L9 13V5a1.5 1.5 0 0 1 3 0v6-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v9a6 6 0 0 1-3 5v1"/></g>',
  acessorios: '<g class="fone"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/></g><path class="x onda" d="M4 8.500q-1.500 3.500 0 7M20 8.500q1.500 3.500 0 7"/>',
  manutencao: '<g class="chave-ing"><path d="M14.5 6.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-5-5l2.5 2.5-1 2-2 1z"/></g>',
  roda: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3v6.8M12 14.2V21M3.4 9.2l6.5 2.1M14.1 12.7l6.5 2.1M6.7 19.3l4-5.5M13.3 10.2l4-5.5"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
  caixa:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
};
const ic = (nome, cls = "") => `<svg class="ic i-${nome} ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONES[nome] || ICONES.caixa}</svg>`;

document.body.insertAdjacentHTML("afterbegin",
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
     <linearGradient id="gl" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
       <stop offset="0" stop-color="#ff6a00"/><stop offset="1" stop-color="#ffc061"/>
     </linearGradient>
     <filter id="lente" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
       <feImage result="mapa" preserveAspectRatio="none" x="0" y="0" width="50" height="50" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"><defs><linearGradient id="x"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="50" height="50" fill="url(#x)"/><rect width="50" height="50" fill="url(#y)" style="mix-blend-mode:screen"/><circle cx="25" cy="25" r="17" fill="#808080" filter="url(#b)"/></svg>')}"/>
       <feDisplacementMap in="SourceGraphic" in2="mapa" scale="26" xChannelSelector="R" yChannelSelector="B"/>
     </filter>
     <filter id="lente-gota" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
       <feImage result="mapa" preserveAspectRatio="none" x="0" y="0" width="70" height="32" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="64" viewBox="0 0 140 64" preserveAspectRatio="none"><defs><linearGradient id="x"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#0000a8"/><stop offset="1" stop-color="#000058"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="140" height="64" fill="url(#x)"/><rect width="140" height="64" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="16" y="14" width="108" height="36" rx="18" fill="#808080" filter="url(#b)"/></svg>')}"/>
       <feDisplacementMap in="SourceGraphic" in2="mapa" scale="5" xChannelSelector="R" yChannelSelector="B"/>
     </filter></defs></svg>`);

// Ícones de linha (24x24). O degradê laranja vem do <linearGradient id="gl"> injetado abaixo.
const ICONES = {
  inicio: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  ofertas: '<path d="M12 3c.8 3.2 5 5.2 5 10a5 5 0 0 1-10 0c0-2.4 1.4-3.9 2.4-4.9.3 1.9 1.4 2.9 2.4 2.9-1-2.9 0-5.8.2-8z"/>',
  geladeira: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 10h12M9 5.5v2M9 13v3"/>',
  lavar: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="13.5" r="4.5"/><path d="M7.5 5.5h.01M10.5 5.5h.01"/>',
  clima: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9.5 4 2.5 2 2.5-2M9.5 20l2.5-2 2.5 2"/>',
  cozinha: '<path d="M4 11h13v1a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z"/><path d="M17 12.5h4M8 4.5v3M11.5 4.5v3"/>',
  limpeza: '<path d="M11 3 12.8 7.7 17.5 9.5 12.8 11.3 11 16 9.2 11.3 4.5 9.5 9.2 7.7z"/><path d="m18.5 14 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  estrela: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
  proibido: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  video: '<rect x="2" y="5" width="15" height="14" rx="2.5"/><path d="m17 10 5-3v10l-5-3z"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  casa: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  moto: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 10h5l4.5 6.5M14 10l-1.5-4H16M9 10l-2-3H4.5"/>',
  capacete: '<path d="M3 15a9 9 0 0 1 18 0v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3.5 13H14a3 3 0 0 0 3-3"/>',
  jaqueta: '<path d="M9 3h6l5 3v15h-4v-8M9 3 4 6v15h4v-8M9 3l3 4 3-4M12 7v14"/>',
  luva: '<path d="M7 21v-5L4.5 12a1.5 1.5 0 0 1 2.5-1.7L9 13V5a1.5 1.5 0 0 1 3 0v6-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v9a6 6 0 0 1-3 5v1"/>',
  acessorios: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
  manutencao: '<path d="M14.5 6.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-5-5l2.5 2.5-1 2-2 1z"/>',
  roda: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3v6.8M12 14.2V21M3.4 9.2l6.5 2.1M14.1 12.7l6.5 2.1M6.7 19.3l4-5.5M13.3 10.2l4-5.5"/>',
  caixa:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
};
const ic = (nome, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONES[nome] || ICONES.caixa}</svg>`;

document.body.insertAdjacentHTML("afterbegin",
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
     <linearGradient id="gl" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
       <stop offset="0" stop-color="#ff6a00"/><stop offset="1" stop-color="#ffc061"/>
     </linearGradient></defs></svg>`);

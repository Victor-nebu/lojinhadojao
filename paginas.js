// Página própria de cada categoria (lojinhadojao.com.br/geladeira/ etc.), para o Google achar.
// Depois de mudar aqui, ou de subir o ?v= do index.html, rode: node ferramentas/gerar_paginas.js
const PAGINAS = {
  geladeira: { slug: "geladeira", titulo: "Melhor geladeira custo-benefício: preços e indicações do Jão",
    desc: "Geladeira frost free, duplex, inverter e freezer indicados pelo canal Jão na sua Casa, com o preço de cada loja lado a lado.",
    sobre: "Aqui ficam as geladeiras e os freezers indicados no canal, junto com as maiores quedas de preço das lojas. Antes de comprar, meça a porta da cozinha e o vão onde ela vai ficar, confira a voltagem e olhe o consumo em kWh por mês na etiqueta: geladeira fica ligada o dia inteiro, e a inverter costuma gastar menos." },
  lavar: { slug: "maquina-de-lavar", titulo: "Melhor máquina de lavar e lava e seca: preços e indicações do Jão",
    desc: "Máquina de lavar, lava e seca e lava-louças indicadas pelo canal Jão na sua Casa, para casal ou família grande.",
    sobre: "Aqui ficam as máquinas de lavar, lava e seca e lava-louças indicadas no canal. Escolha pela quantidade de gente em casa: por volta de 11 kg atende um casal, 13 kg uma família de quatro e 17 kg uma família grande. Na lava e seca, a capacidade de secar é sempre menor que a de lavar." },
  clima: { slug: "ar-condicionado", titulo: "Melhor ar-condicionado, climatizador e ventilador: preços e indicações do Jão",
    desc: "Ar-condicionado split e portátil, climatizador e ventilador indicados pelo canal Jão na sua Casa, com os preços das lojas.",
    sobre: "Aqui ficam os ares-condicionados, climatizadores e ventiladores indicados no canal. O ar-condicionado é o único que baixa a temperatura de verdade; o climatizador ajuda mais em lugar seco e com janela aberta, e o ventilador só movimenta o ar, mas é o que gasta menos." },
  cozinha: { slug: "cozinha", titulo: "Melhor air fryer, cooktop e liquidificador: preços e indicações do Jão",
    desc: "Air fryer, cooktop, micro-ondas, forno, liquidificador e batedeira indicados pelo canal Jão na sua Casa.",
    sobre: "Aqui ficam os eletrodomésticos de cozinha indicados no canal: air fryer, cooktop, micro-ondas, forno, liquidificador e batedeira. Confira sempre a voltagem antes de fechar a compra. No cooktop de indução, veja também se as suas panelas servem: se o ímã gruda no fundo, funciona." },
  limpeza: { slug: "robo-aspirador", titulo: "Melhor robô aspirador e aspirador vertical: preços e indicações do Jão",
    desc: "Robô aspirador, aspirador vertical e ferro de passar indicados pelo canal Jão na sua Casa, do mais barato ao laser.",
    sobre: "Aqui ficam os robôs aspiradores, aspiradores verticais e ferros de passar indicados no canal. O robô com laser mapeia a casa e limpa em linha reta; o mais simples anda batendo e serve melhor para cômodo pequeno." },
  casa: { slug: "casa-e-seguranca", titulo: "Câmera Wi-Fi, chuveiro e estação de energia: preços e indicações do Jão",
    desc: "Câmera de segurança Wi-Fi, chuveiro elétrico, estação de energia e gerador escolhidos pelo canal Jão na sua Casa.",
    sobre: "Aqui ficam câmeras Wi-Fi, chuveiros, estações de energia e geradores. No chuveiro, confira a voltagem e a potência que a sua fiação aguenta. Na estação de energia, some os watts do que você quer ligar antes de escolher o tamanho." },
};

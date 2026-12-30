/* ============================================================
   Vitrine de produtos — dados e interações
   ------------------------------------------------------------
   COMO EDITAR
   1. Ajuste os dados de CONFIG (nome, iniciais, logo, subtitulo, bio e data).
   2. Em PRODUTOS, cada link já é um meli.la real. Para trocar, use somente
      um link de afiliado gerado no hub do Mercado Livre.
   3. As imagens entram automaticamente pela pasta
      "assets/produtos": crie uma subpasta com o nome definido em "pasta",
      coloque as fotos dentro e rode o "Publicar Site, faz backup, envia ao GitHub.bat" na raiz
      do projeto. O campo "pasta" é o identificador fixo das fotos: ele não
      deve mudar quando você encurtar ou corrigir o título do produto.
      O campo "imagem" continua valendo para uma imagem manual
      avulsa, por exemplo "assets/produto.jpg".
   4. "destaque": 1 a 9 coloca o produto nos destaques.
      Use null nos produtos que não estão em destaque.
      "estoque" e "full" ligam ou desligam as linhas
      "Estoque disponível" e "Armazenado e enviado pelo Mercado Livre".
   5. Só mude "dadosConfirmados" para true depois de conferir
      links, preços, estoque e envio de todos os produtos.
   6. Não remova o aviso de afiliado nem o rel="sponsored".
   7. "precoAnterior" e "desconto" são gerados pelo script de atualização
      de preços para montar o selo de oferta. Não edite esses campos à mão.
   ============================================================ */

const CONFIG = {
  nome: "FELP'S GAMES",
  iniciais: "FG",
  logo: "assets/logo-controle-natal.svg?v=faa45dc327",
  subtitulo: "Games & Eletrônicos",
  bio: "Controles, headsets, periféricos e acessórios para montar seu setup. Analiso especificações antes de recomendar.",
  atualizado: "2026-12-30",
  dadosConfirmados: true
};

/* Emojis locais (Twemoji, CC-BY 4.0). Ver assets/emojis/LEIA-ME.md. */
const EMOJIS = {
  "🎮": "assets/emojis/1f3ae.svg",
  "🎧": "assets/emojis/1f3a7.svg",
  "🔌": "assets/emojis/1f50c.svg",
  "⌨️": "assets/emojis/2328.svg",
  "⌨": "assets/emojis/2328.svg",
  "🖱️": "assets/emojis/1f5b1.svg",
  "🖱": "assets/emojis/1f5b1.svg",
  "🔊": "assets/emojis/1f50a.svg",
  "💾": "assets/emojis/1f4be.svg",
  "📡": "assets/emojis/1f4e1.svg",
  "🛒": "assets/emojis/1f6d2.svg",
  "🪑": "assets/emojis/1fa91.svg"
};

const EMOJI_PADRAO = "🛒";

const EMOJIS_CATEGORIA = {
  "Todos": "🛒",
  "Games": "🎮",
  "Eletrônicos": "🔌"
};

const PRODUTOS = [
  {
    nome: "Controle Sem Fio Joystick REDFIN Bluetooth Compatível Para Ps4 Videogame Tv Samsung Pc P4 Ps 4 Manete Pc Gamer Tv Smart Controle Bluetooth Celular Headset Sem Fio Com P2 Marca Redfin",
    pasta: "controle-sem-fio-para-pc-e-celular",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/1F7ujs2",
    preco: "R$ 59,90",
    precoAnterior: "R$ 114,90",
    desconto: 47,
    nota: 4.7,
    avaliacoes: 46898,
    estoque: true,
    full: true,
    descricao: "Para jogar no PC, notebook ou celular sem depender de cabo. Uma opção para começar com um setup mais limpo.",
    publico: "quem joga no PC, notebook ou celular",
    pros: [
      "Conexão sem fio",
      "Compatibilidade com PC e celular",
      "Formato confortável para sessões longas"
    ],
    atencao: "Produto de marca Redfin, não é um controle oficial PlayStation. Confira se a conexão é Bluetooth ou por receptor USB e se o controle é compatível com o seu aparelho.",
    testado: false,
    destaque: 1
  },
  {
    nome: "Headset gamer com microfone",
    pasta: "headset-gamer-com-microfone",
    nicho: "Games",
    emoji: "🎧",
    imagem: "",
    link: "https://meli.la/2GgaBhX",
    preco: "R$ 109,00",
    nota: 4.7,
    avaliacoes: 12110,
    estoque: true,
    full: true,
    descricao: "Para jogar e conversar com o time sem precisar de outro microfone. Deixa o áudio do jogo e das chamadas em um só fone.",
    publico: "quem joga online e participa de chamadas",
    pros: [
      "Microfone integrado",
      "Áudio para jogos e chamadas",
      "Ajuste na cabeça"
    ],
    atencao: "Peso, conforto e isolamento variam conforme o modelo. Confira no anúncio os relatos sobre pressão na cabeça antes de comprar.",
    testado: false,
    destaque: 2
  },
  {
    nome: "Grand Theft Auto VI - PlayStation 5",
    pasta: "grand-theft-auto-vi-playstation-5",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/2tig57c",
    preco: "R$ 605,00",
    nota: 5,
    avaliacoes: 1763,
    estoque: true,
    full: true,
    descricao: "Grand Theft Auto VI para PlayStation 5 em mídia física. A aventura se passa em Vice City, no estado de Leonida, e acompanha a história de Lucia e Jason em um mundo aberto da Rockstar.",
    publico: "quem joga no PS5 e quer a versão física de GTA VI",
    pros: [
      "Mídia física para PlayStation 5",
      "Mundo aberto de Vice City e Leonida",
      "História protagonizada por Lucia e Jason"
    ],
    atencao: "Jogo indicado para maiores de 18 anos. Confira no anúncio a região, o idioma e se o disco exige download ou conexão com a internet.",
    testado: false,
    destaque: 3
  },
  {
    nome: "Grand Theft Auto VI: Ultimate Edition (Xbox Series X|S)",
    pasta: "grand-theft-auto-vi-ultimate-edition-xbox-series-x-s",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/27fVbWx",
    preco: "R$ 549,90",
    estoque: true,
    full: false,
    descricao: "Grand Theft Auto VI: Ultimate Edition para Xbox Series X|S em versão digital. Inclui o jogo completo e os conteúdos extras da edição Ultimate, com a história de Lucia e Jason em Vice City, no estado de Leonida.",
    publico: "quem joga no Xbox Series X|S e quer a edição Ultimate de GTA VI",
    pros: [
      "Edição Ultimate digital",
      "Jogo completo para Xbox Series X|S",
      "Conteúdos extras da edição Ultimate"
    ],
    atencao: "É uma versão digital, sem disco: o acesso é feito por código ou pela conta Xbox, conforme o anúncio. Confira a região da conta, o prazo de entrega e se o resgate exige conexão com a internet. Jogo indicado para maiores de 18 anos.",
    testado: false,
    destaque: null
  },
  {
    nome: "Kit Teclado Mouse Gamer Completo Barato Com Fio Cabo De 1,5m Led Com Iluminação Rgb Desktop Conexão Usb Cor Preto Usar Com Headset Acessorios Pc Mecanico Jogos - Goodvision",
    pasta: "kit-teclado-e-mouse-gamer-rgb-usb-com-iluminacao-led-layout-abnt2-bk-g55",
    nicho: "Games",
    emoji: "⌨️",
    imagem: "",
    link: "https://meli.la/13sUoZ8",
    preco: "R$ 55,94",
    precoAnterior: "R$ 79,00",
    desconto: 29,
    nota: 4.7,
    avaliacoes: 4515,
    estoque: true,
    full: true,
    descricao: "Para quem quer um kit completo para jogar e trabalhar, com teclado e mouse iluminados e layout ABNT2.",
    publico: "quem joga e trabalha na mesma mesa",
    pros: [
      "Teclado e mouse no mesmo kit",
      "Iluminação RGB",
      "Layout ABNT2 com teclado numérico"
    ],
    atencao: "Confira no anúncio o tipo de tecla, o nível de ruído e o tamanho do teclado antes de comprar.",
    testado: false,
    destaque: null
  },
  {
    nome: "Mouse gamer sem fio",
    pasta: "mouse-gamer-sem-fio",
    nicho: "Games",
    emoji: "🖱️",
    imagem: "",
    link: "https://meli.la/1TTwFTw",
    preco: "R$ 20,90",
    precoAnterior: "R$ 49,90",
    desconto: 58,
    nota: 4.8,
    avaliacoes: 6294,
    estoque: true,
    full: true,
    descricao: "Para jogar com mais liberdade de movimento e menos cabos na mesa. O ajuste de sensibilidade ajuda em estilos diferentes de jogo.",
    publico: "quem quer uma mesa mais limpa para jogar",
    pros: [
      "Conexão sem fio",
      "Ajuste de sensibilidade",
      "Formato leve"
    ],
    atencao: "A autonomia varia com o uso e a iluminação. Confira se o modelo acompanha receptor USB ou usa apenas Bluetooth.",
    testado: false,
    destaque: null
  },
  {
    nome: "Caixa Amplificada Connect Lights Cm-400 Mondial Cor Preto",
    pasta: "caixa-de-som-bluetooth-portatil",
    nicho: "Eletrônicos",
    emoji: "🔊",
    imagem: "",
    link: "https://meli.la/1K3Wtax",
    preco: "R$ 500,96",
    precoAnterior: "R$ 806,90",
    desconto: 37,
    nota: 4.8,
    avaliacoes: 42546,
    estoque: true,
    full: true,
    descricao: "Para levar música para o quarto, a sala ou a área externa sem depender do som do celular.",
    publico: "quem quer som portátil para casa ou viagem",
    pros: [
      "Conexão Bluetooth",
      "Tamanho portátil",
      "Bateria para usar fora da tomada"
    ],
    atencao: "Potência, autonomia e resistência à água variam. Confira a classificação IP e o tempo de bateria no anúncio.",
    testado: false,
    destaque: null
  },
  {
    nome: "Suporte Monitor Preto Pc Gamer Base Informática Prateleira",
    pasta: "suporte-monitor-preto-pc-gamer-base-informatica-prateleira",
    nicho: "Eletrônicos",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/2Sf2jqQ",
    preco: "R$ 76,00",
    precoAnterior: "R$ 119,90",
    desconto: 36,
    nota: 4.2,
    avaliacoes: 351,
    estoque: true,
    full: true,
    descricao: "Suporte de mesa para monitor em MDP de 15 mm, com 100 cm de largura e 15 cm de altura. Tem prateleira inferior para teclado, controles e acessórios e suporta até 35 kg.",
    publico: "quem trabalha ou joga no PC e quer elevar o monitor e liberar espaço na mesa",
    pros: [
      "Estrutura em MDP de 15 mm",
      "Suporta até 35 kg e monitores de até 32 polegadas",
      "Prateleira inferior para teclado e acessórios"
    ],
    atencao: "A altura é fixa de 15 cm e a base tem 100 cm de largura: confira as medidas da sua mesa e do monitor antes de comprar.",
    testado: false,
    destaque: null
  },
  {
    nome: "Jogo Gta 5 Ps5 - Grand Theft Auto V Ps5 Mídia Física",
    pasta: "jogo-gta-5-ps5-grand-theft-auto-v-ps5-midia-fisica",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/31uD98N",
    preco: "R$ 149,96",
    precoAnterior: "R$ 189,83",
    desconto: 21,
    nota: 4.8,
    avaliacoes: 13328,
    estoque: true,
    full: true,
    descricao: "Grand Theft Auto V para PlayStation 5 em mídia física. Inclui o modo história de Michael, Franklin e Trevor em Los Santos e o acesso ao GTA Online.",
    publico: "quem quer jogar GTA V e GTA Online no PlayStation 5",
    pros: [
      "Modo história e GTA Online",
      "Mídia física para PlayStation 5",
      "Versão com visual aprimorado para o console"
    ],
    atencao: "O GTA Online exige conexão com a internet e conta na Rockstar. Confira no anúncio a região e o idioma do disco antes de comprar.",
    testado: false,
    destaque: null
  },
  {
    nome: "Extensão Filtro de Linha B-MAX BM-10PD Turbo PD Régua 5 Tomadas USB-C Indução",
    pasta: "extensao-filtro-linha-turbo-pd-regua-5-tomadas-usb-c-inducao",
    nicho: "Eletrônicos",
    emoji: "🔌",
    imagem: "",
    link: "https://meli.la/1sR99wD",
    preco: "R$ 72,25",
    nota: 4.9,
    avaliacoes: 432,
    estoque: true,
    full: true,
    descricao: "Régua B-MAX BM-10PD com 5 tomadas (3 de 10 A e 2 de 20 A), 3 portas USB-A, 3 USB-C e carregador por indução de 10 W. Tem cabo de 2 m, é bivolt (110–220 V) e traz proteção contra sobrecarga, curto-circuito, superaquecimento e surtos de tensão (DPS).",
    publico: "quem quer concentrar tomadas, carregadores USB e carregamento sem fio em um só ponto",
    pros: [
      "5 tomadas: 3 de 10 A e 2 de 20 A",
      "3 USB-A, 3 USB-C e indução de 10 W",
      "Proteção contra surtos, sobrecarga e superaquecimento",
      "Cabo de 2 m e bivolt automático 110–220 V"
    ],
    atencao: "O plugue de entrada é de 10 A: as tomadas de 20 A não aumentam o limite do cabo. Some o consumo dos aparelhos antes de ligar equipamentos de alta potência. As portas USB-C somam 10,5 W e a indução, 10 W — não espere carregamento rápido de notebook.",
    testado: false,
    destaque: null
  },
  {
    nome: "Fone de Ouvido Gamer In-ear Vellon TWS Bluetooth 5.0, com Microfone e Estojo de Carregamento",
    pasta: "fone-de-ouvido-gamer-in-ear-vellon-tws-bluetooth-5-0",
    nicho: "Games",
    emoji: "🎧",
    imagem: "",
    link: "https://meli.la/1G3E6yA",
    preco: "R$ 38,90",
    precoAnterior: "R$ 78,90",
    desconto: 50,
    nota: 4.8,
    avaliacoes: 1000,
    estoque: true,
    full: false,
    descricao: "Para jogar, ouvir música e atender chamadas sem fio no celular, no PC ou no notebook. O estojo de carregamento guarda os fones e ajuda a levar o conjunto na mochila.",
    publico: "quem quer um fone sem fio para jogar e ouvir música no dia a dia",
    pros: [
      "Bluetooth 5.0",
      "Microfone integrado",
      "Estojo de carregamento"
    ],
    atencao: "A autonomia e o alcance do Bluetooth variam com o uso. Confira no anúncio o tempo de bateria e se o estojo acompanha cabo de carregamento.",
    testado: false,
    destaque: null
  },
  {
    nome: "Controle Microsoft Wireless Carbon Black para Xbox Series X|S e PC",
    pasta: "controle-microsoft-wireless-carbon-black-para-xbox-series-x-s-e-pc",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/2eNZ7RC",
    preco: "R$ 373,41",
    precoAnterior: "R$ 499,99",
    desconto: 25,
    estoque: true,
    full: false,
    descricao: "Controle sem fio Microsoft para Xbox Series X|S e PC, com conexão Bluetooth e USB-C. O formato ergonômico e os botões conhecidos dos controles Xbox funcionam no console e no computador.",
    publico: "quem joga no Xbox Series X|S ou no PC",
    pros: [
      "Modelo Microsoft Wireless",
      "Conexão Bluetooth e USB-C",
      "Compatível com Xbox Series X|S e PC"
    ],
    atencao: "Confira no anúncio se o produto é original, se acompanha pilhas e cabo USB-C e se o vendedor é loja oficial. No PC, computadores sem Bluetooth precisam de um adaptador.",
    testado: false,
    destaque: null
  },
  {
    nome: "Console digital Sony Playstation 5 Ps5 Slim + 2 jogos Astro Bot e Gt7 - branco 825 GB",
    pasta: "console-digital-sony-playstation-5-ps5-slim-2-jogos-astro-bot-e-gt7-branco-825",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/1vo3q2Q",
    preco: "R$ 5.841,00",
    nota: 4.9,
    avaliacoes: 25,
    estoque: true,
    full: false,
    descricao: "Console PlayStation 5 Slim digital na cor branca, com 825 GB de armazenamento, um controle DualSense e os jogos Astro Bot e Gran Turismo 7 incluídos no pacote. As imagens mostram a caixa do bundle, o console sem leitor de disco e o controle. Confira no anúncio como os dois jogos são entregues.",
    publico: "quem quer um PS5 Slim digital com dois jogos para começar a jogar",
    pros: [
      "PS5 Slim digital com 825 GB",
      "Acompanha um controle DualSense",
      "Inclui Astro Bot e Gran Turismo 7",
      "Console branco, sem leitor de disco"
    ],
    atencao: "O console é digital e não tem leitor de disco. Confira no anúncio se Astro Bot e Gran Turismo 7 vêm como códigos digitais ou mídia física, a região da conta e a garantia. As imagens mostram a caixa do bundle; confirme o conteúdo exato antes de comprar.",
    testado: false,
    destaque: null
  },
  {
    nome: "Console Xbox Series S 512gb Branco - Rrs-00006 Branco",
    pasta: "console-xbox-series-s-512gb-branco-rrs-00006-branco",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/1Ee51vY",
    preco: "R$ 3.665,00",
    precoAnterior: "R$ 3.899,00",
    desconto: 6,
    estoque: true,
    full: false,
    descricao: "Console Xbox Series S com SSD de 512 GB na cor branca, acompanhado de um controle sem fio. É a porta de entrada para a geração Xbox Series X|S, com jogos digitais, Quick Resume e retrocompatibilidade com títulos de Xbox One e Xbox 360.",
    publico: "quem quer entrar na geração Xbox com um console compacto e digital",
    pros: [
      "SSD de 512 GB",
      "Console compacto e silencioso",
      "Acompanha um controle sem fio"
    ],
    atencao: "O Series S é totalmente digital: não tem leitor de disco, então os jogos precisam ser baixados da loja. Confira no anúncio a garantia, a região do console e se o controle acompanha pilhas.",
    testado: false,
    destaque: null
  },
  {
    nome: "Carregador Turbo 40W para iPhone 11 12 13 14 Pro Max USB Branco",
    pasta: "carregador-turbo-40w-para-iphone-11-12-13-14-pro-max-usb-branco",
    nicho: "Eletrônicos",
    emoji: "🔌",
    imagem: "",
    link: "https://meli.la/2KMuehS",
    preco: "R$ 39,99",
    precoAnterior: "R$ 49,99",
    desconto: 20,
    nota: 4.8,
    avaliacoes: 10000,
    estoque: true,
    full: false,
    descricao: "Carregador turbo de 40 W com duas portas, USB-C e USB-A, para carregar dois aparelhos ao mesmo tempo. O anúncio mostra cabo de 1 m com conector Lightning, compatível com iPhone 8 ao 14, e fonte bivolt automática de 100–240 V. Tem nota 4,8 e mais de 10 mil vendidos.",
    publico: "quem quer um carregador extra para o iPhone ou para levar na mochila",
    pros: [
      "Duas portas: USB-C e USB-A",
      "Carrega dois dispositivos ao mesmo tempo",
      "Bivolt automático 100–240 V"
    ],
    atencao: "A potência de 40 W é a anunciada para o conjunto; o iPhone pode limitar a velocidade de carga. Confira na descrição se o cabo de 1 m acompanha, o tipo de conector e a garantia. As imagens mostram o selo ANATEL 02606-23-13363.",
    testado: false,
    destaque: null
  },
  {
    nome: "SSD Kingston NV3 1 TB M.2 NVMe PCIe 4.0 x4 para PC e PS5",
    pasta: "ssd-kingston-nv3-1-tb-m2-nvme-pcie-4-0-x4-para-pc-e-ps5",
    nicho: "Eletrônicos",
    emoji: "💾",
    imagem: "",
    link: "https://meli.la/2JsgSM7",
    preco: "R$ 1.249,00",
    nota: 4.9,
    avaliacoes: 5000,
    estoque: true,
    full: false,
    descricao: "SSD Kingston NV3 de 1 TB no formato M.2 2280, com interface PCIe 4.0 x4 e NVMe. Serve para dar mais espaço e velocidade ao PC e também para o slot M.2 do PlayStation 5. O anúncio tem nota 4,9 e mais de 5 mil vendidos.",
    publico: "quem quer mais espaço e velocidade no PC ou no PS5",
    pros: [
      "1 TB no formato M.2 2280",
      "PCIe 4.0 x4 com NVMe",
      "Compatível com PC e com o slot M.2 do PS5"
    ],
    atencao: "No PS5, é preciso usar um dissipador (heatsink) de M.2 e o console precisa ter o slot NVMe; confira se o anúncio inclui o dissipador. A velocidade e a durabilidade variam com o uso; confirme a garantia e se o produto é original Kingston. As imagens mostram o modelo SNV3S/1000G.",
    testado: false,
    destaque: null
  },
  {
    nome: "Adaptador Hub USB-C 8 em 1 PDO Cabo tipo C com HDMI 4K, RJ45 Ethernet e Leitor de Cartão para MacBook, iPad, Notebook, Tablet e PC",
    pasta: "adaptador-hub-usb-c-8-em-1-pdo-cabo-tipo-c-hdmi-4k-rj45-ethernet-leitor-de-cartao",
    nicho: "Eletrônicos",
    emoji: "🔌",
    imagem: "",
    link: "https://meli.la/2UUJ7FX",
    preco: "R$ 46,42",
    precoAnterior: "R$ 69,90",
    desconto: 33,
    estoque: true,
    full: false,
    descricao: "Hub USB-C de 8 portas da PDO que transforma uma única entrada USB-C em HDMI 4K, rede RJ45, duas USB-A 3.0, uma USB-C 3.1, leitor SD e microSD e uma porta USB-C PD de até 100 W. O corpo de alumínio ajuda a dissipar o calor e deixa a mesa mais organizada.",
    publico: "quem usa notebook, tablet ou celular com USB-C e precisa de mais portas",
    pros: [
      "HDMI 4K, RJ45 e leitor SD/microSD",
      "Duas USB-A 3.0 e uma USB-C 3.1",
      "Passagem de carga USB-C PD de até 100 W",
      "Corpo de alumínio"
    ],
    atencao: "A porta USB-C PD serve para carregar o notebook, não para dados. A resolução de 4K e a velocidade da rede dependem do aparelho e do cabo: confirme no anúncio a potência de carga, o padrão da Ethernet e se o seu dispositivo tem saída de vídeo pelo USB-C.",
    testado: false,
    destaque: null
  },
  {
    nome: "Cadeira gamer e escritório x-ray fit com led rgb ergonômica cor preta material do estofamento couro sintético",
    pasta: "cadeira-gamer-e-escritorio-x-ray-fit-com-led-rgb-ergonomica-cor-preta-couro-sintetico",
    nicho: "Games",
    emoji: "🪑",
    imagem: "",
    link: "https://meli.la/1ZnsWrk",
    preco: "R$ 588,79",
    precoAnterior: "R$ 999,90",
    desconto: 41,
    nota: 4.8,
    avaliacoes: 1000,
    estoque: true,
    full: false,
    descricao: "Para quem passa horas jogando ou trabalhando e quer uma cadeira com encosto alto, almofadas de cabeça e lombar e iluminação RGB. As fotos mostram apoio para os pés retrátil, encosto reclinável, ajuste de altura e um controle remoto para trocar as cores e os modos da luz. O estofamento é em couro sintético na cor preta.",
    publico: "quem quer uma cadeira gamer para jogar e trabalhar no PC",
    pros: [
      "Iluminação RGB com controle remoto",
      "Encosto reclinável e apoio para os pés",
      "Almofadas de cabeça e lombar",
      "Ajuste de altura e base com rodízios"
    ],
    atencao: "Confira no anúncio a capacidade de peso, as medidas montadas e como a luz RGB é alimentada. O estofamento é em couro sintético; a durabilidade e o conforto dependem do uso e da montagem.",
    testado: false,
    destaque: null
  },
  {
    nome: "Fone Sem Fio Lenovo Gm2 Pro 5.3 Bluetooth - Touch - Gamer Preto Luz Azul",
    pasta: "fone-sem-fio-lenovo-gm2-pro-5-3-bluetooth-touch-gamer-preto-luz-azul",
    nicho: "Games",
    emoji: "🎧",
    imagem: "",
    link: "https://meli.la/2Ry2wyc",
    preco: "R$ 78,08",
    nota: 4.8,
    avaliacoes: 100000,
    estoque: true,
    full: true,
    descricao: "Fone de ouvido sem fio in-ear da Lenovo, modelo GM2 Pro, com Bluetooth 5.3 e acabamento preto com luz azul nos fones e no estojo. Tem modo gamer de baixa latência, som com graves reforçados e controles por toque para reproduzir, pausar, atender chamadas, trocar músicas e alternar entre os modos. O estojo de carregamento tem bateria de 350 mAh, recarrega os fones automaticamente e acompanha cabo USB-C; as imagens mostram até 5 horas de uso por carga e até 30 horas com o estojo.",
    publico: "quem quer um fone sem fio para jogar, ouvir música e atender chamadas no celular, tablet, notebook ou PC",
    pros: [
      "Bluetooth 5.3",
      "Modo gamer com baixa latência (até 45 ms)",
      "Controles por toque",
      "Estojo com luz azul e bateria de 350 mAh",
      "Até 5 h por carga e até 30 h com o estojo"
    ],
    atencao: "A autonomia de até 5 horas por carga e até 30 horas com o estojo é a informada pelo anúncio e varia com o volume e o uso do modo gamer. Confira no anúncio a garantia, os acessórios incluídos e o prazo de entrega para o seu CEP.",
    testado: false,
    destaque: null
  },
  {
    nome: "2 Analógico Magnético TMR Melhor Q Hall Effect Controle PS5",
    pasta: "2-analogico-magnetico-tmr-melhor-q-hall-effect-controle-ps5",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/1EdjpiJ",
    preco: "R$ 52,37",
    precoAnterior: "R$ 73,99",
    desconto: 29,
    nota: 4.8,
    avaliacoes: 1000,
    estoque: true,
    full: false,
    descricao: "Par de módulos de analógico magnético TMR para o controle DualSense do PS5. A tecnologia usa sensores magnéticos sem contato físico entre as peças, o que reduz o desgaste e o drift com o tempo. As imagens mostram as duas peças e o controle DualSense.",
    publico: "quem quer substituir os analógicos do controle PS5 e reduzir o drift",
    pros: [
      "Par com 2 módulos",
      "Sensor magnético TMR",
      "Compatível com DualSense do PS5",
      "Proposta de reduzir desgaste e drift"
    ],
    atencao: "A compatibilidade é somente com controles do PS5 (DualSense), segundo o anúncio. A troca exige abrir o controle e pode exigir solda; confira no anúncio o que acompanha o kit, se o modelo serve na sua versão do controle e se a instalação afeta a garantia.",
    testado: false,
    destaque: null
  },
  {
    nome: "Sony PlayStation Store Gift Card R$ 150 (Digital)",
    pasta: "sony-playstation-store-gift-card-r-150-digital",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/1BqmPKM",
    preco: "R$ 150,00",
    nota: 5,
    avaliacoes: 50000,
    estoque: true,
    full: false,
    descricao: "Cartão-presente digital da PlayStation Store no valor de R$ 150, na versão Brasil. O código digital é enviado após a compra e pode ser resgatado na PlayStation Store para comprar jogos e conteúdos digitais, conforme as regras da loja.",
    publico: "quem joga no PlayStation e quer adicionar R$ 150 de crédito à conta brasileira da PlayStation Store",
    pros: [
      "Crédito de R$ 150 na PlayStation Store",
      "Entrega digital por código",
      "Versão Brasil, para conta brasileira"
    ],
    atencao: "É um produto digital, sem envio de cartão físico: confira no anúncio a região da conta (Brasil), o prazo de envio do código e as regras de validade. O valor fica disponível na carteira da PlayStation Store e não pode ser sacado nem trocado por dinheiro.",
    testado: false,
    destaque: null
  },
  {
    nome: "Kit 4 Grip Protetor Analógico Compatível Ps3 Ps4 Ps5 Xbox",
    pasta: "kit-4-grip-protetor-analogico-compativel-ps3-ps4-ps5-xbox",
    nicho: "Games",
    emoji: "🎮",
    imagem: "",
    link: "https://meli.la/1FVECub",
    preco: "R$ 19,02",
    precoAnterior: "R$ 24,90",
    desconto: 23,
    nota: 4.9,
    avaliacoes: 1000,
    estoque: true,
    full: true,
    descricao: "Kit com 4 grips protetores para analógicos de controle, com superfície texturizada antiderrapante e anel azul. A instalação é simples: vire o grip do avesso e encaixe sobre o analógico. As imagens mostram o acessório em controles de PS5, PS4, Xbox One, PS3, Xbox 360 e Switch; os controles servem de demonstração e não acompanham o produto.",
    publico: "quem quer melhorar a aderência dos analógicos e ajudar a proteger os controles de PS5, PS4, PS3, Xbox ou Switch",
    pros: [
      "Kit com 4 unidades",
      "Superfície texturizada antiderrapante",
      "Ajuda a proteger os analógicos",
      "Fácil instalação: vire o grip do avesso e encaixe"
    ],
    atencao: "Confira no anúncio a compatibilidade com o modelo exato do seu controle e a cor enviada. O título cita PS3, PS4, PS5 e Xbox, e as imagens também mostram Xbox 360, Xbox One e Switch. Os controles das fotos são apenas para demonstração.",
    testado: false,
    destaque: null
  }
];

/* ============================================================
   A partir daqui você não precisa editar.
   ============================================================ */

/* Até 9 produtos podem aparecer em "Destaques da vitrine". */
const MAX_DESTAQUES = 9;

/* Contador de cliques: mesmo serviço do contador de visitas, sem cookies. */
const ABACUS = "https://abacus.jasoncameron.dev";
const HOSTS_OFICIAIS = new Set(["felpsgames.com.br", "www.felpsgames.com.br"]);

const state = {
  busca: "",
  categoria: "Todos",
  ordem: "destaques",
  ofertas: {},
  ultimaRecomendacao: null
};

const $ = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function emojiHtml(emoji, classe = "") {
  const caractere = String(emoji || EMOJI_PADRAO);
  const arquivo = EMOJIS[caractere] || EMOJIS[EMOJI_PADRAO];
  const classes = classe ? `emoji ${classe}` : "emoji";
  return `<span class="${classes}" aria-hidden="true"><img src="${arquivo}" alt="" width="36" height="36" loading="lazy" decoding="async" onerror="this.src='assets/emojis/1f6d2.svg'; this.onerror=null;" /></span>`;
}

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function chaveImagem(value) {
  return normalize(value);
}

function chaveProduto(produto) {
  // "pasta" é estável; o nome pode mudar sem perder a galeria.
  return chaveImagem(produto.pasta || produto.nome);
}

function hashChave(texto) {
  // FNV-1a de 32 bits: chave curta e estável para o contador do Abacus.
  let hash = 2166136261;
  const valor = String(texto || "");
  for (let i = 0; i < valor.length; i += 1) {
    hash ^= valor.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function registrarClique(hashProduto, origem) {
  if (!HOSTS_OFICIAIS.has(window.location.hostname) || !hashProduto) return;

  const sufixo = origem === "destaque" ? "d" : "l";
  const chave = `clique-${hashProduto}-${sufixo}`;
  const url = `${ABACUS}/hit/${encodeURIComponent("felpsgames.com.br")}/${chave}`;

  try {
    // keepalive permite concluir o registro mesmo com a navegação para o Mercado Livre.
    fetch(url, {
      method: "GET",
      mode: "no-cors",
      cache: "no-store",
      credentials: "omit",
      keepalive: true
    }).catch(() => {});
  } catch {
    // Se o contador estiver indisponível, a compra continua normalmente.
  }
}

function precoNumero(preco) {
  const limpo = String(preco || "").replace(/[^\d,]/g, "").replace(",", ".");
  return Number(limpo) || 0;
}

function formatarMoeda(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function ofertaDoProduto(produto) {
  const ofertas = state.ofertas || {};
  return ofertas[produto.pasta] || null;
}

function formatarData(iso) {
  const partes = String(iso || "").split("-").map(Number);
  if (partes.length !== 3 || !partes[0]) return "";
  const data = new Date(partes[0], partes[1] - 1, partes[2]);
  return data.toLocaleDateString("pt-BR");
}

/* ============================================================
   BUSCA INTELIGENTE
   Sinônimos, leitura de orçamento e relevância. Tudo local.
   ============================================================ */

const PALAVRAS_VAZIAS = new Set([
  "a", "as", "o", "os", "de", "da", "das", "do", "dos", "e", "em",
  "na", "nas", "no", "nos", "para", "por", "com", "um", "uma", "uns",
  "umas", "que", "seu", "sua", "ao", "aos", "sem"
]);

const SINONIMOS_BUSCA = {
  controle: ["joystick", "manete", "gamepad"],
  controles: ["controle", "joystick", "manete", "gamepad"],
  joystick: ["controle", "manete", "gamepad"],
  manete: ["controle", "joystick", "gamepad"],
  headset: ["fone", "fones", "microfone", "audio"],
  fone: ["headset", "fones", "audio", "microfone"],
  fones: ["fone", "headset", "audio"],
  audio: ["fone", "headset", "som", "microfone"],
  teclado: ["kit", "mecanico", "periferico"],
  mouse: ["periferico", "kit"],
  periferico: ["teclado", "mouse", "controle"],
  console: ["videogame", "playstation", "xbox", "ps5"],
  videogame: ["console", "jogo", "playstation", "xbox"],
  ps5: ["playstation", "console", "sony", "dualsense"],
  ps4: ["playstation", "console", "sony"],
  playstation: ["ps5", "ps4", "console", "sony"],
  xbox: ["console", "microsoft", "series"],
  jogo: ["jogos", "gta", "midia", "fisica"],
  jogos: ["jogo", "gta", "midia"],
  gta: ["rockstar", "vice", "los", "santos"],
  som: ["caixa", "alto", "falante", "bluetooth", "musica"],
  caixa: ["som", "bluetooth", "musica"],
  musica: ["som", "audio", "caixa"],
  carregador: ["fonte", "turbo", "usb", "energia", "iphone"],
  fonte: ["carregador", "energia"],
  hub: ["adaptador", "usb", "portas", "hdmi", "ethernet"],
  adaptador: ["hub", "usb", "hdmi"],
  ssd: ["armazenamento", "nvme", "memoria", "kingston"],
  armazenamento: ["ssd", "nvme", "memoria"],
  cadeira: ["assento", "escritorio", "ergonomica", "conforto"],
  suporte: ["monitor", "mesa", "prateleira"],
  monitor: ["suporte", "tela", "mesa"],
  energia: ["tomada", "carregador", "extensao", "filtro"],
  bluetooth: ["wireless"],
  wireless: ["bluetooth"],
  barato: ["custo", "beneficio", "desconto"],
  custo: ["barato", "beneficio", "desconto"],
  beneficio: ["custo", "barato"]
};

// Quando a busca pede uma categoria clara, restringe o resultado a ela.
// Plataformas e marcas ficam de fora para não esconder itens compatíveis.
const TIPO_POR_TERMO = {
  controle: "controle",
  controles: "controle",
  joystick: "controle",
  manete: "controle",
  gamepad: "controle",
  headset: "audio",
  headphone: "audio",
  fone: "audio",
  fones: "audio",
  teclado: "periferico",
  mouse: "periferico",
  kit: "periferico",
  console: "console",
  videogame: "console",
  jogo: "jogo",
  jogos: "jogo",
  gta: "jogo",
  cadeira: "cadeira",
  suporte: "suporte",
  monitor: "suporte",
  ssd: "armazenamento",
  nvme: "armazenamento",
  hub: "hub",
  adaptador: "hub",
  carregador: "energia",
  fonte: "energia",
  extensao: "energia",
  regua: "energia",
  caixa: "som",
  som: "som"
};

const REGEX_ORCAMENTO = /(?:(?:at[eé]|abaixo de|menos de|no m[aá]ximo|max\.?)\s*(?:r\$\s*)?|r\$\s*)(\d{1,3}(?:\.\d{3})*(?:,\d{2})?|\d+(?:[.,]\d{1,2})?)/i;

function numeroOrcamento(valor) {
  let texto = String(valor || "").trim();

  // Formato brasileiro (1.500 / 1.500,00) tem ponto de milhar.
  // Formato com ponto decimal (100.50) é mantido como decimal.
  if (/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(texto)) {
    texto = texto.replace(/\./g, "").replace(",", ".");
  } else {
    texto = texto.replace(",", ".");
  }

  const numero = Number(texto);
  return Number.isFinite(numero) ? numero : null;
}

function analisarBusca(texto) {
  const original = String(texto || "");
  const achado = original.match(REGEX_ORCAMENTO);
  const orcamento = achado ? numeroOrcamento(achado[1]) : null;
  const semValor = (achado
    ? original.replace(achado[0], " ").replace(/\b(reais?|conto|pilas?)\b/gi, " ")
    : original
  ).replace(/\bsem\s+fio\b/gi, " bluetooth ");

  const termos = normalize(semValor)
    .split(" ")
    .filter((termo) => termo.length >= 2 && !PALAVRAS_VAZIAS.has(termo));

  const tipos = new Set();
  for (const termo of termos) {
    const tipo = TIPO_POR_TERMO[termo];
    if (tipo) tipos.add(tipo);
  }

  return {
    termos,
    tipo: tipos.size === 1 ? [...tipos][0] : null,
    orcamento: orcamento && orcamento > 0 ? orcamento : null,
    trechoOrcamento: achado ? achado[0] : ""
  };
}

function gruposDaBusca(termos) {
  return termos.map((termo) => {
    const grupo = new Set([termo]);
    for (const extra of SINONIMOS_BUSCA[termo] || []) {
      for (const parte of normalize(extra).split(" ")) {
        if (parte) grupo.add(parte);
      }
    }
    return [...grupo];
  });
}

function textoDoProduto(produto) {
  return ` ${normalize([
    produto.nome,
    produto.nicho,
    produto.descricao,
    produto.publico,
    (produto.pros || []).join(" ")
  ].join(" "))} `;
}

function produtoCombinaBusca(produto, grupos) {
  const alvo = textoDoProduto(produto);
  return grupos.every((grupo) => grupo.some((termo) => alvo.includes(` ${termo} `)));
}

function pontuarBusca(produto, grupos) {
  const nomeBase = normalize(produto.nome);
  const nome = ` ${nomeBase} `;
  let pontos = 0;

  for (const grupo of grupos) {
    pontos += grupo.some((termo) => nome.includes(` ${termo} `)) ? 2 : 1;
  }

  // Quem começa pelo termo digitado é mais específico que um kit ou
  // um título de marketplace que só cita a palavra no meio.
  const termoPrincipal = grupos[0] && grupos[0][0];
  if (termoPrincipal && nomeBase.startsWith(`${termoPrincipal} `)) {
    pontos += 1;
  }

  return pontos;
}

function atualizarOrcamentoVisivel(orcamento) {
  const caixa = $("budgetHint");
  if (!caixa) return;

  if (!orcamento) {
    caixa.hidden = true;
    caixa.innerHTML = "";
    return;
  }

  caixa.hidden = false;
  caixa.innerHTML = `<span>Orçamento: até ${escapeHtml(formatarMoeda(orcamento))}</span><button type="button" data-limpar-orcamento aria-label="Remover filtro de orçamento">×</button>`;
}

/* ============================================================
   ASSISTENTE DE COMPRA
   Ranking local, explicável e sem enviar dados para fora.
   ============================================================ */

const USOS_POR_TIPO = {
  controle: ["jogar"],
  audio: ["jogar", "musica", "trabalho", "celular"],
  periferico: ["jogar", "trabalho", "mesa"],
  console: ["jogar"],
  jogo: ["jogar"],
  cadeira: ["jogar", "trabalho", "mesa"],
  suporte: ["trabalho", "mesa", "jogar"],
  som: ["musica", "celular"],
  energia: ["trabalho", "mesa", "celular"],
  hub: ["trabalho", "mesa", "celular"],
  armazenamento: ["jogar", "trabalho"],
  reparo: [],
  acessorio: []
};

const ROTULOS_USO = {
  jogar: "jogar",
  trabalho: "trabalhar ou estudar",
  musica: "ouvir música e ver vídeos",
  mesa: "melhorar a mesa",
  celular: "usar no celular e no dia a dia"
};

const ROTULOS_PLATAFORMA = {
  pc: "PC / notebook",
  playstation: "PlayStation 5",
  xbox: "Xbox",
  celular: "celular / tablet"
};

const ROTULOS_PRIORIDADE = {
  custo: "custo-benefício",
  nota: "melhor nota",
  desconto: "maior desconto",
  frete: "frete grátis / envio Full"
};

function tipoDoProduto(produto) {
  // O nome manda: descrições de marketplace citam "jogo", "console" e
  // "controle" como acessório e acabam classificando o produto errado.
  const nome = normalize(produto.nome);

  if (/\banalogico\b|\bmodulo\b|hall effect|\btmr\b/.test(nome)) return "reparo";
  if (/\bconsole\b/.test(nome)) return "console";
  if (/\bjogo\b|\bgta\b|grand theft auto/.test(nome)) return "jogo";
  if (/\bcadeira\b/.test(nome)) return "cadeira";
  if (/\bsuporte\b/.test(nome) && /\bmonitor\b/.test(nome)) return "suporte";
  if (/\bssd\b|\bnvme\b/.test(nome)) return "armazenamento";
  if (/\bhub\b|\badaptador\b/.test(nome)) return "hub";
  if (/\bextensao\b|\bfiltro de linha\b|\btomada\b|\bregua\b|\bcarregador\b/.test(nome)) return "energia";
  if (/\bcaixa\b/.test(nome) && /\bamplificada\b|\bsom\b/.test(nome)) return "som";
  if (/\bteclado\b|\bmouse\b/.test(nome)) return "periferico";
  if (/\bcontrole\b|\bjoystick\b|\bmanete\b|\bgamepad\b/.test(nome)) return "controle";
  if (/\bheadset\b|\bfone\b/.test(nome)) return "audio";

  const texto = normalize(`${produto.descricao} ${produto.publico}`);
  if (/\bconsole\b/.test(texto)) return "console";
  if (/\bjogo\b|\bgta\b|grand theft auto/.test(texto)) return "jogo";
  if (/\bcadeira\b/.test(texto)) return "cadeira";
  if (/\bsuporte\b/.test(texto) && /\bmonitor\b/.test(texto)) return "suporte";
  if (/\bssd\b|\bnvme\b/.test(texto)) return "armazenamento";
  if (/\bhub\b|\badaptador\b/.test(texto)) return "hub";
  if (/\bextensao\b|\bfiltro de linha\b|\btomada\b|\bregua\b|\bcarregador\b/.test(texto)) return "energia";
  if (/\bcaixa\b/.test(texto) && /\bamplificada\b|\bsom\b/.test(texto)) return "som";
  if (/\bteclado\b|\bmouse\b/.test(texto)) return "periferico";
  if (/\bcontrole\b|\bjoystick\b|\bmanete\b|\bgamepad\b/.test(texto)) return "controle";
  if (/\bheadset\b|\bfone\b/.test(texto)) return "audio";
  return "acessorio";
}

function plataformasDoProduto(produto) {
  const texto = normalize([
    produto.nome,
    produto.descricao,
    produto.publico,
    (produto.pros || []).join(" ")
  ].join(" "));
  const lista = new Set();
  const tipo = tipoDoProduto(produto);

  if (/\bpc\b|\bnotebook\b|\bcomputador\b|\bdesktop\b|\bmacbook\b|\bwindows\b/.test(texto)) lista.add("pc");
  if (/\bps5\b|\bplaystation\s*5\b|\bdualsense\b/.test(texto)) lista.add("playstation");
  if (/\bxbox\b|\bseries\s*[xs]\b/.test(texto)) lista.add("xbox");
  if (/\bcelular\b|\bsmartphone\b|\biphone\b|\btablet\b|\bandroid\b|\bipad\b/.test(texto)) lista.add("celular");

  if (!lista.size) {
    if (tipo === "periferico") lista.add("pc");
    else if (["controle", "audio", "energia", "suporte", "acessorio"].includes(tipo)) lista.add("universal");
  }

  return [...lista];
}

function nomeResumido(produto) {
  const nome = String(produto.nome || "").replace(/\s+/g, " ").trim();
  const separador = nome.search(/\s[-–—]\s|,\s/);
  let base = separador > 24 ? nome.slice(0, separador) : nome;

  if (base.length > 64) base = `${base.slice(0, 61).trimEnd()}...`;
  return base;
}

function avaliarProduto(produto, preferencias) {
  const tipo = tipoDoProduto(produto);
  const usos = USOS_POR_TIPO[tipo] || [];
  const plataformas = plataformasDoProduto(produto);
  const preco = precoNumero(produto.preco);
  const nota = Number(produto.nota) || 0;
  const desconto = Number(produto.desconto) || 0;
  const oferta = ofertaDoProduto(produto);
  const freteGratis = Boolean(oferta && oferta.freteGratis);
  const motivos = [];
  let pontos = 0;

  // Uso (30 pontos).
  if (usos.includes(preferencias.uso)) {
    pontos += 30;
    motivos.push(`Ideal para ${ROTULOS_USO[preferencias.uso] || preferencias.uso}`);
  } else if (usos.length) {
    pontos += 8;
  }

  // Plataforma (20 pontos).
  let plataformaOk = false;
  if (preferencias.plataforma === "qualquer") {
    pontos += 20;
    plataformaOk = true;
  } else if (plataformas.includes(preferencias.plataforma)) {
    pontos += 20;
    plataformaOk = true;
    motivos.push(`Compatível com ${ROTULOS_PLATAFORMA[preferencias.plataforma]}`);
  } else if (plataformas.includes("universal")) {
    pontos += 10;
    motivos.push("Funciona em diferentes aparelhos");
  }

  // Orçamento (20 pontos).
  if (preferencias.orcamento <= 0) {
    pontos += 20;
  } else if (preco <= preferencias.orcamento) {
    pontos += 20;
    motivos.push(`Dentro do orçamento de ${formatarMoeda(preferencias.orcamento)}`);
  } else if (preco <= preferencias.orcamento * 1.2) {
    pontos += 8;
  }

  // Nota (15 pontos).
  pontos += (nota / 5) * 15;
  if (nota >= 4.7) {
    const notaTexto = nota.toLocaleString("pt-BR", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    });
    motivos.push(`Nota ${notaTexto} no anúncio`);
  }

  // Desconto (10 pontos).
  pontos += Math.min(10, desconto / 5);
  if (desconto >= 20) motivos.push(`${desconto}% de desconto`);

  // Envio (5 pontos).
  pontos += freteGratis ? 5 : produto.full ? 4 : 2;
  if (freteGratis) motivos.push("Frete grátis");
  else if (produto.full) motivos.push("Enviado pelo Mercado Livre");

  // Prioridade escolhida (10 pontos).
  if (preferencias.prioridade === "nota") {
    pontos += (nota / 5) * 10;
    if (nota >= 4.8) motivos.push("Uma das melhores notas da vitrine");
  } else if (preferencias.prioridade === "desconto") {
    pontos += Math.min(10, desconto / 6);
  } else if (preferencias.prioridade === "frete") {
    pontos += freteGratis ? 10 : produto.full ? 6 : 2;
  } else {
    pontos += Math.max(0, Math.min(10, 10 - preco / 700));
  }

  const percentual = Math.max(1, Math.min(99, Math.round((pontos / 110) * 100)));

  return {
    produto,
    percentual,
    motivos,
    plataformaOk,
    compativel: plataformaOk || plataformas.includes("universal"),
    preco,
    tipo
  };
}

function recomendarProdutos(preferencias) {
  const disponiveis = PRODUTOS.filter((produto) => produto.estoque !== false);
  const relevantes = disponiveis.filter((produto) => {
    const usos = USOS_POR_TIPO[tipoDoProduto(produto)] || [];
    return usos.includes(preferencias.uso);
  });
  const avaliados = (relevantes.length ? relevantes : disponiveis)
    .map((produto) => avaliarProduto(produto, preferencias))
    .sort((a, b) => b.percentual - a.percentual || a.preco - b.preco);

  const compativeis = preferencias.plataforma === "qualquer"
    ? avaliados
    : avaliados.filter((item) => item.compativel);
  const base = compativeis.length ? compativeis : avaliados;

  const dentroDoOrcamento = preferencias.orcamento > 0
    ? base.filter((item) => item.preco <= preferencias.orcamento)
    : base;
  const lista = (dentroDoOrcamento.length ? dentroDoOrcamento : base).slice(0, 3);

  return {
    lista,
    semDentroDoOrcamento: preferencias.orcamento > 0 && dentroDoOrcamento.length === 0,
    poucosDentroDoOrcamento:
      preferencias.orcamento > 0 &&
      dentroDoOrcamento.length > 0 &&
      dentroDoOrcamento.length < 3,
    semPlataforma:
      preferencias.plataforma !== "qualquer" &&
      compativeis.length === 0,
    indisponiveis: PRODUTOS.filter((produto) => produto.estoque === false).length
  };
}

function renderAssistente(preferencias, opcoes = {}) {
  const resultados = $("assistantResults");
  if (!resultados) return;

  state.ultimaRecomendacao = preferencias;
  const resultado = recomendarProdutos(preferencias);
  const rotuloUso = ROTULOS_USO[preferencias.uso] || preferencias.uso;
  const rotuloPlataforma = preferencias.plataforma === "qualquer"
    ? "qualquer plataforma"
    : ROTULOS_PLATAFORMA[preferencias.plataforma];
  const rotuloOrcamento = preferencias.orcamento > 0
    ? `até ${formatarMoeda(preferencias.orcamento)}`
    : "sem limite de orçamento";
  const rotuloPrioridade = ROTULOS_PRIORIDADE[preferencias.prioridade] || preferencias.prioridade;

  let resumo = `Seleção para ${rotuloUso} · ${rotuloPlataforma} · ${rotuloOrcamento}. Prioridade: ${rotuloPrioridade}.`;
  if (resultado.semDentroDoOrcamento) {
    resumo += " Nenhum produto ficou dentro do orçamento; mostro as opções mais próximas.";
  } else if (resultado.poucosDentroDoOrcamento) {
    const quantidade = resultado.lista.length;
    resumo += quantidade === 1
      ? " Só 1 produto ficou dentro do orçamento."
      : ` Só ${quantidade} produtos ficaram dentro do orçamento.`;
  }
  if (resultado.semPlataforma) {
    resumo += ` Não há item específico para ${ROTULOS_PLATAFORMA[preferencias.plataforma]}; estas são as melhores alternativas.`;
  }

  const cartoes = resultado.lista.map((item, indice) => {
    const { produto, percentual, motivos } = item;
    const imagem = imagensDoProduto(produto)[0] || "";
    const capa = imagem
      ? `${emojiHtml(produto.emoji)}<img src="${escapeHtml(imagem)}" alt="" width="88" height="88" loading="lazy" decoding="async" onerror="this.remove();" />`
      : emojiHtml(produto.emoji);
    const desconto = Number(produto.desconto) || 0;
    const seloDesconto = desconto > 0 ? `<span>${desconto}% OFF</span>` : "";
    const link = produto.estoque === false || isPlaceholder(produto.link)
      ? ""
      : `<a class="btn btn--dark btn--sm" href="${escapeHtml(produto.link)}" rel="sponsored noopener noreferrer" data-afiliado="true" data-clique="${hashChave(chaveProduto(produto))}" data-origem="assistente">Comprar <span aria-hidden="true">↗</span></a>`;
    const motivosHtml = motivos
      .slice(0, 4)
      .map((motivo) => `<li>${escapeHtml(motivo)}</li>`)
      .join("");

    return `<article class="assistant-card" data-recomendado="${escapeHtml(produto.pasta)}">
      <span class="assistant-rank" aria-hidden="true">${indice + 1}º</span>
      <div class="assistant-thumb" aria-hidden="true">${capa}</div>
      <div class="assistant-card-body">
        <div class="assistant-card-top">
          <h4>${escapeHtml(nomeResumido(produto))}</h4>
          <span class="assistant-match">${percentual}% de match</span>
        </div>
        <p class="assistant-price">${escapeHtml(produto.preco)} ${seloDesconto}</p>
        <ul class="assistant-reasons">${motivosHtml}</ul>
        <div class="assistant-actions">
          <button class="btn btn--ghost btn--sm" type="button" data-revelar="${escapeHtml(produto.pasta)}">Ver na vitrine</button>
          ${link}
        </div>
      </div>
    </article>`;
  }).join("");

  const avisoEstoque = resultado.indisponiveis
    ? `${resultado.indisponiveis} produto sem estoque ficou fora da recomendação. `
    : "";

  resultados.hidden = false;
  resultados.innerHTML = `<div class="assistant-results-head">
      <div>
        <span class="tag">Recomendação inteligente</span>
        <h3>Top ${resultado.lista.length} para você</h3>
        <p>${escapeHtml(resumo)}</p>
      </div>
      <button class="btn btn--ghost btn--sm" type="button" data-reiniciar>Refazer</button>
    </div>
    <div class="assistant-cards">${cartoes}</div>
    <p class="assistant-disclaimer">${escapeHtml(avisoEstoque)}Match calculado com os dados desta vitrine. Confirme preço, estoque, plataforma e garantia no anúncio antes de comprar.</p>`;

  if (opcoes.rolar !== false) {
    const suave = !window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultados.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "start" });
  }
}

function revelarProduto(pasta) {
  if (!pasta) return;

  state.busca = "";
  state.categoria = "Todos";
  state.ordem = "destaques";

  const busca = $("search");
  const ordem = $("sort");
  if (busca) busca.value = "";
  if (ordem) ordem.value = "destaques";

  document.querySelectorAll("#chips .chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.categoria === "Todos"));
  });

  renderGrid();

  const card = [...document.querySelectorAll("#productGrid .card")]
    .find((item) => item.dataset.produto === pasta);
  if (!card) return;

  const suave = !window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "center" });
  card.classList.add("card--highlight");
  window.setTimeout(() => card.classList.remove("card--highlight"), 2800);
}

function bindAssistente() {
  const form = $("assistantForm");
  const resultados = $("assistantResults");
  if (!form || !resultados) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderAssistente({
      uso: $("assistantUse").value,
      plataforma: $("assistantPlatform").value,
      orcamento: Number($("assistantBudget").value) || 0,
      prioridade: $("assistantPriority").value
    });
  });

  resultados.addEventListener("click", (event) => {
    const revelar = event.target.closest("[data-revelar]");
    if (revelar) {
      revelarProduto(revelar.dataset.revelar);
      return;
    }

    const reiniciar = event.target.closest("[data-reiniciar]");
    if (reiniciar) {
      resultados.hidden = true;
      const suave = !window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      form.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "center" });
      $("assistantUse").focus({ preventScroll: true });
    }
  });
}

function isPlaceholder(link) {
  const valor = String(link || "").trim();
  return !valor || valor === "#" || !/^https?:\/\//i.test(valor);
}

function bindProfile() {
  const marca = CONFIG.logo
    ? `<img src="${escapeHtml(CONFIG.logo)}" alt="" />`
    : escapeHtml(CONFIG.iniciais);

  $("brandName").textContent = CONFIG.nome;
  $("brandHandle").textContent = CONFIG.subtitulo;
  $("brandMark").innerHTML = marca;
  $("profileName").textContent = CONFIG.nome;
  $("profileInitials").innerHTML = marca;
  $("profileHandle").textContent = CONFIG.subtitulo;
  $("profileBio").textContent = CONFIG.bio;
  $("profileProducts").textContent = String(PRODUTOS.length);
  $("footerName").textContent = CONFIG.nome;
  document.title = `${CONFIG.nome} | Games e Eletrônicos`;

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", document.title);

  const data = formatarData(CONFIG.atualizado);
  const alvo = $("updatedDate");
  if (alvo && data) {
    alvo.textContent = data;
    alvo.setAttribute("datetime", CONFIG.atualizado);
  }

  $("year").textContent = new Date().getFullYear();
}

function imagensDoProduto(produto) {
  const catalogo = window.IMAGENS_PRODUTOS || {};
  const chave = chaveProduto(produto);
  const lista = Array.isArray(catalogo[chave]) ? catalogo[chave].filter(Boolean) : [];

  if (lista.length) return lista;
  return produto.imagem ? [produto.imagem] : [];
}

function mediaHtml(produto, prioridade = false) {
  const emoji = emojiHtml(produto.emoji, "media-fallback");
  const imagens = imagensDoProduto(produto);
  if (imagens.length === 0) return emoji;

  const total = imagens.length;
  const carga = prioridade
    ? 'loading="eager" fetchpriority="high"'
    : 'loading="lazy"';
  const principal = `<img class="media-main" src="${escapeHtml(imagens[0])}" alt="${escapeHtml(produto.nome)}" width="600" height="600" ${carga} decoding="async" onerror="this.closest('.card-media').classList.add('sem-imagem'); this.remove();" />`;

  if (total === 1) return principal + emoji;

  const miniaturas = imagens.map((src, indice) => {
    const numero = indice + 1;
    return `<button class="media-thumb${indice === 0 ? " is-active" : ""}" type="button" data-src="${escapeHtml(src)}" data-media-index="${indice}" aria-label="Ver foto ${numero} de ${total}" aria-pressed="${indice === 0}">
        <img src="${escapeHtml(src)}" alt="" width="96" height="96" loading="lazy" decoding="async" onerror="this.parentElement.remove()" />
      </button>`;
  }).join("");

  return `${principal}${emoji}
    <span class="media-count" aria-hidden="true">1/${total}</span>
    <div class="media-thumbs" role="group" aria-label="Fotos de ${escapeHtml(produto.nome)}">${miniaturas}</div>`;
}

function notaHtml(produto) {
  const nota = Number(produto.nota);
  const avaliacoes = Number(produto.avaliacoes);
  if (!Number.isFinite(nota) || nota <= 0 || !Number.isFinite(avaliacoes) || avaliacoes <= 0) {
    return "";
  }

  const notaTexto = nota.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  });
  const vendidosTexto = new Intl.NumberFormat("pt-BR").format(avaliacoes);
  const rotuloVendidos = avaliacoes === 1 ? "vendido" : "vendidos";

  return `<p class="rating">
      <span class="sr-only">Nota do anúncio no Mercado Livre: </span>
      <span class="rating-star" aria-hidden="true">★</span>
      <strong>${notaTexto}</strong>
      <span class="rating-context">· ${vendidosTexto} ${rotuloVendidos} no anúncio</span>
    </p>`;
}

function atencaoHtml(produto) {
  const texto = String(produto.atencao || "").trim();
  if (!texto) return "";

  return `<details class="caveat">
      <summary>Ponto de atenção<span class="sr-only"> sobre ${escapeHtml(produto.nome)}</span></summary>
      <p>${escapeHtml(texto)}</p>
    </details>`;
}

function botaoHtml(produto, origem) {
  if (produto.estoque === false) {
    return `<p class="affiliate-note">Produto indisponível no momento. Sem link de compra.</p>`;
  }

  if (isPlaceholder(produto.link)) {
    return `<span class="btn btn--dark btn--block btn--disabled" aria-disabled="true">Oferta em breve</span>
      <p class="affiliate-note">Este produto ainda não tem link de compra.</p>`;
  }

  // Abre na mesma aba em todos os navegadores: Brave, Instagram, Facebook
  // e TikTok podem bloquear a abertura de novas abas/popups.
  const hashProduto = hashChave(chaveProduto(produto));
  return `<a class="btn btn--dark btn--block" href="${escapeHtml(produto.link)}" rel="sponsored noopener noreferrer" data-afiliado="true" data-clique="${hashProduto}" data-origem="${origem}">
      Comprar no Mercado Livre <span class="sr-only"> — ${escapeHtml(produto.nome)}</span> <small aria-hidden="true">↗</small>
    </a>
    <p class="affiliate-note">Você será direcionado ao Mercado Livre · link de afiliado${produto.testado ? " · produto testado por mim" : " · análise por especificações"}</p>`;
}

function cardHtml(produto, destaque, prioridade = false) {
  const posicao = destaque && produto.destaque
    ? `<span class="rank">#${escapeHtml(produto.destaque)}</span>`
    : "";

  const pros = (produto.pros || [])
    .slice(0, 3)
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const temEstoque = produto.estoque !== false;
  const entregaFull = produto.full !== false;
  const oferta = temEstoque ? ofertaDoProduto(produto) : null;
  const desconto = Number(produto.desconto);
  const temDesconto =
    temEstoque &&
    typeof produto.precoAnterior === "string" &&
    produto.precoAnterior.trim() !== "" &&
    Number.isFinite(desconto) &&
    desconto > 0 &&
    desconto < 100;
  const seloDesconto = temDesconto
    ? `<span class="price-old"><span class="sr-only">Preço anterior: </span>${escapeHtml(produto.precoAnterior)}</span>
        <span class="badge-off">${desconto}% OFF</span>`
    : "";

  const freteGratis = Boolean(oferta && oferta.freteGratis);
  const envio = freteGratis
    ? `Frete grátis${oferta.freteNota ? ` (${escapeHtml(oferta.freteNota)})` : ""}`
    : entregaFull
      ? "Armazenado e enviado pelo Mercado Livre"
      : "Enviado pelo vendedor";
  const outrosMeios =
    oferta && Number.isFinite(Number(oferta.outrosMeios))
      ? Number(oferta.outrosMeios)
      : null;
  const linhaOutrosMeios =
    outrosMeios && Math.abs(outrosMeios - precoNumero(produto.preco)) >= 0.01
      ? `<span class="price-alt">ou ${escapeHtml(formatarMoeda(outrosMeios))} em outros meios${oferta.semJuros ? " sem juros" : ""}</span>`
      : "";
  const diasMenor =
    oferta && oferta.noMenorPreco
      ? Math.min(30, Math.max(7, Number(oferta.diasHistorico) || 7))
      : 0;
  const seloMenor = diasMenor
    ? `<span class="badge-low">Menor preço em ${diasMenor} dias</span>`
    : "";
  const seloCupom =
    oferta && oferta.cupom
      ? `<span class="badge-coupon">${escapeHtml(String(oferta.cupom).slice(0, 70))}</span>`
      : "";
  const notaPreco = !temEstoque
    ? "último preço de referência"
    : oferta && oferta.noPix
      ? "à vista no Pix"
      : "preço de referência";

  return `<article class="card${destaque ? " card--featured" : ""}" data-produto="${escapeHtml(produto.pasta)}">
    <div class="card-media">
      ${mediaHtml(produto, prioridade)}
      ${posicao}
    </div>
    <div class="card-body">
      <span class="tag">${escapeHtml(produto.nicho || "Recomendação")}</span>
      <h3><a href="produtos/${encodeURIComponent(produto.pasta)}.html">${escapeHtml(produto.nome)}</a></h3>
      ${notaHtml(produto)}
      <p class="desc">${escapeHtml(produto.descricao)}</p>
      <p class="ideal"><strong>Ideal para:</strong> ${escapeHtml(produto.publico)}</p>
      <div class="meta-row">
        <span class="stock${temEstoque ? "" : " stock--off"}">${temEstoque ? "Estoque disponível" : "Estoque indisponível"}</span>
        <span class="shipping">${envio}</span>
      </div>
      <div class="price-row">
        <span class="price">${escapeHtml(produto.preco)}</span>
        ${seloDesconto}
        ${seloMenor}
        <span class="price-note">${notaPreco}</span>
        ${linhaOutrosMeios}
        ${seloCupom}
      </div>
      <ul class="pros">${pros}</ul>
      ${atencaoHtml(produto)}
      ${botaoHtml(produto, destaque ? "destaque" : "lista")}
    </div>
  </article>`;
}

function renderTop() {
  const top = PRODUTOS
    .filter((produto) => produto.destaque)
    .sort((a, b) => a.destaque - b.destaque)
    .slice(0, MAX_DESTAQUES);

  $("podiumGrid").innerHTML = top
    .map((produto, indice) => cardHtml(produto, true, indice === 0))
    .join("");
}

// Cores dos chips de categoria: vermelho=promocoes, amarelo=ofertas,
// verde=games, azul=eletronico. As classes estao em styles.css.
const CORES_CATEGORIA = {
  Todos: "chip-vermelho",
  Games: "chip-verde",
  "Eletrônicos": "chip-azul"
};

function renderChips() {
  const categorias = ["Todos", ...new Set(PRODUTOS.map((p) => p.nicho).filter(Boolean))];

  $("chips").innerHTML = categorias
    .map((categoria) => {
      const emoji = emojiHtml(EMOJIS_CATEGORIA[categoria] || EMOJI_PADRAO, "chip-emoji");
      const cor = CORES_CATEGORIA[categoria] || "";
      return `<button class="chip ${cor}" type="button" data-categoria="${escapeHtml(categoria)}" aria-pressed="${categoria === state.categoria}">${emoji}<span>${escapeHtml(categoria)}</span></button>`;
    })
    .join("");
}

function produtosFiltrados() {
  const analise = analisarBusca(state.busca);
  const grupos = gruposDaBusca(analise.termos);
  const porDestaque = (a, b) => (a.destaque || 99) - (b.destaque || 99);

  let lista = PRODUTOS.filter((produto) => {
    const combinaCategoria = state.categoria === "Todos" || produto.nicho === state.categoria;
    const combinaBusca = !grupos.length || produtoCombinaBusca(produto, grupos);
    const combinaTipo = !analise.tipo || tipoDoProduto(produto) === analise.tipo;
    const combinaOrcamento = !analise.orcamento || precoNumero(produto.preco) <= analise.orcamento;
    return combinaCategoria && combinaBusca && combinaTipo && combinaOrcamento;
  });

  if (state.ordem === "menor-preco") {
    lista = [...lista].sort((a, b) =>
      precoNumero(a.preco) - precoNumero(b.preco) || porDestaque(a, b)
    );
  } else if (state.ordem === "melhor-avaliados") {
    lista = [...lista].sort((a, b) =>
      (Number(b.nota) || 0) - (Number(a.nota) || 0) ||
      (Number(b.avaliacoes) || 0) - (Number(a.avaliacoes) || 0) ||
      porDestaque(a, b)
    );
  } else if (state.ordem === "maior-desconto") {
    lista = [...lista].sort((a, b) =>
      (Number(b.desconto) || 0) - (Number(a.desconto) || 0) ||
      precoNumero(a.preco) - precoNumero(b.preco) ||
      porDestaque(a, b)
    );
  } else if (grupos.length) {
    lista = [...lista].sort((a, b) =>
      pontuarBusca(b, grupos) - pontuarBusca(a, grupos) || porDestaque(a, b)
    );
  } else {
    lista = [...lista].sort(porDestaque);
  }

  // Itens sem estoque continuam na vitrine, mas ficam no fim de qualquer ordem.
  return [...lista].sort(
    (a, b) => Number(a.estoque === false) - Number(b.estoque === false)
  );
}

function renderGrid() {
  const lista = produtosFiltrados();
  const analise = analisarBusca(state.busca);
  const temFiltro =
    Boolean(String(state.busca || "").trim()) ||
    state.categoria !== "Todos" ||
    Boolean(analise.orcamento);

  $("productGrid").innerHTML = lista.map((produto) => cardHtml(produto, false)).join("");
  $("emptyState").classList.toggle("is-visible", lista.length === 0);
  $("resultsCount").textContent = temFiltro
    ? `${lista.length} de ${PRODUTOS.length} produtos`
    : `${PRODUTOS.length} produtos`;
  atualizarOrcamentoVisivel(analise.orcamento);
}

function showStatusBanner() {
  const local = window.location.protocol === "file:";
  const semLink = PRODUTOS.filter((produto) => isPlaceholder(produto.link));
  const banner = $("editBanner");
  const partes = [];

  if (!CONFIG.dadosConfirmados) {
    partes.push("<strong>Dados de exemplo:</strong> preços, estoque e envio são referências e podem estar desatualizados. Confirme tudo no anúncio antes de comprar.");
  }

  if (semLink.length > 0) {
    partes.push(`<strong>${semLink.length} ${semLink.length === 1 ? "produto está" : "produtos estão"} sem link de compra</strong> e aparecem como “Oferta em breve”.`);
  }

  if (local) {
    partes.push("Para editar, abra <code>app.js</code>. Para atualizar as fotos, crie a pasta do produto em <code>assets/produtos</code> e rode o <code>Publicar Site, faz backup, envia ao GitHub.bat</code> na raiz do projeto.");
  }

  if (partes.length === 0) {
    banner.classList.remove("is-visible");
    return;
  }

  banner.innerHTML = partes.join(" ");
  banner.classList.add("is-visible");
}

function bindGalerias() {
  document.addEventListener("click", (event) => {
    const thumb = event.target.closest(".media-thumb");
    if (!thumb) return;

    const media = thumb.closest(".card-media");
    if (!media) return;

    const principal = media.querySelector(".media-main");
    if (!principal || !thumb.dataset.src) return;

    principal.src = thumb.dataset.src;

    const miniaturas = [...media.querySelectorAll(".media-thumb")];
    miniaturas.forEach((botao) => {
      const ativo = botao === thumb;
      botao.classList.toggle("is-active", ativo);
      botao.setAttribute("aria-pressed", String(ativo));
    });

    const contador = media.querySelector(".media-count");
    if (contador) contador.textContent = `${Number(thumb.dataset.mediaIndex) + 1}/${miniaturas.length}`;
  });
}

function bindCliquesAfiliado() {
  const registrar = (event) => {
    const link = event.target && event.target.closest
      ? event.target.closest("a[data-afiliado]")
      : null;
    if (!link || !link.dataset.clique) return;
    registrarClique(link.dataset.clique, link.dataset.origem);
  };

  document.addEventListener("click", registrar);
  document.addEventListener("auxclick", (event) => {
    if (event.button === 1) registrar(event);
  });
}

function bindControls() {
  $("search").addEventListener("input", (event) => {
    state.busca = event.target.value;
    renderGrid();
  });

  $("chips").addEventListener("click", (event) => {
    const botao = event.target.closest("[data-categoria]");
    if (!botao) return;
    state.categoria = botao.dataset.categoria;
    document.querySelectorAll("#chips .chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip === botao));
    });
    renderGrid();
  });

  $("sort").addEventListener("change", (event) => {
    state.ordem = event.target.value;
    renderGrid();
  });

  $("budgetHint").addEventListener("click", (event) => {
    if (!event.target.closest("[data-limpar-orcamento]")) return;

    const analise = analisarBusca(state.busca);
    state.busca = analise.trechoOrcamento
      ? state.busca
        .replace(analise.trechoOrcamento, " ")
        .replace(/\b(reais?|conto|pilas?)\b/gi, " ")
        .replace(/\s+/g, " ")
        .trim()
      : "";

    $("search").value = state.busca;
    renderGrid();
    $("search").focus();
  });

  $("resetFilters").addEventListener("click", () => {
    state.busca = "";
    state.categoria = "Todos";
    state.ordem = "destaques";
    $("search").value = "";
    $("sort").value = "destaques";
    document.querySelectorAll("#chips .chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.categoria === "Todos"));
    });
    renderGrid();
    $("search").focus();
  });
}

const VISITAS_CACHE = "felps-visitas-v1";

function lerVisitasSalvas() {
  try {
    const bruto = localStorage.getItem(VISITAS_CACHE);
    if (!bruto) return null;
    const dados = JSON.parse(bruto);
    const total = Number(dados && dados.total);
    return Number.isFinite(total) && total >= 0 ? total : null;
  } catch {
    return null;
  }
}

function salvarVisitas(total) {
  try {
    localStorage.setItem(
      VISITAS_CACHE,
      JSON.stringify({ total, quando: Date.now() })
    );
  } catch {
    // Modo privado ou armazenamento bloqueado: segue sem cache.
  }
}

function mostrarVisitas(total) {
  const caixa = document.getElementById("visitCounter");
  const alvo = document.getElementById("visitCount");
  const rotulo = document.getElementById("visitLabel");
  if (!caixa || !alvo || !rotulo) return;

  alvo.textContent = new Intl.NumberFormat("pt-BR").format(total);
  rotulo.textContent = total === 1 ? "visita" : "visitas";
  caixa.hidden = false;
}

function sinalDeTimeout(ms) {
  if (
    typeof AbortSignal !== "undefined" &&
    typeof AbortSignal.timeout === "function"
  ) {
    return AbortSignal.timeout(ms);
  }
  if (typeof AbortController === "undefined") return undefined;
  const controle = new AbortController();
  setTimeout(() => controle.abort(), ms);
  return controle.signal;
}

async function requisitarVisitas(incrementar) {
  const acao = incrementar ? "hit" : "get";
  const resposta = await fetch(`${ABACUS}/${acao}/felpsgames.com.br/visitas`, {
    cache: "no-store",
    credentials: "omit",
    headers: { Accept: "application/json" },
    signal: sinalDeTimeout(8000)
  });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  const dados = await resposta.json();
  const total = Number(dados && dados.value);
  if (!Number.isFinite(total) || total < 0) throw new Error("valor invalido");
  return total;
}

async function initContadorVisitas() {
  const caixa = document.getElementById("visitCounter");
  if (!caixa) return;

  // Conta somente no dominio oficial; previsoes locais e o github.io ficam de fora.
  if (!HOSTS_OFICIAIS.has(window.location.hostname)) return;

  // Mostra na hora o ultimo valor salvo. Se o Abacus falhar ou demorar,
  // o numero continua visivel em vez de sumir.
  const salvo = lerVisitasSalvas();
  if (salvo != null) mostrarVisitas(salvo);

  // A primeira tentativa conta a visita; as seguintes apenas releem o valor,
  // para nao inflar o contador quando a resposta se perde no caminho.
  for (let tentativa = 1; tentativa <= 3; tentativa += 1) {
    try {
      const total = await requisitarVisitas(tentativa === 1);
      salvarVisitas(total);
      mostrarVisitas(total);
      return;
    } catch {
      if (tentativa < 3) {
        await new Promise((resolve) => setTimeout(resolve, 1200 * tentativa));
      }
    }
  }
  // Sem resposta e sem cache: mantem oculto para nao exibir numero errado.
}

async function carregarOfertas() {
  if (typeof fetch !== "function") return;
  try {
    const versao = String(CONFIG.atualizado || "").replace(/\D/g, "");
    const resposta = await fetch(`assets/ofertas.json?v=${versao}`, {
      cache: "no-store",
      credentials: "omit",
      headers: { Accept: "application/json" },
      signal: sinalDeTimeout(6000)
    });
    if (!resposta.ok) return;
    const dados = await resposta.json();
    if (!dados || !dados.produtos || typeof dados.produtos !== "object") return;
    state.ofertas = dados.produtos;
    renderTop();
    renderGrid();
    if (state.ultimaRecomendacao && !$("assistantResults").hidden) {
      renderAssistente(state.ultimaRecomendacao, { rolar: false });
    }
  } catch {
    // Sem o arquivo (file://, rede ou primeira publicacao): segue sem extras.
  }
}

function init() {
  bindProfile();
  bindGalerias();
  bindCliquesAfiliado();
  renderTop();
  renderChips();
  bindControls();
  bindAssistente();
  renderGrid();
  showStatusBanner();
  initContadorVisitas();
  carregarOfertas();
}

document.addEventListener("DOMContentLoaded", init);

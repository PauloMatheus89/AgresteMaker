export const CATEGORIAS = [
  {
    slug: "robotica",
    nome: "Robótica",
    cor: "#4A6B53",
    fundo: "#E3EBE2",
    descricao: "Projetos de robótica e automação.",
  },
  {
    slug: "impressao-3d",
    nome: "Impressão 3D",
    cor: "#C85A32",
    fundo: "#F5E4DA",
    descricao: "Modelagem, fabricação e prototipagem.",
  },
  {
    slug: "programacao",
    nome: "Programação",
    cor: "#4A6B53",
    fundo: "#E3EBE2",
    descricao: "Desenvolvimento de soluções tecnológicas.",
  },
  {
    slug: "eletronica",
    nome: "Eletrônica",
    cor: "#C85A32",
    fundo: "#F5E4DA",
    descricao: "Circuitos, sensores e dispositivos.",
  },
  {
    slug: "iot",
    nome: "Internet das Coisas",
    cor: "#4A6B53",
    fundo: "#E3EBE2",
    descricao: "Dispositivos conectados e monitoramento inteligente.",
  },
];

export const PROJETOS = [
  {
    slug: "beeduino",

    titulo: "BeeDuino",

    subtitulo: "Monitoramento inteligente de colmeias",

    sinopse:
      "Sistema de monitoramento de colmeias utilizando sensores e Internet das Coisas.",

    descricao:
      "Projeto de extensão da UNEB voltado ao monitoramento de temperatura e umidade de colmeias. Utiliza uma placa ESP32 integrada a sensores e a um aplicativo para Windows e Android, permitindo acompanhar informações e consultar históricos e estatísticas.",

    categorias: ["eletronica", "programacao", "iot"],

    tecnologias: [
      "ESP32",
      "DHT22",
      "C++",
      "Qt",
      "Supabase",
      "Bluetooth",
      "Wi-Fi",
    ],

    capa: null,

    github:
      "https://github.com/gabrielBispoTolentino/ProjExtensao-UNEB-Abelhas",

    autores: [],
  },
  {
    slug: "tomagoshi-esp32",

    titulo: "Tomagoshi ESP32",

    subtitulo: "Robô interativo e mascote virtual",

    sinopse:
      "Robô de mesa inspirado no Tamagotchi, desenvolvido com ESP32 e impressão 3D.",

    descricao:
      "Projeto que integra programação, eletrônica, robótica e fabricação digital. O dispositivo apresenta um mascote virtual interativo com expressões, indicadores de energia, felicidade e saciedade, além de minijogos e funcionalidades de interação com o usuário.",

    categorias: ["robotica", "impressao-3d", "programacao", "eletronica"],

    tecnologias: [
      "ESP32",
      "Arduino IDE",
      "C++",
      "Display TFT ST7735",
      "Impressão 3D",
      "EEPROM",
    ],

    capa: null,

    github: "https://github.com/NanSP/tomagoshi_ESP32",

    autores: [],
  },
];

export function acharProjeto(slug) {
  return PROJETOS.find((projeto) => projeto.slug === slug);
}

export function acharCategoria(slug) {
  return CATEGORIAS.find((categoria) => categoria.slug === slug);
}

export function contarPorCategoria(slug) {
  return PROJETOS.filter((projeto) => projeto.categorias.includes(slug)).length;
}

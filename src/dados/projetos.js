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
];

export const PROJETOS = [
  {
    slug: "robo-seguidor-de-linha",
    titulo: "Robô Seguidor de Linha",
    subtitulo: "Robótica e automação",
    sinopse: "Protótipo de robô que segue trajetos automaticamente.",
    descricao:
      "Projeto de robótica utilizando sensores para identificar e seguir um trajeto.",
    categorias: ["robotica", "eletronica"],
    tecnologias: ["Arduino", "C++", "Sensores"],
    capa: "/projetos/robo-seguidor.webp",
    github:
      "https://github.com/gabrielBispoTolentino/ProjExtensao-UNEB-Abelhas.git",
    autores: [],
  },
  {
    slug: "modelagem-3d",
    titulo: "Modelagem e Impressão 3D",
    subtitulo: "Prototipagem digital",
    sinopse: "Criação de modelos digitais para fabricação de objetos.",
    descricao:
      "Projeto voltado à aprendizagem de modelagem tridimensional e fabricação digital.",
    categorias: ["impressao-3d"],
    tecnologias: ["Modelagem 3D", "Impressão 3D"],
    capa: "/projetos/robo-seguidor.webp",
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

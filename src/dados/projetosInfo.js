// ============================================================================
//  CATALOGO DO ACERVO - fonte unica de verdade do portal
// ============================================================================
//
//  Tudo que o portal mostra sai daqui: as rotas, os cards da home, as fichas
//  dos jogos, as paginas de turma e os creditos. Nao existe nenhuma outra
//  lista para manter em dia.
//
//  PARA PUBLICAR UM JOGO NOVO, veja o passo a passo em src/dados/MODELO.md
//
//  Um jogo pode ter sido feito de duas formas, e o portal aceita as duas:
//
//    tipo: 'estatico'  HTML, CSS e JS puro. Os arquivos ficam em
//                      public/<semestre>/<NomeDoJogo>/ e sao servidos como
//                      estao, dentro de um iframe. O campo "entrada" aponta
//                      para o index.html do jogo.
//
//    tipo: 'react'     Componente React. Os arquivos ficam em
//                      src/jogos/<semestre>/<NomeDoJogo>/. O campo "carregar"
//                      e um import dinamico: o jogo so e baixado quando
//                      alguem abre a pagina dele.
//
// ============================================================================

export const TURMAS = [
  {
    semestre: "2026.2",
    disciplina: "Projeto de Extensão 3",
    curso: "Engenharia de Software",
    periodo: "agosto a dezembro de 2026",
    projetos: [
      {
        slug: "robo-otto",
        categorias: ["robotica"],
        titulo: "Robô Otto Dançante",
        subtitulo: "Robótica e cultura maker",
        sinopse: "O Otto DIY é um robô open-source de fácil montagem, que utiliza servomotores e um microcontrolador (geralmente Arduino Nano) para executar movimentos como caminhar, girar, agachar e dançar. É ideal para projetos educacionais, makers e experimentos com robótica.",
        descricao: "O Projeto Otto é uma iniciativa de robótica educacional baseada no modelo open-source Otto DIY, que utiliza Arduino Nano, servomotores e sensores para executar movimentos como caminhar, girar, agachar e dançar. Sua construção envolve eletrônica, programação, soldagem e impressão 3D, proporcionando uma experiência prática de prototipagem e aprendizagem na cultura maker.",
        chamada: "",
        capa: "null",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todas as Idades",
        habilidades: ["Robótica", "Prototipagem", "Eletrônica", "Impressão 3D"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: ["Alessandra Lemos", "Angela Vidal"],
      },
      {
        slug: "meliponicultura3d",
        categorias: ["impressao-3d"],
        titulo: "Meliponicultura com Impressão 3D",
        subtitulo: "Tecnologia e fabricação digital aplicadas à criação de abelhas sem ferrão.",
        sinopse: "Projeto de desenvolvimento de componentes funcionais para colmeias de abelhas sem ferrão, utilizando impressão 3D para otimizar o manejo, a alimentação, a ventilação e a proteção das colônias.",
        descricao: "Este projeto visa aprimorar o manejo de colmeias de abelhas (em caixas de madeira padrão) através de componentes funcionais desenvolvidos para impressão 3D em PET-G.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todas as Idades",
        habilidades: ["Impressão 3D", "Prototipagem"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: ["Albiery Gonçalves", "Cauane Galdino", "Leoman Cássio", "Joedson Nascimento", "Yude Lima"],
      },
      {
        slug: "robomotion",
        categorias: ["robotica", "eletronica"],
        titulo: "Robotmotion",
        subtitulo: "Pet eletrônico interativo com animações e estados emocionais.",
        sinopse: "Pet eletrônico baseado em ESP8266 que simula estados emocionais e interações por meio de animações e programação embarcada.",
        descricao: "'Robomotion' é um pet eletrônico feito para experimentar animação, estados emocionais e interação humano–dispositivo usando um ESP8266. Tamagotchi é marca registrada da Bandai; este projeto é apenas educacional e não oficial.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todas as Idades",
        habilidades: ["Robótica", "Prototipagem", "Eletrônica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: ["Leandro Alves", "Gabriel Brandão", "Caíque Silva", "Natan da Conceição"],
      },
      {
        slug: "box",
        categorias: ["impressao-3d", "eletronica"],
        titulo: "Box-2.0",
        subtitulo: "Aprendizagem interativa de Arduino e programação para iniciantes",
        sinopse: "Este projeto é uma caixa de aprendizagem interativa desenvolvida para simplificar e aprimorar a experiência de uso do Arduino, especialmente para adolescentes ou qualquer pessoa sem experiência prévia em programação.",
        descricao: "O Box-2.0 é uma caixa interativa de aprendizagem desenvolvida para facilitar o ensino de robótica, eletrônica e programação com Arduino. Voltado especialmente para iniciantes, o projeto simplifica conexões e experimentações práticas, tornando o aprendizado mais acessível, intuitivo e divertido por meio de atividades que estimulam a criatividade e o pensamento lógico.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "A partir do 4º Ano",
        habilidades: ["Impressão 3D","Prototipagem", "Eletrônica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: ["Luigi Mateus", "Bruno Bispo", "Renan Carvalho", "João Filipe"],
      },
      {
        slug: "codetable",
        categorias: ["impressao-3d"],
        titulo: "Computação Divertida: Floresta Encantada",
        subtitulo: "Jogo de tabuleiro educativo sobre lógica e programação.",
        sinopse: "Aventura em uma floresta mágica com missões, desafios e trabalho em equipe.",
        descricao: "Jogo de tabuleiro que ensina conceitos de computação por meio de comandos, desafios e resolução de problemas, estimulando o raciocínio lógico e a cooperação.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Fundamental 1",
        habilidades: ["Impressão 3D", "Prototipagem"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: ["Paulo Matheus", "Pedro Paulo", "Maria Eduarda", "João Cleber"],
      }
    ]
  },
  {
    semestre: "2026.2",
    disciplina: "Projeto de Extensão 2",
    curso: "Engenharia de Software",
    periodo: "agosto a dezembro de 2026",
    projetos: [
      {
        slug: "beeduino",
        categorias: ["eletronica", "programacao", "iot"],
        titulo: "BeeDuino",
        subtitulo: "Monitoramento inteligente de colmeias",
        sinopse: "Sistema de monitoramento de colmeias utilizando sensores e Internet das Coisas.",
        descricao: "Projeto de extensão da UNEB voltado ao monitoramento de temperatura e umidade de colmeias. Utiliza uma placa ESP32 integrada a sensores e a um aplicativo para Windows e Android, permitindo acompanhar informações e consultar históricos e estatísticas.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todos os Públicos",
        habilidades: ["Programação", "Eletrônica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: [],
      },
      {
        slug: "tomagoshi-esp32",
        categorias: ["robotica", "impressao-3d", "programacao", "eletronica"],
        titulo: "Tomagoshi ESP32",
        subtitulo: "Robô interativo e mascote virtual",
        sinopse: "Robô de mesa inspirado no Tamagotchi, desenvolvido com ESP32 e impressão 3D.",
        descricao: "Projeto que integra programação, eletrônica, robótica e fabricação digital. O dispositivo apresenta um mascote virtual interativo com expressões, indicadores de energia, felicidade e saciedade, além de minijogos e funcionalidades de interação com o usuário.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Ensino Fundamental 1",
        habilidades: ["Programação", "Eletrônica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: []
      },
      {
        slug: "codetables-medieval",
        categorias: ["programacao", "educacao"],
        titulo: "CodeTables: Medieval",
        subtitulo: "Aprendendo programação através de jogos",
        sinopse: "Jogo de tabuleiro estratégico que ensina lógica de programação de maneira interativa.",
        descricao: "CodeTables: Medieval é um jogo educativo de tabuleiro que utiliza comandos inspirados na programação por blocos. Os participantes elaboram sequências de instruções para movimentar personagens, superar obstáculos e alcançar objetivos, desenvolvendo raciocínio lógico, pensamento computacional e trabalho em equipe.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Ensino Fundamental 1 e 2",
        habilidades: ["Impressão 3D", "Prototipagem"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: [
          "Emanuel Gomes Bispo",
          "Neemias Vasconcelos",
          "Marco Antonio Bomfim",
          "Gustavo Ramon Ribeiro",
        ],
      },
      {
        slug: "esplay",
        categorias: ["eletronica", "programacao", "impressao-3d", "educacao"],
        titulo: "ESPlay",
        subtitulo: "Console portátil educacional",
        sinopse: "Console portátil desenvolvido com ESP32 para aprendizagem através de jogos educativos.",
        descricao: "O ESPlay é uma plataforma educacional que integra eletrônica, programação e fabricação digital. A proposta permite que estudantes construam e programem seu próprio console portátil, utilizando jogos educativos para aprender diferentes conteúdos. O projeto também disponibiliza ferramentas para criação de jogos e acompanhamento da aprendizagem pelos professores.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Fundamental 1",
        habilidades: ["Eletrônica", "Programação", "Impressão 3D"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: [],
      },
      {
        slug: "projeto-otto",
        categorias: ["robotica"],
        titulo: "Projeto Otto",
        subtitulo: "Robótica e cultura maker",
        sinopse: "Projeto de robótica voltado à construção de um protótipo físico.",
        descricao: "Projeto relacionado à robótica e à cultura maker, explorando a construção prática de um protótipo. O repositório disponibiliza registros fotográficos do desenvolvimento do Otto.",
        chamada: "",
        capa: null,
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todas as Idades",
        habilidades: ["Robótica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: ""
          }
        ],
        autores: [],
      }
    ]
  },
  
];

// --- Derivados, para quem consome o catalogo --------------------------------

/** Todos os jogos, de todas as turmas, com a turma embutida em cada um. */
export const PROJETOS = TURMAS.flatMap((turma) =>
  turma.projetos.map((projeto) => ({ ...projeto, turma })),
);

/**
 * Categorias do acervo.
 *
 * Servem para o professor achar o que precisa: a barra na home e o filtro em
 * /jogos saem daqui. Um jogo pode estar em mais de uma — o campo  * de cada entrada e uma lista.
 *
 * A ordem aqui e a ordem em que aparecem na tela.
 */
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
  {
    slug: "educacao",
    nome: "Educação",
    cor: "#4A6B53",
    fundo: "#E3EBE2",
    descricao: "Projetos voltados ao ensino e à aprendizagem.",
  },
];

/** Busca uma categoria pelo slug. */
export const acharCategoria = (slug) => CATEGORIAS.find((c) => c.slug === slug);

/** Quantos jogos existem em cada categoria. */
export const contarPorCategoria = (slug) =>
  JOGOS.filter((j) => j.categorias.includes(slug)).length;


/** Busca um jogo pelo slug da URL. Devolve undefined se nao existir. */
export const acharJogo = (slug) => JOGOS.find((j) => j.slug === slug);

/**
 * O jogo do dia.
 *
 * O sorteio e determinístico pela data: todo mundo ve o mesmo jogo o dia
 * inteiro, e ele troca a meia-noite. Isso importa na escola — a turma toda
 * abre o portal na mesma aula e precisa cair no mesmo jogo.
 *
 * A multiplicacao por um primo grande e so para embaralhar: sem ela os dias
 * seguidos andariam em ordem pelo catalogo (1, 2, 3...), o que nao parece
 * sorteio nenhum.
 */
export function jogoDoDia(data = new Date()) {
  const diaDoAno = Math.floor(
    (data - new Date(data.getFullYear(), 0, 0)) / 86400000,
  );
  const semente = data.getFullYear() * 372 + diaDoAno;
  const misturado = (semente * 2654435761) % 4294967296;
  return JOGOS[misturado % JOGOS.length];
}

/** Busca uma turma pelo semestre. */
export const acharTurma = (semestre) => TURMAS.find((t) => t.semestre === semestre);

/**
 * Cor de cada turma, usada na barrinha que identifica a secao na home.
 * As turmas pegam as cores na ordem em que aparecem; quando a lista acabar,
 * recomeca do inicio. Para uma turma nova nao e preciso escolher nada.
 */
export const ACENTOS = ['#3457a0', '#e1613f', '#2f7d6a', '#f2a93b', '#7a4fa3'];

/** Rotulos legiveis para os codigos de publico-alvo. */
export const PUBLICOS = {
  'a-partir-4ano': 'A partir do 4º ano do Ensino Fundamental',
};

/** Versao curta, para os selos dos cards. */
export const PUBLICOS_CURTO = {
  'a-partir-4ano': 'A partir do 4º ano',
};

/** "2025-12" vira "dezembro de 2025". */
export function formatarData(iso) {
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
                 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const [ano, mes] = String(iso).split('-');
  return mes ? meses[Number(mes) - 1] + " de " + ano : ano;
}

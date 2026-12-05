
function caminhoPublico(caminho) {
  if (
    !caminho ||
    caminho === "null" ||
    String(caminho).trim() === ""
  ) {
    return null;
  }

  const valor = String(caminho).trim();

  if (/^(https?:|data:|blob:)/i.test(valor)) {
    return valor;
  }

  const base = import.meta.env.BASE_URL || "/";
  const baseLimpa = base.endsWith("/") ? base : `${base}/`;

  const caminhoLimpo = encodeURI(decodeURI(valor)).replace(/^\/+/, "");
  const baseSemBarra = baseLimpa.replace(/^\/+/, "");

  if (baseSemBarra && caminhoLimpo.startsWith(baseSemBarra)) {
    return `/${caminhoLimpo}`;
  }

  return `${baseLimpa}${caminhoLimpo}`;
}

function normalizarProjeto(projeto, turma) {
  const capaResolvida = caminhoPublico(projeto.capa);

  const imagensResolvidas = Array.isArray(projeto.imagens)
    ? projeto.imagens.map(caminhoPublico).filter(Boolean)
    : [];

  return {
    ...projeto,
    capa: capaResolvida || imagensResolvidas[0] || null,
    imagens: imagensResolvidas,
    turma,
  };
}

export const TURMAS = [
  {
    semestre: "2025.1",
    disciplina: "Projeto de Extensão 3",
    curso: "Engenharia de Software",
    periodo: "agosto a dezembro de 2026",

    projetos: [
      {
        slug: "robo-otto",
        categorias: ["robotica"],
        titulo: "Robô Otto Dançante",
        subtitulo: "Robótica e cultura maker",
        sinopse:
          "O Otto DIY é um robô open-source de fácil montagem, que utiliza servomotores e um microcontrolador (geralmente Arduino Nano) para executar movimentos como caminhar, girar, agachar e dançar. É ideal para projetos educacionais, makers e experimentos com robótica.",
        descricao:
          "O Projeto Otto é uma iniciativa de robótica educacional baseada no modelo open-source Otto DIY, que utiliza Arduino Nano, servomotores e sensores para executar movimentos como caminhar, girar, agachar e dançar. Sua construção envolve eletrônica, programação, soldagem e impressão 3D, proporcionando uma experiência prática de prototipagem e aprendizagem na cultura maker.",
        chamada: "",
        tecnologias: [
          "Robótica",
          "Prototipagem",
          "Eletrônica",
          "Impressão 3D",
        ],
        capa: "/projetos/dance/Dance%20(1).jpeg",
        imagens: [
          "/projetos/dance/Dance%20(1).jpeg",
          "/projetos/dance/Dance%20(2).jpeg",
          "/projetos/dance/Dance%20(3).jpeg",
          "/projetos/dance/Dance%20(4).jpeg",
          "/projetos/dance/Dance%20(5).jpeg",
          "/projetos/dance/Dance%20(6).jpeg",
          "/projetos/dance/Dance%20(7).jpeg",
          "/projetos/dance/Dance%20(8).jpeg",
          "/projetos/dance/Dance%20(9).jpeg",
          "/projetos/dance/Dance%20(10).jpeg",
          "/projetos/dance/Dance%20(11).jpeg",
          "/projetos/dance/Dance%20(12).jpeg",
          "/projetos/dance/Dance%20(13).jpeg",
        ],
        github: "https://github.com/Angela-Vidal/otto-robot",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todas as Idades",
        habilidades: [
          "Robótica",
          "Prototipagem",
          "Eletrônica",
          "Impressão 3D",
        ],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: ["Alessandra Lemos", "Angela Vidal"],
      },

      {
        slug: "meliponicultura3d",
        categorias: ["impressao-3d"],
        titulo: "Meliponicultura com Impressão 3D",
        subtitulo:
          "Tecnologia e fabricação digital aplicadas à criação de abelhas sem ferrão.",
        sinopse:
          "Projeto de desenvolvimento de componentes funcionais para colmeias de abelhas sem ferrão, utilizando impressão 3D para otimizar o manejo, a alimentação, a ventilação e a proteção das colônias.",
        descricao:
          "Este projeto visa aprimorar o manejo de colmeias de abelhas (em caixas de madeira padrão) através de componentes funcionais desenvolvidos para impressão 3D em PET-G.",
        chamada: "",
        tecnologias: ["Impressão 3D", "Prototipagem"],
        capa: "/projetos/abelha/Abelha%20(1).jpeg",
        imagens: [
          "/projetos/abelha/Abelha%20(1).jpeg",
          "/projetos/abelha/Abelha%20(1).mp4",
          "/projetos/abelha/Abelha%20(2).mp4",
          "/projetos/abelha/Abelha%20(3).mp4",
          "/projetos/abelha/Abelha%20(4).mp4",
          "/projetos/abelha/Abelha%20(5).jpeg",
          "/projetos/abelha/Abelha%20(5).mp4",
          "/projetos/abelha/Abelha%20(6).jpeg",
          "/projetos/abelha/Abelha%20(6).mp4",
          "/projetos/abelha/Abelha%20(7).jpeg",
          "/projetos/abelha/Abelha%20(7).mp4",
        ],
        github:
          "https://github.com/albierygs/manual-meliponario-abelhas-com-impressao-3D",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todas as Idades",
        habilidades: ["Impressão 3D", "Prototipagem"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: [
          "Albiery Gonçalves",
          "Cauane Galdino",
          "Leoman Cássio",
          "Joedson Nascimento",
          "Yude Lima",
        ],
      },

      {
        slug: "robomotion",
        categorias: ["robotica", "eletronica"],
        titulo: "Robotmotion",
        subtitulo: "Pet eletrônico interativo com animações e estados emocionais.",
        sinopse:
          "Pet eletrônico baseado em ESP8266 que simula estados emocionais e interações por meio de animações e programação embarcada.",
        descricao:
          "'Robomotion' é um pet eletrônico feito para experimentar animação, estados emocionais e interação humano–dispositivo usando um ESP8266. Tamagotchi é marca registrada da Bandai; este projeto é apenas educacional e não oficial.",
        chamada: "",
        tecnologias: ["Robótica", "Prototipagem", "Eletrônica"],
        capa: "/projetos/tama/Tamagoxi%20(1).jpeg",
        imagens: [
          "/projetos/tama/Tamagoxi%20(1).jpeg",
          "/projetos/tama/Tamagoxi%20(2).jpeg",
          "/projetos/tama/Tamagoxi%20(3).jpeg",
          "/projetos/tama/Tamagoxi%20(4).jpeg",
          "/projetos/tama/Tamagoxi%20(5).jpeg",
          "/projetos/tama/Tamagoxi%20(6).jpeg",
          "/projetos/tama/Tamagoxi%20(7).jpeg",
          "/projetos/tama/Tamagoxi%20(8).jpeg",
          "/projetos/tama/Tamagoxi%20(9).jpeg",
          "/projetos/tama/Tamagoxi%20(10).jpeg",
          "/projetos/tama/Tamagoxi%20(11).jpeg",
          "/projetos/tama/Tamagoxi%20(12).jpeg",
          "/projetos/tama/Tamagoxi%20(13).jpeg",
          "/projetos/tama/Tamagoxi%20(14).jpeg",
        ],
        github: "https://github.com/CaiqueSil/robotMotion",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todas as Idades",
        habilidades: ["Robótica", "Prototipagem", "Eletrônica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: [
          "Leandro Alves",
          "Gabriel Brandão",
          "Caíque Silva",
          "Natan da Conceição",
        ],
      },

      {
        slug: "box",
        categorias: ["impressao-3d", "eletronica"],
        titulo: "Box-2.0",
        subtitulo:
          "Aprendizagem interativa de Arduino e programação para iniciantes",
        sinopse:
          "Este projeto é uma caixa de aprendizagem interativa desenvolvida para simplificar e aprimorar a experiência de uso do Arduino, especialmente para adolescentes ou qualquer pessoa sem experiência prévia em programação.",
        descricao:
          "O Box-2.0 é uma caixa interativa de aprendizagem desenvolvida para facilitar o ensino de robótica, eletrônica e programação com Arduino. Voltado especialmente para iniciantes, o projeto simplifica conexões e experimentações práticas, tornando o aprendizado mais acessível, intuitivo e divertido por meio de atividades que estimulam a criatividade e o pensamento lógico.",
        chamada: "",
        tecnologias: ["Impressão 3D", "Prototipagem", "Eletrônica"],
        capa: "/projetos/box/Box%20(1).jpeg",
        imagens: [
          "/projetos/box/Box%20(1).jpeg",
          "/projetos/box/Box%20(2).jpeg",
          "/projetos/box/Box%20(3).jpeg",
          "/projetos/box/Box%20(4).jpeg",
          "/projetos/box/Box%20(5).jpeg",
          "/projetos/box/Box%20(6).jpeg",
          "/projetos/box/Box%20(7).jpeg",
          "/projetos/box/Box%20(8).jpeg",
          "/projetos/box/Box%20(9).jpeg",
          "/projetos/box/Box%20(10).jpeg",
          "/projetos/box/Box%20(11).jpeg",
          "/projetos/box/Box%20(12).jpeg",
          "/projetos/box/Box%20(13).jpeg",
          "/projetos/box/Box%20(14).jpeg",
          "/projetos/box/Box%20(15).jpeg",
          "/projetos/box/Box%20(16).jpeg",
          "/projetos/box/Box%20(17).jpeg",
          "/projetos/box/Box%20(18).jpeg",
          "/projetos/box/Box%20(19).jpeg",
          "/projetos/box/Box%20(20).jpeg",
          "/projetos/box/Box%20(21).jpeg",
          "/projetos/box/Box%20(22).jpeg",
          "/projetos/box/Box%20(23).jpeg",
          "/projetos/box/Box%20(24).jpeg",
          "/projetos/box/Box%20(25).jpeg",
          "/projetos/box/Box%20(26).jpeg",
          "/projetos/box/Box%20(27).jpeg",
          "/projetos/box/Box%20(28).jpeg",
          "/projetos/box/Box%20(29).jpeg",
          "/projetos/box/Box%20(30).jpeg",
          "/projetos/box/Box%20(31).jpeg",
          "/projetos/box/Box%20(32).jpeg",
          "/projetos/box/Box%20(33).jpeg",
          "/projetos/box/Box%20(34).jpeg",
          "/projetos/box/Box%20(35).jpeg",
          "/projetos/box/Box%20(36).jpeg",
        ],
        github: "https://github.com/luigiikk/box-2.0",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "A partir do 4º Ano",
        habilidades: ["Impressão 3D", "Prototipagem", "Eletrônica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: [
          "Luigi Mateus",
          "Bruno Bispo",
          "Renan Carvalho",
          "João Filipe",
        ],
      },

      {
        slug: "codetable",
        categorias: ["impressao-3d", "educacao"],
        titulo: "Computação Divertida: Floresta Encantada",
        subtitulo: "Jogo de tabuleiro educativo sobre lógica e programação.",
        sinopse:
          "Aventura em uma floresta mágica com missões, desafios e trabalho em equipe.",
        descricao:
          "Jogo de tabuleiro que ensina conceitos de computação por meio de comandos, desafios e resolução de problemas, estimulando o raciocínio lógico e a cooperação.",
        chamada: "",
        tecnologias: ["Impressão 3D", "Prototipagem"],
        capa: "/projetos/codetable/Codetable%20(3).jpeg",
        imagens: [
          "/projetos/codetable/Codetable%20(1).jpeg",
          "/projetos/codetable/Codetable%20(2).jpeg",
          "/projetos/codetable/Codetable%20(3).jpeg",
          "/projetos/codetable/Codetable%20(4).jpeg",
          "/projetos/codetable/Codetable%20(5).jpeg",
          "/projetos/codetable/Codetable%20(6).jpeg",
          "/projetos/codetable/Codetable%20(7).jpeg",
          "/projetos/codetable/Codetable%20(8).jpeg",
          "/projetos/codetable/Codetable%20(9).jpeg",
          "/projetos/codetable/Codetable%20(10).jpeg",
        ],
        github:
          "https://github.com/eduardapastore/Computacao..Divertida-Floresta..Encantada",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Fundamental 1",
        habilidades: ["Impressão 3D", "Prototipagem"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: [
          "Paulo Matheus",
          "Pedro Paulo",
          "Maria Eduarda",
          "João Cleber",
        ],
      },
    ],
  },

  {
    semestre: "2026.1",
    disciplina: "Projeto de Extensão 2",
    curso: "Engenharia de Software",
    periodo: "agosto a dezembro de 2026",

    projetos: [
      {
        slug: "beeduino",
        categorias: ["eletronica", "programacao", "iot"],
        titulo: "BeeDuino",
        subtitulo: "Monitoramento inteligente de colmeias",
        sinopse:
          "Sistema de monitoramento de colmeias utilizando sensores e Internet das Coisas.",
        descricao:
          "Projeto de extensão da UNEB voltado ao monitoramento de temperatura e umidade de colmeias. Utiliza uma placa ESP32 integrada a sensores e a um aplicativo para Windows e Android, permitindo acompanhar informações e consultar históricos e estatísticas.",
        chamada: "",
        tecnologias: [
          "ESP32",
          "DHT22",
          "C++",
          "Qt",
          "Supabase",
          "Bluetooth",
          "Wi-Fi",
        ],
        capa: "/projetos/beeduino/capa.jpeg",
        imagens: [
          "/projetos/beeduino/foto-01.jpeg",
          "/projetos/beeduino/foto-02.jpeg",
          "/projetos/beeduino/foto-03.jpeg",
        ],
        github:
          "https://github.com/gabrielBispoTolentino/ProjExtensao-UNEB-Abelhas",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todos os Públicos",
        habilidades: ["Programação", "Eletrônica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: [],
      },

      {
        slug: "tomagoshi-esp32",
        categorias: ["robotica", "impressao-3d", "programacao", "eletronica"],
        titulo: "Tomagoshi ESP32",
        subtitulo: "Robô interativo e mascote virtual",
        sinopse:
          "Robô de mesa inspirado no Tamagotchi, desenvolvido com ESP32 e impressão 3D.",
        descricao:
          "Projeto que integra programação, eletrônica, robótica e fabricação digital. O dispositivo apresenta um mascote virtual interativo com expressões, indicadores de energia, felicidade e saciedade, além de minijogos e funcionalidades de interação com o usuário.",
        chamada: "",
        tecnologias: [
          "ESP32",
          "Arduino IDE",
          "C++",
          "Display TFT ST7735",
          "Impressão 3D",
          "EEPROM",
        ],
        capa: "/projetos/tomagoshi/capa.jpeg",
        imagens: [
          "/projetos/tomagoshi/foto-01.jpeg",
          "/projetos/tomagoshi/foto-02.jpeg",
          "/projetos/tomagoshi/foto-03.jpeg",
        ],
        github: "https://github.com/NanSP/tomagoshi_ESP32",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Ensino Fundamental 1",
        habilidades: ["Programação", "Eletrônica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: [],
      },

      {
        slug: "codetables-medieval",
        categorias: ["programacao", "educacao"],
        titulo: "CodeTables: Medieval",
        subtitulo: "Aprendendo programação através de jogos",
        sinopse:
          "Jogo de tabuleiro estratégico que ensina lógica de programação de maneira interativa.",
        descricao:
          "CodeTables: Medieval é um jogo educativo de tabuleiro que utiliza comandos inspirados na programação por blocos. Os participantes elaboram sequências de instruções para movimentar personagens, superar obstáculos e alcançar objetivos, desenvolvendo raciocínio lógico, pensamento computacional e trabalho em equipe.",
        chamada: "",
        tecnologias: [
          "Lógica de programação",
          "Programação por blocos",
          "Pensamento computacional",
          "Design de jogos",
          "Gamificação",
        ],
        capa: "/projetos/codetables/capa.jpeg",
        imagens: [
          "/projetos/codetables/foto-01.jpeg",
          "/projetos/codetables/foto-02.jpeg",
          "/projetos/codetables/foto-03.jpeg",
        ],
        github: "https://github.com/neemo-o/codetables-medieval",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Ensino Fundamental 1 e 2",
        habilidades: ["Impressão 3D", "Prototipagem"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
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
        sinopse:
          "Console portátil desenvolvido com ESP32 para aprendizagem através de jogos educativos.",
        descricao:
          "O ESPlay é uma plataforma educacional que integra eletrônica, programação e fabricação digital. A proposta permite que estudantes construam e programem seu próprio console portátil, utilizando jogos educativos para aprender diferentes conteúdos. O projeto também disponibiliza ferramentas para criação de jogos e acompanhamento da aprendizagem pelos professores.",
        chamada: "",
        tecnologias: [
          "ESP32",
          "Arduino",
          "C++",
          "Display TFT ST7735S",
          "Impressão 3D",
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "Bun",
          "Web Serial",
        ],
        capa: "/projetos/esplay/capa.jpeg",
        imagens: [
          "/projetos/esplay/foto-01.jpeg",
          "/projetos/esplay/foto-02.jpeg",
          "/projetos/esplay/foto-03.jpeg",
        ],
        github: "https://github.com/GustavoHVNMatos/ESPlay",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Fundamental 1",
        habilidades: ["Eletrônica", "Programação", "Impressão 3D"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: [],
      },

      {
        slug: "projeto-otto",
        categorias: ["robotica"],
        titulo: "Projeto Otto",
        subtitulo: "Robótica e cultura maker",
        sinopse:
          "Projeto de robótica voltado à construção de um protótipo físico.",
        descricao:
          "Projeto relacionado à robótica e à cultura maker, explorando a construção prática de um protótipo. O repositório disponibiliza registros fotográficos do desenvolvimento do Otto.",
        chamada: "",
        tecnologias: ["Robótica", "Prototipagem"],
        capa: "/projetos/otto/capa.jpeg",
        imagens: [
          "/projetos/otto/foto-01.jpeg",
          "/projetos/otto/foto-02.jpeg",
          "/projetos/otto/foto-03.jpeg",
        ],
        github: "https://github.com/jadson43/projeto_Otto",
        video: "",
        dataCriacao: "2026-08",
        publicoAlvo: "Todas as Idades",
        habilidades: ["Robótica"],
        caracteristicas: [
          {
            icone: "",
            titulo: "",
            descricao: "",
          },
        ],
        autores: [],
      },
    ],
  },
];

export const PROJETOS = TURMAS.flatMap((turma) =>
  (turma.projetos || []).map((projeto) =>
    normalizarProjeto(projeto, turma),
  ),
);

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

export const acharCategoria = (slug) =>
  CATEGORIAS.find((categoria) => categoria.slug === slug);

export const contarPorCategoria = (slug) =>
  PROJETOS.filter((projeto) => projeto.categorias.includes(slug)).length;

export const acharProjeto = (slug) =>
  PROJETOS.find((projeto) => projeto.slug === slug);

export const acharJogo = acharProjeto;

export function jogoDoDia(data = new Date()) {
  if (PROJETOS.length === 0) return null;

  const diaDoAno = Math.floor(
    (data - new Date(data.getFullYear(), 0, 0)) / 86400000,
  );

  const semente = data.getFullYear() * 372 + diaDoAno;
  const misturado = (semente * 2654435761) % 4294967296;

  return PROJETOS[misturado % PROJETOS.length];
}

export const acharTurma = (semestre) =>
  TURMAS.find((turma) => turma.semestre === semestre);

export const ACENTOS = [
  "#3457a0",
  "#e1613f",
  "#2f7d6a",
  "#f2a93b",
  "#7a4fa3",
];

export const PUBLICOS = {
  "a-partir-4ano": "A partir do 4º ano do Ensino Fundamental",
};

export const PUBLICOS_CURTO = {
  "a-partir-4ano": "A partir do 4º ano",
};

export function formatarData(iso) {
  const meses = [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
  ];

  const [ano, mes] = String(iso).split("-");

  return mes ? `${meses[Number(mes) - 1]} de ${ano}` : ano;
}

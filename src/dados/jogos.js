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
    semestre: "",
    disciplina: "",
    curso: "",
    periodo: "",
    projetos: [
      {
        slug: "",
        categorias: [],
        titulo: "",
        subtitulo: "",
        sinopse: "",
        descricao: "",
        chamada: "",
        capa: "",
        video: "",
        dataCriacao: "",
        publicoAlvo: "",
        habilidades: [],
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
  }
];

// --- Derivados, para quem consome o catalogo --------------------------------

/** Todos os jogos, de todas as turmas, com a turma embutida em cada um. */
export const JOGOS = TURMAS.flatMap((turma) =>
  turma.jogos.map((jogo) => ({ ...jogo, turma })),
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
    slug: 'matematica',
    nome: 'Matemática',
    descricao: 'Desafios, raciocínio e lógica na prática.',
    cor: '#6c3df0',
    fundo: '#f1ecff',
  },
  {
    slug: 'portugues',
    nome: 'Português',
    descricao: 'Leitura, escrita e comunicação.',
    cor: '#e03a73',
    fundo: '#ffecf2',
  },
  {
    slug: 'ciencias',
    nome: 'Ciências',
    descricao: 'Descobertas que transformam o mundo.',
    cor: '#1f9a6a',
    fundo: '#e6f7ef',
  },
  {
    slug: 'logica',
    nome: 'Lógica',
    descricao: 'Pense, resolva e vá além.',
    cor: '#e08a12',
    fundo: '#fff3df',
  },
  {
    slug: 'natureza',
    nome: 'Natureza',
    descricao: 'O planeta, os seres vivos e um futuro melhor.',
    cor: '#2f7fd8',
    fundo: '#e9f2fe',
  },
  {
    slug: 'historia-geografia',
    nome: 'História e Geografia',
    descricao: 'O Brasil, o mundo e quem veio antes.',
    cor: '#b05a22',
    fundo: '#fbeee4',
  },
  {
    slug: 'artes',
    nome: 'Arte e Música',
    descricao: 'Ritmo, expressão e criatividade em movimento.',
    cor: '#a63fc4',
    fundo: '#f8eafd',
  },
  {
    slug: 'tecnologia',
    nome: 'Tecnologia',
    descricao: 'Teclado, agilidade e o mundo digital.',
    cor: '#0f8ea8',
    fundo: '#e3f4f9',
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

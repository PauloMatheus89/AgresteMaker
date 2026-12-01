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
    semestre: '2026.2',
    disciplina: 'Web1',
    curso: 'Engenharia de Software',
    periodo: 'agosto a dezembro de 2026',
    jogos: [
      {
        slug: 'algoritimando',
        progresso: {
          chaves: ['algoritimando-progresso', 'algoritimando-perfil'],
          resumir: (v) => {
            const lerJson = (valor) => {
              try {
                return JSON.parse(valor || '{}');
              } catch {
                return {};
              }
            };

            const progresso = lerJson(v['algoritimando-progresso']);
            const perfil = lerJson(v['algoritimando-perfil']);
            const estrelas = Object.values(progresso).reduce(
              (total, chamado) =>
                total +
                (Array.isArray(chamado?.niveis)
                  ? chamado.niveis.reduce((soma, n) => soma + (Number(n) || 0), 0)
                  : 0),
              0,
            );
            const concluidos = Object.keys(perfil.concluidos ?? {}).length;

            return [
              estrelas > 0 && { rotulo: 'Estrelas', valor: estrelas },
              concluidos > 0 && { rotulo: 'Chamados concluídos', valor: `${concluidos} de 8` },
              perfil.senior && { rotulo: 'Cargo', valor: 'Agente Sênior' },
              !perfil.senior && perfil.promovido && { rotulo: 'Cargo', valor: 'Agente' },
            ].filter(Boolean);
          },
        },
        categorias: ['tecnologia', 'logica'],
        titulo: 'Algoritimando',
        subtitulo: 'Organize os passos, resolva os chamados e pense como um programador!',
        sinopse: 'Uma aventura de lógica em que cada missão ensina a transformar tarefas do cotidiano em sequências claras e eficientes.',
        descricao: 'Em Algoritimando, a criança se torna agente de uma central de ajuda e recebe chamados como preparar um sanduíche, organizar uma mochila e orientar a travessia de uma rua. Para resolver cada missão, é preciso arrastar os cartões e colocar as ações em uma ordem válida, observando dependências, repetições, condições e etapas que podem acontecer ao mesmo tempo. A cada nível concluído, o Robô-guia relaciona a atividade ao conceito de algoritmo.',
        chamada: 'Uma forma visual e divertida de desenvolver pensamento computacional, raciocínio lógico e capacidade de decompor problemas!',
        capa: '/capas/algoritimando.webp',
        video: 'ZmbR8xGsXE8',
        dataCriacao: '2026-11',
        publicoAlvo: 'a-partir-4ano',
        habilidades: [
          'Pensamento computacional e algoritmos',
          'Ordenação lógica de sequências',
          'Decomposição e resolução de problemas',
          'Reconhecimento de condições, repetições e dependências',
        ],
        caracteristicas: [
          { icone: '🧩', titulo: 'Sequências interativas', descricao: 'Cartões de ações podem ser arrastados para construir uma solução passo a passo.' },
          { icone: '🤖', titulo: 'Robô-guia', descricao: 'Dicas explicam as consequências de uma ordem incorreta sem entregar toda a resposta.' },
          { icone: '⭐', titulo: 'Progressão por missões', descricao: 'O jogador conquista estrelas, selos e promoções ao concluir os chamados da cidade.' },
        ],
        autores: ['Paulo Helder de Santana Souza', 'Murilo do Vale Moreira Santana', 'Maria Eduarda Nascimento Silva', 'Gustavo Santos Souza'],
        jogo: { tipo: 'estatico', entrada: '/2026.2/Algoritimando/index.html' },
      },
      {
        slug: 'ilha-do-conhecimento',
        categorias: ['matematica', 'logica'],
        titulo: 'Ilha do Conhecimento',
        subtitulo: 'Conquiste quatro chaves, supere desafios matemáticos e ajude a resgatar um amigo especial!',
        sinopse: 'Uma aventura em pixel art que transforma matemática, memória e raciocínio lógico em uma jornada por uma ilha cheia de descobertas.',
        descricao: 'Em Ilha do Conhecimento, a criança explora uma ilha conectada e precisa conquistar quatro chaves para libertar um gato. Cada região propõe um tipo de desafio: operações aritméticas, álgebra inicial, geometria e um labirinto que trabalha memória e raciocínio lógico. Entre um desafio e outro, o jogador movimenta a personagem pelo mapa, encontra caminhos e acompanha uma história em quadrinhos que apresenta a missão.',
        chamada: 'Explore, calcule e pense com estratégia em uma aventura matemática colorida, acolhedora e cheia de segredos!',
        capa: '/capas/ilha-do-conhecimento.webp',
        video: 'qMFyPW43UGM',
        dataCriacao: '2026-11',
        publicoAlvo: 'a-partir-4ano',
        habilidades: [
          'Operações aritméticas e cálculo mental',
          'Álgebra inicial e reconhecimento de padrões',
          'Geometria e percepção espacial',
          'Memória, raciocínio lógico e resolução de problemas',
        ],
        caracteristicas: [
          { icone: '🗺️', titulo: 'Ilha explorável', descricao: 'Um mapa conectado em pixel art conduz a criança entre as diferentes regiões do conhecimento.' },
          { icone: '🔑', titulo: 'Quatro desafios', descricao: 'Cada área vencida entrega uma chave necessária para concluir a missão de resgate.' },
          { icone: '🐱', titulo: 'Aventura com propósito', descricao: 'A história, os tutoriais e o objetivo de salvar o gato dão sentido a cada atividade matemática.' },
        ],
        autores: ['Daniel Pinheiro dos Santos', 'Gabriel Jacob', 'Luiz Seneterri'],
        jogo: { tipo: 'estatico', entrada: '/2026.2/IlhaDoConhecimento/index.html' },
      },
      {
        slug: 'robo-ritmado',
        progresso: {
          chaves: ['robo-ritmado-best-v04', 'rr-worlds-v07', 'robo-ritmado-toys-unlocked'],
          resumir: (v) => {
            const melhor = Number(v['robo-ritmado-best-v04']) || 0;
            const progresso = Math.max(0, Number(v['rr-worlds-v07']) || 0);
            const mundos = Math.min(10, progresso + 1);

            return [
              melhor > 0 && { rotulo: 'Melhor pontuação', valor: melhor.toLocaleString('pt-BR') },
              { rotulo: 'Mundos liberados', valor: `${mundos} de 10` },
              progresso >= 10 && { rotulo: 'Fase final', valor: 'Liberada' },
            ].filter(Boolean);
          },
        },
        categorias: ['artes', 'tecnologia'],
        titulo: 'Robô Ritimado',
        subtitulo: 'Acompanhe a batida, atravesse mundos musicais e ajude Pixel a voltar para casa!',
        sinopse: 'Uma aventura musical futurista em que ritmo, coordenação e atenção conduzem Pixel por dez mundos e uma grande apresentação final.',
        descricao: 'Em Robô Ritimado, a criança acompanha as setas no compasso da música e usa o teclado ou os controles de toque para ajudar Pixel a completar cada apresentação. A jornada passa por dez mundos com cenários, músicas e metas próprias, além de uma fase final que conclui a história. Sequências precisas ativam o Frenesi e aumentam a pontuação, enquanto diálogos, tutoriais e mensagens de incentivo acolhem diferentes ritmos de aprendizagem. O jogo também oferece ajustes de cores, movimento, velocidade, legendas, som e sensibilidade visual.',
        chamada: 'Uma jornada de música e descobertas que desenvolve percepção rítmica, coordenação motora e concentração!',
        capa: '/capas/robo-ritmado.webp',
        video: 'VnDeM4QQQg0',
        dataCriacao: '2026-11',
        publicoAlvo: 'a-partir-4ano',
        habilidades: [
          'Percepção rítmica e musical',
          'Coordenação entre estímulos visuais e resposta motora',
          'Atenção, concentração e tempo de reação',
          'Persistência e acompanhamento de sequências',
        ],
        caracteristicas: [
          { icone: '🎵', titulo: 'Dez mundos musicais', descricao: 'Cada mundo apresenta uma música, um cenário e uma meta de pontuação diferentes.' },
          { icone: '🤖', titulo: 'A jornada de Pixel', descricao: 'Cenas e diálogos conectam as apresentações em uma aventura futurista completa.' },
          { icone: '♿', titulo: 'Acessibilidade ajustável', descricao: 'Controles de cores, movimento, legendas, velocidade, som e sensibilidade visual adaptam a experiência.' },
        ],
        autores: ['Ísis Maria Teles de Oliveira', 'Fernanda da Silva Bispo', 'Luis Fabiano Moreira Teles'],
        jogo: { tipo: 'estatico', entrada: '/2026.2/RoboRitimado/index.html' },
      },
      {
        slug: 'sinfonia-dos-cristais',
        progresso: {
          chaves: ['crystal-campaign-v4'],
          resumir: (v) => {
            let campanha = {};

            try {
              campanha = JSON.parse(v['crystal-campaign-v4'] || '{}') || {};
            } catch {
              campanha = {};
            }

            const concluidas = Array.isArray(campanha.completed)
              ? campanha.completed.filter((id) => Number.isInteger(id))
              : [];
            const fasesPrincipais = concluidas.filter((id) => id >= 1 && id <= 20).length;
            const recordes = campanha.records && typeof campanha.records === 'object'
              ? Object.values(campanha.records)
              : [];
            const estrelas = recordes.reduce(
              (total, recorde) => total + Math.max(0, Number(recorde?.stars) || 0),
              0,
            );

            return [
              fasesPrincipais > 0 && { rotulo: 'Fases restauradas', valor: `${fasesPrincipais} de 20` },
              estrelas > 0 && { rotulo: 'Estrelas', valor: estrelas },
              concluidas.includes(21) && { rotulo: 'Porta Ancestral', valor: 'Concluída' },
            ].filter(Boolean);
          },
        },
        categorias: ['matematica', 'artes', 'natureza'],
        titulo: 'Sinfonia dos Cristais',
        subtitulo: 'Conecte cristais, acompanhe o ritmo e restaure a harmonia dos biomas brasileiros!',
        sinopse: 'Uma aventura matemática em pixel art na qual cristais, música e exploração transformam conceitos abstratos em descobertas visuais.',
        descricao: 'Em Sinfonia dos Cristais, a criança ajuda uma pequena fada a restaurar a energia de quatro biomas: Caverna, Floresta, Rio e Caatinga. Ao longo de 20 fases e uma sequência final, os desafios apresentam de forma visual fusão e separação de quantidades, frações, divisão, padrões e relações matemáticas. Cristais podem ser arrastados, combinados e conectados, enquanto fases musicais convidam o jogador a observar sequências e acompanhar o ritmo. A experiência aceita mouse, teclado e toque e inclui ajustes de acessibilidade.',
        chamada: 'Matemática, música e natureza se encontram em uma jornada visual repleta de cristais, ritmo e descobertas!',
        capa: '/capas/sinfonia-dos-cristais.webp',
        video: 'dTWXbi_qgrU',
        dataCriacao: '2026-11',
        publicoAlvo: 'a-partir-4ano',
        habilidades: [
          'Raciocínio matemático visual',
          'Operações, frações e divisão',
          'Reconhecimento de padrões e relações',
          'Ritmo, coordenação e consciência ambiental',
        ],
        caracteristicas: [
          { icone: '💎', titulo: 'Matemática com cristais', descricao: 'Quantidades e relações são exploradas de forma concreta por meio de cristais que podem ser combinados e conectados.' },
          { icone: '🌿', titulo: 'Quatro biomas', descricao: 'Caverna, Floresta, Rio e Caatinga formam uma campanha com 20 fases e uma grande conclusão.' },
          { icone: '🎵', titulo: 'Desafios musicais', descricao: 'Ritmo, padrões sonoros e sequências visuais tornam a jornada variada e multissensorial.' },
        ],
        autores: ['Heitor Givercy Nascimento Macedo', "Ítalo Marcus de Sant'Ana Freitas", 'Eyder Gabriel Sanches Brandão', 'Ítalo José Bomfim da Rocha'],
        jogo: { tipo: 'estatico', entrada: '/2026.2/SinfoniaDosCristais/index.html' },
      },
      {
        slug: 'rocketbloom',
        progresso: {
          chaves: ['rocketbloom.progress.v1'],
          resumir: (v) => {
            let progresso = {};

            try {
              progresso = JSON.parse(v['rocketbloom.progress.v1'] || '{}') || {};
            } catch {
              progresso = {};
            }

            const fases = Array.isArray(progresso.completedStageIds)
              ? new Set(progresso.completedStageIds).size
              : 0;
            const plantas = Array.isArray(progresso.rescuedPlantIds)
              ? new Set(progresso.rescuedPlantIds).size
              : 0;
            const recursos = Number(progresso.coins) || 0;

            return [
              fases > 0 && { rotulo: 'Fases concluídas', valor: `${Math.min(fases, 20)} de 20` },
              plantas > 0 && { rotulo: 'Plantas resgatadas', valor: `${Math.min(plantas, 4)} de 4` },
              recursos > 0 && { rotulo: 'Moedas coletadas', valor: recursos.toLocaleString('pt-BR') },
            ].filter(Boolean);
          },
        },
        categorias: ['matematica', 'natureza'],
        titulo: 'RocketBloom',
        subtitulo: 'Pilote um foguete, resolva desafios matemáticos e resgate plantas em quatro planetas!',
        sinopse: 'Uma corrida espacial educativa que combina operações matemáticas, reflexos e sustentabilidade em uma missão interplanetária.',
        descricao: 'Em RocketBloom, a criança pilota um foguete científico por Terra, Marte, Saturno e Netuno. Durante cada viagem, precisa desviar de aviões, asteroides, cometas e outros obstáculos, coletar moedas e conduzir a nave até a alternativa correta das perguntas matemáticas. A campanha reúne 20 fases com dificuldade progressiva: adição na Terra, subtração em Marte, multiplicação em Saturno e divisão em Netuno. Cada planeta também apresenta uma espécie vegetal a ser resgatada e cultivada no laboratório.',
        chamada: 'Matemática em alta velocidade para explorar planetas, superar obstáculos e fazer a vida florescer pelo espaço!',
        capa: '/capas/rocketbloom.webp',
        video: 'yYbFPtfU9ro',
        dataCriacao: '2026-11',
        publicoAlvo: 'a-partir-4ano',
        habilidades: [
          'Adição, subtração, multiplicação e divisão',
          'Cálculo mental e tomada de decisão',
          'Coordenação motora, atenção e reflexos',
          'Sustentabilidade e cuidado com espécies vegetais',
        ],
        caracteristicas: [
          { icone: '🚀', titulo: 'Missão interplanetária', descricao: 'Vinte fases levam o foguete pela Terra, Marte, Saturno e Netuno com desafios progressivos.' },
          { icone: '➗', titulo: 'Respostas em movimento', descricao: 'As alternativas atravessam a rota e devem ser alcançadas enquanto o jogador desvia dos obstáculos.' },
          { icone: '🌱', titulo: 'Laboratório de plantas', descricao: 'Espécies resgatadas crescem no laboratório e representam o impacto sustentável da missão.' },
        ],
        autores: ['Isaac Pessoa', 'Luiz Neto', 'Ricardo Santos', 'Thiago Pinheiro'],
        jogo: { tipo: 'estatico', entrada: '/2026.2/RocketBloom/index.html' },
      },
      {
        slug: 'guardiao-da-natureza',
        progresso: {
          chaves: ['guardiao.mapa.progresso.v1'],
          resumir: (v) => {
            let progresso = {};

            try {
              progresso = JSON.parse(v['guardiao.mapa.progresso.v1'] || '{}') || {};
            } catch {
              progresso = {};
            }

            const concluidas = Array.isArray(progresso.completed)
              ? [...new Set(progresso.completed.filter((id) => Number.isInteger(id) && id >= 1 && id <= 5))]
              : progresso.completedFirst === true
                ? [1]
                : [];

            return [
              concluidas.length > 0 && { rotulo: 'Regiões restauradas', valor: `${concluidas.length} de 5` },
              concluidas.length > 0 && { rotulo: 'Fragmentos do colar', valor: `${concluidas.length} de 5` },
              concluidas.length === 5 && { rotulo: 'Árvore Guardiã', valor: 'Restaurada' },
            ].filter(Boolean);
          },
        },
        categorias: ['natureza', 'logica'],
        titulo: 'Guardião da Natureza',
        subtitulo: 'Acompanhe Kai e Flora por cinco regiões e ajude a restaurar a Árvore Guardiã!',
        sinopse: 'Uma aventura de exploração e cuidado ambiental em que cada missão recupera uma parte da ilha e fortalece a conexão com a natureza.',
        descricao: 'Em Guardião da Natureza, a criança acompanha Kai e sua coruja Flora por cinco regiões que precisam de cuidado. A jornada combina exploração, diálogos, coleta de itens e pequenas missões ambientais para recuperar a floresta, os cursos d’água e outros ecossistemas. Cada região concluída entrega um fragmento para o colar do guardião e devolve vida ao mapa. Ao reunir os cinco cristais, o jogador pode chegar à Árvore Guardiã e concluir a história. O jogo oferece controles por teclado, toque e opções de áudio, imagem e acessibilidade.',
        chamada: 'Explore, cuide e transforme cada região em uma jornada de amizade, responsabilidade e renovação ambiental!',
        capa: '/capas/guardiao-da-natureza.webp',
        video: 'T0GIqYmKqqY',
        dataCriacao: '2026-11',
        publicoAlvo: 'a-partir-4ano',
        habilidades: [
          'Consciência ambiental e cuidado com ecossistemas',
          'Exploração, observação e resolução de missões',
          'Coordenação motora e orientação espacial',
          'Responsabilidade, cooperação e persistência',
        ],
        caracteristicas: [
          { icone: '🌳', titulo: 'Cinco regiões vivas', descricao: 'Cada missão recupera uma paisagem e aproxima Kai da Árvore Guardiã.' },
          { icone: '🦉', titulo: 'Kai e Flora', descricao: 'A dupla explora a ilha, conversa com seus habitantes e aprende diferentes formas de cuidar.' },
          { icone: '💠', titulo: 'Colar do guardião', descricao: 'Cinco fragmentos registram as conquistas e revelam o caminho para o encerramento da jornada.' },
        ],
        autores: ['Iuri Barroso Nascimento', 'Hicham Mohamed El Attar', 'Eric Nascimento', 'Natson Evangelista'],
        jogo: { tipo: 'estatico', entrada: '/2026.2/GuardiaoDaNatureza/index.html' },
      },
    ],
  },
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

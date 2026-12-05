import { Link, useParams } from "react-router-dom";

import Layout from "../componentes/Layout";
import CardJogo from "../componentes/CardJogo";
import Icone from "../componentes/Icone";

import * as DadosInfo from "../dados/projetosInfo";

let DadosFallback = {};
try {
  DadosFallback = await import("../dados/projetos");
} catch {
  DadosFallback = {};
}

const TURMAS =
  Array.isArray(DadosInfo.TURMAS) && DadosInfo.TURMAS.length > 0
    ? DadosInfo.TURMAS
    : Array.isArray(DadosFallback.TURMAS)
      ? DadosFallback.TURMAS
      : [];

const PROJETOS =
  Array.isArray(DadosInfo.PROJETOS) && DadosInfo.PROJETOS.length > 0
    ? DadosInfo.PROJETOS
    : Array.isArray(DadosFallback.PROJETOS)
      ? DadosFallback.PROJETOS
      : [];

const ACENTOS = Array.isArray(DadosInfo.ACENTOS) && DadosInfo.ACENTOS.length > 0
  ? DadosInfo.ACENTOS
  : Array.isArray(DadosFallback.ACENTOS) && DadosFallback.ACENTOS.length > 0
    ? DadosFallback.ACENTOS
    : ["#c85a32", "#4a6b53", "#3457a0", "#d9a45b"];

function obterEstudantesDaTurma(projetos) {
  const nomes = [];
  const vistos = new Set();

  for (const projeto of projetos) {
    if (!Array.isArray(projeto.autores)) continue;
    for (const autor of projeto.autores) {
      const limpo = String(autor || "").trim();
      if (!limpo) continue;
      const chave = limpo.toLowerCase();
      if (!vistos.has(chave)) {
        vistos.add(chave);
        nomes.push(limpo);
      }
    }
  }

  return nomes;
}

function Turma() {
  const { semestre } = useParams();
  const codigoTurma = decodeURIComponent(semestre || "");

  const indiceTurma = TURMAS.findIndex(
    (t) =>
      String(t.semestre) === codigoTurma ||
      String(t.slug) === codigoTurma ||
      String(t.id) === codigoTurma
  );

  const turmaEncontrada = indiceTurma >= 0 ? TURMAS[indiceTurma] : null;
  const corDestaque =
    turmaEncontrada?.cor || ACENTOS[indiceTurma >= 0 ? indiceTurma % ACENTOS.length : 0];

  const projetosDaTurma = Array.isArray(turmaEncontrada?.projetos)
    ? turmaEncontrada.projetos.map((projeto) => ({
        ...projeto,
        turma: turmaEncontrada,
      }))
    : PROJETOS.filter(
        (projeto) =>
          String(projeto.turma?.semestre) === codigoTurma ||
          String(projeto.turma?.slug) === codigoTurma ||
          String(projeto.turma) === codigoTurma
      );

  const estudantes = obterEstudantesDaTurma(projetosDaTurma);
  const tituloTurma = turmaEncontrada
    ? `Turma ${turmaEncontrada.semestre}`
    : `Turma ${codigoTurma}`;

  const linhaInfo = [
    turmaEncontrada?.curso,
    turmaEncontrada?.disciplina,
    turmaEncontrada?.periodo,
  ]
    .filter(Boolean)
    .join(" · ");

  const resumoTurma =
    projetosDaTurma.length > 0
      ? `Esta turma publicou ${projetosDaTurma.length} ${
          projetosDaTurma.length === 1 ? "projeto" : "projetos"
        }${
          estudantes.length > 0
            ? `, com ${estudantes.length} ${
                estudantes.length === 1 ? "estudante envolvido" : "estudantes envolvidos"
              }`
            : ""
        }.`
      : "";

  return (
    <Layout>
      <section
        className="am-turma-pagina"
        aria-labelledby="titulo-turma"
        style={{ "--turma-cor": corDestaque }}
      >
        <div className="bq-largura">
          <header className="am-turma-topo">
            <h1 id="titulo-turma">{tituloTurma}</h1>
            {(linhaInfo || resumoTurma) && (
              <p className="am-turma-subtitulo">
                {linhaInfo && <span>{linhaInfo}. </span>}
                {resumoTurma}
              </p>
            )}
          </header>

          <div className="am-turma-secao-cabeca">
            <h2 className="bq-turma-titulo">Os projetos</h2>
            <Link to="/#turmas-secao" className="am-turma-ver-todas">
              → Ver todas as turmas
            </Link>
          </div>

          {projetosDaTurma.length > 0 ? (
            <div className="am-grade-catalogo">
              {projetosDaTurma.map((projeto) => (
                <CardJogo
                  key={projeto.slug}
                  projeto={projeto}
                  jogo={projeto}
                />
              ))}
            </div>
          ) : (
            <div className="bq-espaco-vazio">
              <p>Nenhum projeto encontrado para esta turma no momento.</p>
              <Link className="bq-botao bq-botao-principal" to="/projetos">
                Ver todos os projetos
              </Link>
            </div>
          )}

          {estudantes.length > 0 && (
            <section
              className="am-turma-estudantes-bloco"
              aria-labelledby="titulo-estudantes-turma"
            >
              <h2 id="titulo-estudantes-turma" className="am-turma-estudantes-rotulo">
                ESTUDANTES DA TURMA
              </h2>

              <div className="am-turma-estudantes-cartao">
                <p className="am-turma-estudantes-lista">
                  {estudantes.map((nome, idx) => (
                    <span key={`${nome}-${idx}`} className="am-turma-estudante-nome">
                      {nome}
                    </span>
                  ))}
                </p>
                <p className="am-turma-estudantes-unidade">
                  Universidade do Estado da Bahia — Campus II, Alagoinhas
                </p>
              </div>
            </section>
          )}

          <div className="am-chamada-faixa">
            <div className="am-chamada-faixa-texto">
              <h3>Pronto para construir algo novo?</h3>
              <p>
                Explore os projetos, conheça as áreas de atuação e descubra o
                que estamos desenvolvendo.
              </p>
            </div>

            <Link className="bq-botao bq-botao-principal" to="/projetos">
              Explorar projetos
              <Icone nome="seta" tamanho={17} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Turma;
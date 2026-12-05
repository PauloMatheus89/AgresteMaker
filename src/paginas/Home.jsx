import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Layout from "../componentes/Layout";
import Hero from "../componentes/Hero";
import BarraCategorias from "../componentes/BarraCategorias";
import Icone from "../componentes/Icone";
import { resolverCapaProjeto } from "../componentes/CardJogo";

import * as DadosInfo from "../dados/projetosInfo";

let DadosFallback = {};
try {
  DadosFallback = await import("../dados/projetos");
} catch {
  DadosFallback = {};
}

const PROJETOS =
  Array.isArray(DadosInfo.PROJETOS) && DadosInfo.PROJETOS.length > 0
    ? DadosInfo.PROJETOS
    : Array.isArray(DadosFallback.PROJETOS)
      ? DadosFallback.PROJETOS
      : [];

const TURMAS =
  Array.isArray(DadosInfo.TURMAS) && DadosInfo.TURMAS.length > 0
    ? DadosInfo.TURMAS
    : Array.isArray(DadosFallback.TURMAS)
      ? DadosFallback.TURMAS
      : [];

const acharCategoria =
  typeof DadosInfo.acharCategoria === "function"
    ? DadosInfo.acharCategoria
    : typeof DadosFallback.acharCategoria === "function"
      ? DadosFallback.acharCategoria
      : () => null;

function obterListaTurmas() {
  if (!Array.isArray(TURMAS) || TURMAS.length === 0) {
    return [];
  }

  return TURMAS.map((turma) => {
    const slug = turma.semestre || turma.slug || turma.id;
    const total = Array.isArray(turma.projetos)
      ? turma.projetos.length
      : PROJETOS.filter(
          (projeto) =>
            projeto.turma?.semestre === turma.semestre ||
            projeto.turma === turma.semestre ||
            projeto.turma === turma
        ).length;

    return {
      slug,
      nome:
        turma.nome ||
        (turma.semestre ? `Turma ${turma.semestre}` : String(slug)),
      periodo: turma.periodo || "",
      total,
    };
  });
}

function Home() {
  const projetoDestaque = PROJETOS[0];
  const turmas = obterListaTurmas();
  const [erroDestaque, setErroDestaque] = useState(false);

  const srcDestaque = projetoDestaque
    ? resolverCapaProjeto(projetoDestaque.capa)
    : null;

  useEffect(() => {
    setErroDestaque(false);
  }, [srcDestaque]);

  return (
    <Layout>
      <Hero />

      <BarraCategorias />

      <section className="am-destaques" aria-labelledby="titulo-destaques">
        <div className="bq-largura">
          <div className="bq-destaque-etiqueta">
            <span id="titulo-destaques">PROJETOS EM DESTAQUE</span>

            <Link to="/projetos">
              Ver todos os {PROJETOS.length} projetos
              <Icone nome="seta" tamanho={16} />
            </Link>
          </div>

          {projetoDestaque && (
            <article className="bq-destaque-cartao">
              <Link
                to={`/projeto/${projetoDestaque.slug}`}
                className="bq-destaque-capa"
              >
                {srcDestaque && !erroDestaque ? (
                  <img
                    src={srcDestaque}
                    alt={projetoDestaque.titulo}
                    loading="lazy"
                    onError={() => setErroDestaque(true)}
                  />
                ) : (
                  <div className="am-capa-placeholder">Agreste Maker</div>
                )}
              </Link>

              <div className="bq-destaque-texto">
                <div className="bq-destaque-areas">
                  {(projetoDestaque.categorias || []).map((slug) => {
                    const categoria = acharCategoria(slug);

                    return (
                      <span
                        key={slug}
                        style={{
                          "--cat-fundo":
                            categoria?.fundo || "var(--bq-musgo-nevoa)",
                          "--cat-cor": categoria?.cor || "var(--bq-musgo)",
                        }}
                      >
                        {categoria?.nome || slug}
                      </span>
                    );
                  })}
                </div>

                <h2>
                  <Link to={`/projeto/${projetoDestaque.slug}`}>
                    {projetoDestaque.titulo}
                  </Link>
                </h2>

                <p className="bq-destaque-sinopse">{projetoDestaque.sinopse}</p>

                <div className="bq-destaque-botoes">
                  <Link
                    className="bq-botao bq-botao-principal"
                    to={`/projeto/${projetoDestaque.slug}`}
                  >
                    Ver projeto
                    <Icone nome="seta" tamanho={17} />
                  </Link>

                  <Link className="bq-botao bq-botao-claro" to="/projetos">
                    Explorar catálogo
                  </Link>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      <section className="am-sobre" aria-label="Turmas do Agreste Maker">
        <div className="bq-largura">
          <article className="am-sobre-cartao am-turmas-unificado">
            <div className="am-sobre-banner">
              <img
                src={`${import.meta.env.BASE_URL}turmaBanner.jpg`}
                alt="Estudantes e integrantes do Agreste Maker organizando projetos, ideias e atividades colaborativas"
                className="am-sobre-banner-img"
                loading="lazy"
              />
            </div>

            {turmas.length > 0 && (
              <div className="am-turmas-grade am-turmas-grade-interna">
                {turmas.map((turma) => (
                  <Link
                    key={turma.slug}
                    to={`/turma/${encodeURIComponent(turma.slug)}`}
                    className="am-turma-card"
                  >
                    <h3>{turma.nome}</h3>
                    <p className="am-turma-card-meta">
                      {turma.total} {turma.total === 1 ? "projeto" : "projetos"}
                      {turma.periodo ? ` · ${turma.periodo}` : ""}
                    </p>
                    <span className="am-turma-card-seta" aria-hidden="true">
                      <Icone nome="seta" tamanho={17} />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </article>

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

export default Home;
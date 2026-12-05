import { Link, useSearchParams } from "react-router-dom";

import Layout from "../componentes/Layout";
import BarraCategorias from "../componentes/BarraCategorias";
import CardJogo from "../componentes/CardJogo";
import Icone from "../componentes/Icone";

import { PROJETOS, acharCategoria } from "../dados/projetos";

function Jogos() {
  const [searchParams] = useSearchParams();
  const slugCategoria = searchParams.get("categoria") || "";

  const categoriaSelecionada = slugCategoria
    ? acharCategoria(slugCategoria)
    : null;

  const projetosFiltrados = categoriaSelecionada
    ? PROJETOS.filter((projeto) =>
        projeto.categorias?.includes(categoriaSelecionada.slug)
      )
    : PROJETOS;

  const tituloPagina = categoriaSelecionada
    ? categoriaSelecionada.nome
    : "Projetos do acervo";

  const subtituloPagina = categoriaSelecionada
    ? categoriaSelecionada.descricao ||
      "Conheça as iniciativas desenvolvidas nesta área no Agreste Maker."
    : "Conheça as iniciativas desenvolvidas no Agreste Maker.";

  return (
    <Layout>
      <section
        className="bq-turma-abertura am-catalogo-abertura"
        aria-labelledby="titulo-catalogo"
        style={
          categoriaSelecionada
            ? {
                "--cat-fundo":
                  categoriaSelecionada.fundo || "var(--bq-azul-nevoa)",
                "--cat-cor": categoriaSelecionada.cor || "var(--bq-azul)",
              }
            : undefined
        }
      >
        <div className="bq-largura">
          <h1 id="titulo-catalogo">{tituloPagina}</h1>
          <p>{subtituloPagina}</p>
        </div>
      </section>

      <BarraCategorias />

      <section className="am-destaques" aria-label="Lista de projetos">
        <div className="bq-largura">
          {categoriaSelecionada && (
            <div className="bq-filtro am-filtro-catalogo" aria-live="polite">
              <span
                className="bq-filtro-selo"
                style={{
                  "--cat-fundo":
                    categoriaSelecionada.fundo || "var(--bq-azul-nevoa)",
                  "--cat-cor": categoriaSelecionada.cor || "var(--bq-azul)",
                }}
              >
                <span>
                  {projetosFiltrados.length}{" "}
                  {projetosFiltrados.length === 1 ? "projeto" : "projetos"} de{" "}
                  {categoriaSelecionada.nome}
                </span>

                <Link
                  to="/projetos"
                  className="bq-filtro-limpar"
                  aria-label={`Limpar filtro de ${categoriaSelecionada.nome}`}
                  title="Limpar filtro"
                >
                  ×
                </Link>
              </span>
            </div>
          )}

          {projetosFiltrados.length > 0 ? (
            <div className="am-grade-catalogo">
              {projetosFiltrados.map((projeto) => (
                <CardJogo key={projeto.slug} projeto={projeto} jogo={projeto} />
              ))}
            </div>
          ) : (
            <div className="bq-espaco-vazio">
              <p>Nenhum projeto encontrado para esta área no momento.</p>
              <Link className="bq-botao bq-botao-principal" to="/projetos">
                Ver todos os projetos
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="am-sobre" aria-labelledby="titulo-sobre-projetos">
        <div className="bq-largura">
          <article className="am-sobre-cartao">
            <div className="am-sobre-banner">
              <img
                src={`${import.meta.env.BASE_URL}turmaBanner.jpg`}
                alt="Estudantes e integrantes do Agreste Maker organizando projetos, ideias e atividades colaborativas"
                className="am-sobre-banner-img"
                loading="lazy"
              />
            </div>

            <div className="am-sobre-corpo">
              <div className="am-sobre-texto">
                <h2 id="titulo-sobre-projetos">Conheça o Agreste Maker</h2>
                <p>
                  O Agreste Maker é uma iniciativa que incentiva a aprendizagem
                  prática, a criatividade e o desenvolvimento de soluções
                  tecnológicas através da cultura maker.
                </p>
              </div>

              <Link className="bq-botao bq-botao-principal" to="/sobre">
                Saiba mais
                <Icone nome="seta" tamanho={17} />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </Layout>
  );
}

export default Jogos;
import { Link, useParams } from "react-router-dom";

import Layout from "../componentes/Layout";
import NaoEncontrada from "./NaoEncontrada";

import { acharProjeto } from "../dados/projetos";

function Jogo() {
  const { slug } = useParams();
  const projeto = acharProjeto(slug);

  if (!projeto) {
    return <NaoEncontrada />;
  }

  return (
    <Layout>
      <div className="bq-largura">
        <nav className="bq-migalhas">
          <Link to="/">Início</Link>
          {" › "}
          <Link to="/projetos">Projetos</Link>
          {" › "}
          {projeto.titulo}
        </nav>
      </div>

      <article className="bq-largura bq-ficha">
        <div className="bq-ficha-topo">
          {projeto.capa ? (
            <img
              className="bq-ficha-capa"
              src={projeto.capa}
              alt={projeto.titulo}
            />
          ) : (
            <div className="am-capa-placeholder">Agreste Maker</div>
          )}

          <div>
            <h1 className="bq-ficha-titulo">{projeto.titulo}</h1>

            <p className="bq-ficha-subtitulo">{projeto.subtitulo}</p>

            {projeto.github ? (
              <a
                className="bq-jogar"
                href={projeto.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver projeto no GitHub ↗
              </a>
            ) : (
              <p>Repositório ainda não disponibilizado.</p>
            )}
          </div>
        </div>

        <section className="bq-bloco">
          <h2>Sobre o projeto</h2>

          <p className="bq-texto">{projeto.descricao}</p>
        </section>

        <section className="bq-bloco">
          <h2>Tecnologias utilizadas</h2>

          <ul className="bq-habilidades">
            {projeto.tecnologias.map((tecnologia) => (
              <li className="bq-habilidade" key={tecnologia}>
                {tecnologia}
              </li>
            ))}
          </ul>
        </section>

        {projeto.autores.length > 0 && (
          <section className="bq-bloco">
            <h2>Equipe responsável</h2>

            <div className="bq-equipe">
              <ul className="bq-equipe-lista">
                {projeto.autores.map((autor) => (
                  <li key={autor}>{autor}</li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>
    </Layout>
  );
}

export default Jogo;

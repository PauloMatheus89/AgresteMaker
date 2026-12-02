import { Link } from "react-router-dom";

import Layout from "../componentes/Layout";
import Hero from "../componentes/Hero";
import BarraCategorias from "../componentes/BarraCategorias";
import CardJogo from "../componentes/CardJogo";

import { PROJETOS } from "../dados/projetos";

function Home() {
  const destaques = PROJETOS.slice(0, 3);

  return (
    <Layout>
      <Hero />

      <BarraCategorias />

      <section className="am-destaques">
        <div className="bq-largura">
          <div className="am-titulo-secao">
            <div>
              <h2>Projetos em destaque</h2>

              <p>Conheça algumas das nossas iniciativas.</p>
            </div>

            <Link className="bq-botao bq-botao-principal" to="/projetos">
              Ver todos os projetos
            </Link>
          </div>

          <div className="bq-grade">
            {destaques.map((projeto) => (
              <CardJogo key={projeto.slug} jogo={projeto} />
            ))}
          </div>
        </div>
      </section>

      <section className="am-sobre">
        <div className="bq-largura">
          <h2>Conheça o Agreste Maker</h2>

          <p>
            O Agreste Maker é uma iniciativa que incentiva a aprendizagem
            prática, a criatividade e o desenvolvimento de soluções tecnológicas
            através da cultura maker.
          </p>

          <Link className="bq-botao bq-botao-principal" to="/sobre">
            Saiba mais
          </Link>
        </div>
      </section>
    </Layout>
  );
}

export default Home;

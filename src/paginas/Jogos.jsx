import { Link, useSearchParams } from "react-router-dom";
import Layout from "../componentes/Layout";
import CardJogo from "../componentes/CardJogo";
import BarraCategorias from "../componentes/BarraCategorias";

import { PROJETOS, acharCategoria } from "../dados/projetos";

function Jogos() {
  const [params] = useSearchParams();

  const slug = params.get("categoria");

  const categoria = slug ? acharCategoria(slug) : null;

  const lista = categoria
    ? PROJETOS.filter((projeto) => projeto.categorias.includes(categoria.slug))
    : PROJETOS;

  return (
    <Layout>
      <section className="bq-turma-abertura">
        <div className="bq-largura">
          <h1>{categoria ? categoria.nome : "Nossos projetos"}</h1>

          <p>
            {categoria
              ? categoria.descricao
              : "Conheça os projetos desenvolvidos pelo Agreste Maker e explore suas tecnologias."}
          </p>
        </div>
      </section>

      <BarraCategorias />

      <div className="bq-largura bq-turmas">
        {categoria && (
          <div className="bq-filtro">
            <p>{lista.length} projeto(s) encontrado(s).</p>

            <Link to="/projetos">Limpar filtro</Link>
          </div>
        )}

        <div className="bq-grade">
          {lista.map((projeto) => (
            <CardJogo key={projeto.slug} jogo={projeto} />
          ))}
        </div>

        {lista.length === 0 && (
          <p>Nenhum projeto disponível nesta categoria.</p>
        )}
      </div>
    </Layout>
  );
}

export default Jogos;

import { Link } from "react-router-dom";
import { CATEGORIAS, contarPorCategoria } from "../dados/projetos";

function BarraCategorias() {
  return (
    <section className="bq-largura am-categorias">
      <h2>Áreas de atuação</h2>

      <div className="am-categorias-grade">
        {CATEGORIAS.map((categoria) => (
          <Link
            key={categoria.slug}
            to={`/projetos?categoria=${categoria.slug}`}
            className="am-categoria"
            style={{
              backgroundColor: categoria.fundo,
              color: categoria.cor,
            }}
          >
            <h3>{categoria.nome}</h3>

            <p>{categoria.descricao}</p>

            <small>{contarPorCategoria(categoria.slug)} projeto(s)</small>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default BarraCategorias;

import { Link } from "react-router-dom";
import uneb from "../assets/uneb.webp";

import { CATEGORIAS, contarPorCategoria } from "../dados/projetos";

function Rodape() {
  const ano = new Date().getFullYear();

  return (
    <footer className="bq-rodape">
      <div className="bq-rodape-escuro">
        <div className="bq-largura bq-rodape-colunas">
          <div className="bq-rodape-marca">
            <h2>Agreste Maker</h2>

            <p>
              Educação, tecnologia e criatividade. Transformando conhecimento em
              soluções através da cultura maker.
            </p>
          </div>

          <nav className="bq-rodape-coluna">
            <h3>Navegação</h3>

            <Link to="/">Início</Link>

            <Link to="/projetos">Projetos</Link>

            <Link to="/sobre">Sobre nós</Link>
          </nav>

          <nav className="bq-rodape-coluna">
            <h3>Áreas de atuação</h3>

            {CATEGORIAS.map((categoria) => (
              <Link
                key={categoria.slug}
                to={`/projetos?categoria=${categoria.slug}`}
              >
                {categoria.nome}

                <small>{contarPorCategoria(categoria.slug)}</small>
              </Link>
            ))}
          </nav>

          <div className="bq-rodape-coluna">
            <h3>Realização</h3>

            <img
              src={uneb}
              alt="Universidade do Estado da Bahia"
              className="am-logo-uneb"
            />

            <p>UNEB — Campus II Alagoinhas, Bahia</p>
          </div>
        </div>

        <div className="bq-largura bq-rodape-base">
          <p>© {ano} Agreste Maker. Projeto acadêmico da UNEB.</p>
        </div>
      </div>
    </footer>
  );
}

export default Rodape;

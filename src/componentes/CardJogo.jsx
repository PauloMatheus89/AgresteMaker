import { Link } from "react-router-dom";
import { acharCategoria } from "../dados/projetos";

function CardJogo({ jogo }) {
  return (
    <Link to={`/projeto/${jogo.slug}`} className="bq-card">
      {jogo.capa ? (
        <img
          className="bq-card-capa"
          src={jogo.capa}
          alt={jogo.titulo}
          loading="lazy"
        />
      ) : (
        <div className="am-capa-placeholder">Agreste Maker</div>
      )}

      <div className="bq-card-corpo">
        <h3 className="bq-card-titulo">{jogo.titulo}</h3>

        <p className="bq-card-sinopse">{jogo.sinopse}</p>

        <div className="bq-card-rodape">
          {jogo.categorias.map((slug) => {
            const categoria = acharCategoria(slug);

            return (
              <span className="bq-selo" key={slug}>
                {categoria?.nome || slug}
              </span>
            );
          })}
        </div>
      </div>
    </Link>
  );
}

export default CardJogo;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import * as DadosInfo from "../dados/projetosInfo";

let DadosFallback = {};
try {
  DadosFallback = await import("../dados/projetos");
} catch {
  DadosFallback = {};
}

const acharCategoria =
  typeof DadosInfo.acharCategoria === "function"
    ? DadosInfo.acharCategoria
    : typeof DadosFallback.acharCategoria === "function"
      ? DadosFallback.acharCategoria
      : () => null;

const PUBLICOS_CURTO =
  DadosInfo.PUBLICOS_CURTO || DadosFallback.PUBLICOS_CURTO || {};

export function resolverCapaProjeto(capa) {
  if (!capa || capa === "null" || String(capa).trim() === "") {
    return null;
  }

  const valor = String(capa).trim();
  if (/^(https?:|data:|blob:)/i.test(valor)) {
    return valor;
  }

  const base = import.meta.env.BASE_URL || "/";
  const baseLimpa = base.endsWith("/") ? base : `${base}/`;
  const caminhoLimpo = valor.replace(/^\/+/, "");
  const baseSemBarraInicial = baseLimpa.replace(/^\/+/, "");

  if (
    baseSemBarraInicial &&
    caminhoLimpo.startsWith(baseSemBarraInicial)
  ) {
    return `/${caminhoLimpo}`;
  }

  return `${baseLimpa}${caminhoLimpo}`;
}

function CardJogo({ projeto, jogo }) {
  const item = projeto || jogo;
  const [erroImagem, setErroImagem] = useState(false);

  const srcCapa = item ? resolverCapaProjeto(item.capa) : null;

  useEffect(() => {
    setErroImagem(false);
  }, [srcCapa]);

  if (!item) return null;

  const rotuloTurma =
    typeof item.turma === "object" && item.turma !== null
      ? item.turma.semestre
      : item.turma;

  const rotuloPublico =
    PUBLICOS_CURTO[item.publicoAlvo] || item.publicoAlvo || "";

  const primeiraCategoriaSlug = Array.isArray(item.categorias)
    ? item.categorias[0]
    : null;
  const categoriaPrincipal = primeiraCategoriaSlug
    ? acharCategoria(primeiraCategoriaSlug)
    : null;

  return (
    <Link to={`/projeto/${item.slug}`} className="bq-card">
      <div className="bq-card-midia">
        {srcCapa && !erroImagem ? (
          <img
            src={srcCapa}
            alt={item.titulo}
            className="bq-card-capa"
            loading="lazy"
            onError={() => setErroImagem(true)}
          />
        ) : (
          <div className="am-capa-placeholder">Agreste Maker</div>
        )}
      </div>

      <div className="bq-card-corpo">
        <h3 className="bq-card-titulo">{item.titulo}</h3>

        {item.sinopse && (
          <p className="bq-card-sinopse">{item.sinopse}</p>
        )}

        <div className="bq-card-rodape">
          {rotuloTurma && (
            <span className="bq-selo bq-selo-turma">{rotuloTurma}</span>
          )}
          {rotuloPublico && (
            <span className="bq-selo">{rotuloPublico}</span>
          )}
          {!rotuloPublico && categoriaPrincipal?.nome && (
            <span className="bq-selo">{categoriaPrincipal.nome}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default CardJogo;
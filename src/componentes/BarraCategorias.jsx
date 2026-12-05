import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Icone from "./Icone";
import { CATEGORIAS, PROJETOS } from "../dados/projetos";

const ICONES_CATEGORIA = {
  robotica: "robotica.png",
  "impressao-3d": "3d-printer.png",
  "3d": "3d-printer.png",
  programacao: "programacao-da-web.png",
  eletronica: "eletronica.png",
  educacao: "educacao.png",
  iot: "internet-of-things.png",
  "internet-das-coisas": "internet-of-things.png",
};

function normalizarChave(valor = "") {
  return valor
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obterSrcIcone(categoria) {
  const chaveSlug = normalizarChave(categoria.slug || "");
  const chaveNome = normalizarChave(categoria.nome || "");
  const arquivo = ICONES_CATEGORIA[chaveSlug] || ICONES_CATEGORIA[chaveNome];

  if (!arquivo) return null;

  return `${import.meta.env.BASE_URL}icones/${arquivo}`;
}

function BarraCategorias() {
  const [searchParams] = useSearchParams();
  const categoriaAtiva = searchParams.get("categoria") || "";

  const listaRef = useRef(null);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(false);

  const atualizarSetas = () => {
    const el = listaRef.current;
    if (!el) return;

    setPodeVoltar(el.scrollLeft > 4);
    setPodeAvancar(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    atualizarSetas();
    window.addEventListener("resize", atualizarSetas);
    return () => window.removeEventListener("resize", atualizarSetas);
  }, []);

  const rolarLista = (direcao) => {
    const el = listaRef.current;
    if (!el) return;

    const passo = Math.max(260, Math.round(el.clientWidth * 0.7));
    el.scrollBy({
      left: direcao * passo,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="bq-categorias-faixa am-categorias"
      aria-label="Áreas de atuação"
    >
      <div className="bq-largura">
        <div className="bq-carrossel">
          <button
            type="button"
            className="bq-carrossel-seta anterior"
            hidden={!podeVoltar}
            onClick={() => rolarLista(-1)}
            aria-label="Áreas anteriores"
          >
            <Icone nome="seta" tamanho={18} />
          </button>

          <div
            ref={listaRef}
            className="bq-categorias"
            onScroll={atualizarSetas}
          >
            {CATEGORIAS.map((categoria) => {
              const total = PROJETOS.filter((p) =>
                p.categorias?.includes(categoria.slug)
              ).length;

              const srcIcone = obterSrcIcone(categoria);
              const estaAtiva = categoriaAtiva === categoria.slug;

              return (
                <Link
                  key={categoria.slug}
                  to={
                    estaAtiva
                      ? "/projetos"
                      : `/projetos?categoria=${encodeURIComponent(categoria.slug)}`
                  }
                  className={`bq-categoria${estaAtiva ? " ativa" : ""}`}
                  style={{
                    "--cat-fundo": categoria.fundo || "var(--bq-musgo-nevoa)",
                    "--cat-cor": categoria.cor || "var(--bq-musgo)",
                  }}
                >
                  <span className="bq-categoria-icone" aria-hidden="true">
                    {srcIcone && (
                      <img
                        src={srcIcone}
                        alt=""
                        className="bq-categoria-icone-img"
                        loading="lazy"
                      />
                    )}
                  </span>

                  <span className="bq-categoria-texto">
                    <strong>
                      <span>{categoria.nome}</span>
                      <span className="bq-categoria-conta">
                        {total}
                        <Icone nome="seta" tamanho={13} />
                      </span>
                    </strong>

                    {categoria.descricao && <small>{categoria.descricao}</small>}
                  </span>
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            className="bq-carrossel-seta proxima"
            hidden={!podeAvancar}
            onClick={() => rolarLista(1)}
            aria-label="Próximas áreas"
          >
            <Icone nome="seta" tamanho={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default BarraCategorias;
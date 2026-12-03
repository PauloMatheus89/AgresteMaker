import { useState } from "react";

function GaleriaProjeto({ projeto }) {
  const [indice, setIndice] = useState(0);

  const imagens = [
    ...new Set([projeto.capa, ...(projeto.imagens || [])].filter(Boolean)),
  ];

  if (imagens.length === 0) {
    return <div className="am-capa-placeholder">Agreste Maker</div>;
  }

  const imagemAtual = indice % imagens.length;

  function avancar() {
    setIndice((atual) => (atual + 1) % imagens.length);
  }

  function voltar() {
    setIndice((atual) => (atual - 1 + imagens.length) % imagens.length);
  }

  return (
    <div className="am-galeria">
      <div className="am-galeria-principal">
        <img
          src={imagens[imagemAtual]}
          alt={`${projeto.titulo} - Foto ${imagemAtual + 1}`}
          className="am-galeria-imagem"
        />

        {imagens.length > 1 && (
          <>
            <button
              type="button"
              className="am-galeria-seta am-galeria-anterior"
              onClick={voltar}
              aria-label="Imagem anterior"
            >
              ❮
            </button>

            <button
              type="button"
              className="am-galeria-seta am-galeria-proxima"
              onClick={avancar}
              aria-label="Próxima imagem"
            >
              ❯
            </button>

            <span className="am-galeria-contador">
              {imagemAtual + 1} / {imagens.length}
            </span>
          </>
        )}
      </div>

      {imagens.length > 1 && (
        <div className="am-galeria-miniaturas">
          {imagens.map((imagem, i) => (
            <button
              type="button"
              key={imagem}
              className={`am-galeria-miniatura ${
                imagemAtual === i ? "ativa" : ""
              }`}
              onClick={() => setIndice(i)}
              aria-label={`Visualizar imagem ${i + 1}`}
              aria-pressed={imagemAtual === i}
            >
              <img
                src={imagem}
                alt={`${projeto.titulo} - Miniatura ${i + 1}`}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default GaleriaProjeto;

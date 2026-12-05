import { useState } from "react";

function GaleriaProjeto({ projeto }) {
  const [indice, setIndice] = useState(0);

  const midias = [
    ...new Set(
      [projeto.capa, ...(projeto.imagens || []), ...(projeto.videos || [])]
        .filter(Boolean)
    ),
  ];

  if (midias.length === 0) {
    return <div className="am-capa-placeholder">Agreste Maker</div>;
  }

  const isVideo = (arquivo) =>
    /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(arquivo);

  const midiaAtual = indice % midias.length;
  const arquivoAtual = midias[midiaAtual];

  function avancar() {
    setIndice((atual) => (atual + 1) % midias.length);
  }

  function voltar() {
    setIndice((atual) => (atual - 1 + midias.length) % midias.length);
  }

  function renderizarMidia(arquivo, miniatura = false) {
    if (isVideo(arquivo)) {
      return (
        <video
          src={arquivo}
          className={miniatura ? "am-galeria-miniatura-video" : "am-galeria-imagem"}
          muted={miniatura}
          controls={!miniatura}
          playsInline
          preload="metadata"
        />
      );
    }

    return (
      <img
        src={arquivo}
        alt={`${projeto.titulo} - Foto`}
        className="am-galeria-imagem"
        loading={miniatura ? "lazy" : "eager"}
      />
    );
  }

  return (
    <div className="am-galeria">
      <div className="am-galeria-principal">
        {renderizarMidia(arquivoAtual)}

        {midias.length > 1 && (
          <>
            <button
              type="button"
              className="am-galeria-seta am-galeria-anterior"
              onClick={voltar}
              aria-label="Mídia anterior"
            >
              ❮
            </button>

            <button
              type="button"
              className="am-galeria-seta am-galeria-proxima"
              onClick={avancar}
              aria-label="Próxima mídia"
            >
              ❯
            </button>

            <span className="am-galeria-contador">
              {midiaAtual + 1} / {midias.length}
            </span>
          </>
        )}
      </div>

      {midias.length > 1 && (
        <div className="am-galeria-miniaturas">
          {midias.map((midia, i) => (
            <button
              type="button"
              key={midia}
              className={`am-galeria-miniatura ${
                midiaAtual === i ? "ativa" : ""
              }`}
              onClick={() => setIndice(i)}
              aria-label={`Visualizar ${isVideo(midia) ? "vídeo" : "imagem"} ${i + 1}`}
              aria-pressed={midiaAtual === i}
            >
              {isVideo(midia) ? (
                <div className="am-galeria-preview-video">
                  <video
                    src={midia}
                    muted
                    playsInline
                    preload="metadata"
                  />
                  <span>▶</span>
                </div>
              ) : (
                <img src={midia} alt={`Miniatura ${i + 1}`} loading="lazy" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default GaleriaProjeto;

import { Link } from "react-router-dom";
import Icone from "./Icone";

function Hero() {
  return (
    <section className="bq-hero">
      <div className="bq-hero-arte" aria-hidden="true" />

      <div className="bq-largura bq-hero-interno">
        <div className="bq-hero-texto">
          <h1>
            Transformando ideias em <em>realidade!</em>
          </h1>

          <p className="bq-hero-linha">
            Aprenda, crie e compartilhe conhecimento através da robótica, da
            impressão 3D, da programação e da cultura maker.
          </p>

          <div className="bq-hero-botoes">
            <Link className="bq-botao bq-botao-principal" to="/projetos">
              Explorar projetos
              <Icone nome="seta" tamanho={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
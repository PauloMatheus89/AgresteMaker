import { Link } from 'react-router-dom';
import Layout from '../componentes/Layout';
import { TURMAS } from '../dados/projetosInfo';

/**
 * Sobre o projeto e creditos.
 *
 * Os creditos sao gerados do catalogo, jogo a jogo. Antes eram uma lista fixa
 * neste arquivo, que precisava ser editada a mao a cada semestre e ja divergia
 * dos nomes registrados na documentacao.
 */
function Sobre() {
  return (
    <Layout>
      <div className="bq-largura bq-sobre">
        <h1>Sobre o projeto</h1>

        <section className="bq-bloco">
          <p className="bq-texto">
            O <strong>Agreste Maker</strong> é um projeto voltado à cultura maker, que busca desenvolver soluções tecnológicas por meio da aplicação de conhecimentos e
            recursos das áreas de robótica e impressão 3D. A iniciativa incentiva a criatividade, a experimentação e o desenvolvimento de projetos inovadores,
            transformando ideias em soluções práticas.
          </p>
          <p className="bq-texto">
            O projeto é desenvolvido pelo curso de Engenharia de Software da Universidade do Estado da Bahia (UNEB).
            A cada semestre, uma nova turma fica responsável por planejar, organizar e desenvolver um projeto,
            cujas temáticas são fundamentadas nos dois pilares do Agreste Maker: robótica e impressão 3D.

            Por meio dessa experiência, os estudantes têm a oportunidade de desenvolver conhecimentos e habilidades técnicas e interpessoais,
            despertar o interesse por novas tecnologias e vivenciar tendências tecnológicas atuais.
            Além disso, o projeto contribui para a formação acadêmica e profissional dos participantes,
            proporcionando experiências que podem ser relevantes para suas futuras carreiras e iniciativas.
          </p>
        </section>

        <section className="bq-bloco">
          <h2>Agradecimentos</h2>
          <p className="bq-texto">
            As equipes do Agreste Maker manifestam seu sincero agradecimento a
            todos que contribuíram para a realização e o sucesso dos projetos:
            ao docente Peterson Lobato, ao coordenador Ricardo Peres, ao diretor
            Isaac Douglas e aos discentes que participaram ativamente.
          </p>
          <p className="bq-texto">
            Por fim, o projeto agradece à Universidade do Estado da Bahia, por
            meio de seu compromisso com a educação pública, de qualidade e
            socialmente referenciada. O espaço da UNEB foi essencial para que o
            Agreste Maker se tornasse realidade, reafirmando o papel da
            universidade como ambiente de formação, inclusão e transformação
            social.
          </p>
        </section>

        <section className="bq-bloco">
          <h2>Créditos</h2>

          {TURMAS.map((turma) => (
            <div className="bq-turma-creditos" key={turma.semestre}>
              <h3>
                <Link to={`/turma/${turma.semestre}`}>Turma {turma.semestre}</Link>
              </h3>
              <p className="bq-equipe-origem">
                {turma.curso} · {turma.disciplina} · {turma.periodo}
              </p>

              {turma.projetos.map((projeto) => (
                <p className="bq-jogo-creditos" key={projeto.slug}>
                  <strong>
                    <Link to={`/jogo/${projeto.slug}`}>{projeto.titulo}</Link>
                  </strong>
                  <br />
                  <span>{projeto.autores.join(' · ')}</span>
                </p>
              ))}
            </div>
          ))}

          <aside className="bq-turma-creditos bq-idealizador" aria-labelledby="idealizador-titulo">
            <h3 id="idealizador-titulo">Idealizado por</h3>
            <ul>
              <li>Prof. Peterson Lobato</li>
              <li>
                <a href="mailto:peterson.lobato@hotmail.com">
                  peterson.lobato@hotmail.com
                </a>
              </li>
            </ul>
          </aside>
        </section>
      </div>
    </Layout>
  );
}

export default Sobre;

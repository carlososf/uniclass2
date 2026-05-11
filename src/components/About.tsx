import aboutImg from '/images/about.jpg';

export default function About() {
  return (
    <section className="section about" id="sobre">
      <div className="container">
        <div className="about-grid">
          <div className="about-image fade-in">
            <img src={aboutImg} alt="Fabricação de esquadrias Uniclass" />
            <div className="about-image-badge">
              <span className="number">10+</span>
              <span className="text">Anos de<br />Experiência</span>
            </div>
          </div>

          <div className="about-text fade-in delay-2">
            <span className="label">Sobre a Uniclass</span>
            <div className="divider" />
            <h2>
              Especialistas em esquadrias de alumínio para projetos exigentes.
            </h2>
            <p>
              A Uniclass Esquadrias de Alumínio nasceu da convicção de que
              cada abertura é uma oportunidade de transformar um espaço. Com
              sede em Cotia – SP, atuamos em toda a região metropolitana de
              São Paulo atendendo arquitetos, engenheiros, construtoras e
              clientes finais que não abrem mão da qualidade.
            </p>
            <p>
              Trabalhamos com sistemas de alumínio de alta performance,
              garantindo vedação rigorosa, isolamento termoacústico eficiente
              e acabamento impecável. Cada projeto é executado sob medida,
              respeitando a linguagem arquitetônica e os prazos acordados.
            </p>
            <p>
              Nossa abordagem é consultiva: acompanhamos o cliente desde a
              análise do projeto até a instalação final, com controle de
              qualidade em todas as etapas da fabricação.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">800+</div>
                <div className="stat-label">Projetos Entregues</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Sob Medida</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">SP</div>
                <div className="stat-label">Região Metropolitana</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

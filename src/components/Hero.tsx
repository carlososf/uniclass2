export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-bg">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="hero-video"
          poster="/images/hero.jpg"
        >
          <source src="/uniclassesquadrias.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-overlay" />

      <div className="container">
        <div className="hero-content fade-in">
          <span className="label">Alumínio de Alto Padrão</span>
          <h1>
            A moldura que<br />
            o seu projeto <em>merece.</em>
          </h1>
          <p className="hero-sub">
            Grandes vãos envidraçados, perfis de linhas limpas e conforto
            termoacústico superior — fabricação e instalação sob medida, do
            projeto à entrega.
          </p>
          <div className="hero-actions">
            <a
              href="#contato"
              className="btn btn-primary"
            >
              <i className="fa-regular fa-file-lines" />
              Quero um orçamento
            </a>
            <a
              href="https://wa.me/5511934745038?text=Olá,%20gostaria%20de%20um%20orçamento%20de%20esquadrias%20minimalistas."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-white"
            >
              <i className="fa-brands fa-whatsapp" />
              Fale pelo WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Rolar</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}

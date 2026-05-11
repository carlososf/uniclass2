export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          {/* Brand */}
          <div className="footer-brand">
            <div className="logo">
              <img src="/logo.png" alt="Uniclass Esquadrias" className="logo-img-footer" />
            </div>
            <p className="footer-tagline">
              Especialistas em esquadrias de alumínio de alto padrão para
              projetos residenciais e corporativos na região de Cotia e Grande
              São Paulo.
            </p>
            <div className="footer-socials">
              <a
                href="https://wa.me/5511934745038"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp" />
              </a>
              <a
                href="#"
                className="social-link"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram" />
              </a>
              <a
                href="#"
                className="social-link"
                aria-label="Facebook"
              >
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a
                href="#"
                className="social-link"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin-in" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>Navegação</h4>
            <ul className="footer-links">
              <li><a href="#inicio">Início</a></li>
              <li><a href="#sobre">Sobre a Uniclass</a></li>
              <li><a href="#solucoes">Soluções</a></li>
              <li><a href="#portfolio">Portfólio</a></li>
              <li><a href="#diferenciais">Diferenciais</a></li>
              <li><a href="#depoimentos">Depoimentos</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contato</h4>
            <div className="footer-contact-line">
              <i className="fa-solid fa-location-dot" />
              <span>R. Norberto, 139 – Vila Jovina, Cotia – SP, 06705-170</span>
            </div>
            <div className="footer-contact-line">
              <i className="fa-solid fa-phone" />
              <span>
                <a href="tel:+5511934745038">(11) 93474-5038</a>
              </span>
            </div>
            <div className="footer-contact-line">
              <i className="fa-regular fa-clock" />
              <span>Seg–Sex: 8h às 17h | Sáb: 8h às 12h</span>
            </div>
            <div className="footer-contact-line">
              <i className="fa-solid fa-map-location-dot" />
              <span>Cotia · Granja Viana · Região Metropolitana SP</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copy">
              © {year} Uniclass Esquadrias de Alumínio. Todos os direitos reservados.
            </p>
            <p className="footer-studio">
              DESENVOLVIDO POR <strong>UEBI STUDIO</strong>
            </p>
          </div>
          <div className="footer-legal">
            <a href="#">Política de Privacidade</a>
            <a href="#">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

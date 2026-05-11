import proj1 from '/images/proj1.jpg';
import proj2 from '/images/proj2.jpg';
import proj3 from '/images/proj3.jpg';
import proj4 from '/images/proj4.jpg';
import proj5 from '/images/proj5.jpg';
import proj6 from '/images/proj6.jpg';

const projects = [
  {
    img: proj1,
    tag: 'Residencial',
    title: 'Residencial – Granja Viana',
    desc: 'Portas de correr slim + guarda-corpo vidro',
    delay: 'delay-1',
  },
  {
    img: proj2,
    tag: 'Cobertura',
    title: 'Cobertura – São Paulo',
    desc: 'Guarda-corpo estrutural em alumínio e vidro',
    delay: 'delay-2',
  },
  {
    img: proj3,
    tag: 'Comercial',
    title: 'Fachada Comercial – Cotia',
    desc: 'Fachada envidraçada com caixilhos fixos',
    delay: 'delay-3',
  },
  {
    img: proj4,
    tag: 'Varanda',
    title: 'Fechamento de Varanda – Alphaville',
    desc: 'Sistema retrátil de envidraçamento de varanda',
    delay: 'delay-4',
  },
  {
    img: proj5,
    tag: 'Residencial',
    title: 'Residencial – Cotia',
    desc: 'Janelas slim de correr em todo o perímetro',
    delay: 'delay-5',
  },
  {
    img: proj6,
    tag: 'Alto Padrão',
    title: 'Casa de Campo – Interior de SP',
    desc: 'Sistema bifold de alumínio + integração total',
    delay: 'delay-6',
  },
];

export default function Portfolio() {
  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <div className="section-header fade-in">
          <span className="label">Nosso Trabalho</span>
          <div className="divider" />
          <h2>Portfólio de Projetos</h2>
          <p>
            Projetos realizados em Cotia, Granja Viana, Alphaville e região
            metropolitana de São Paulo.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((p) => (
            <div key={p.title} className={`portfolio-item fade-in ${p.delay}`}>
              <img src={p.img} alt={p.title} loading="lazy" />
              <span className="portfolio-item-label">{p.tag}</span>
              <div className="portfolio-overlay">
                <h4>{p.title}</h4>
                <span>{p.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    text: 'A Uniclass entregou exatamente o que eu precisava para o projeto do meu cliente: esquadrias limpas, perfis finísssimos e uma instalação impecável. O prazo foi cumprido à risca, sem imprevistos.',
    name: 'Arq. Fernanda Lopes',
    location: 'Granja Viana – SP',
    delay: 'delay-1',
  },
  {
    text: 'Contratei para o fechamento da varanda e para as janelas de toda a casa. A qualidade do alumínio, o acabamento e o suporte pós-instalação foram muito acima do esperado. Recomendo sem hesitar.',
    name: 'Ricardo Mendes',
    location: 'Cotia – SP',
    delay: 'delay-2',
  },
  {
    text: 'Nossa obra corporativa exigia fachada envidraçada com padrão internacional. A equipe da Uniclass se envolveu desde a fase de projeto, respeitou cada detalhe técnico e entregou com excelência.',
    name: 'Eng. Marcos Vieira',
    location: 'São Paulo – SP',
    delay: 'delay-3',
  },
];

export default function Testimonials() {
  return (
    <section className="section testimonials" id="depoimentos">
      <div className="container">
        <div className="section-header centered fade-in">
          <span className="label">O Que Dizem</span>
          <div className="divider" />
          <h2>Depoimentos de Clientes</h2>
          <p>
            A satisfação de quem confiou em nosso trabalho é o melhor
            atestado da nossa qualidade.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.name} className={`testimonial-card fade-in ${t.delay}`}>
              <span className="testimonial-quote">"</span>
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fa-solid fa-star" />
                ))}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <span className="testimonial-name">{t.name}</span>
                <span className="testimonial-location">{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const solutions = [
  {
    icon: 'fa-solid fa-minimize',
    title: 'Esquadrias Minimalistas',
    text: 'Perfis de alumínio com espessura reduzida e linhas limpas, criando máxima abertura de vidro com mínima interferência visual.',
    delay: 'delay-1',
  },
  {
    icon: 'fa-solid fa-arrows-left-right',
    title: 'Portas e Janelas de Correr',
    text: 'Sistemas deslizantes de alto desempenho com trilhos embutidos, vedação precisa e movimento suave. Ideal para grandes vãos.',
    delay: 'delay-2',
  },
  {
    icon: 'fa-solid fa-building',
    title: 'Fachadas e Grandes Vãos',
    text: 'Envidraçamentos de alta performance para fachadas comerciais e residenciais, com controle solar e isolamento termoacústico.',
    delay: 'delay-3',
  },
  {
    icon: 'fa-solid fa-shield',
    title: 'Guarda-corpos em Alumínio',
    text: 'Guarda-corpos estruturais com perfis em alumínio e vidro temperado, elegantes, seguros e compatíveis com NBR 7199.',
    delay: 'delay-4',
  },
  {
    icon: 'fa-solid fa-house',
    title: 'Fechamento de Varandas',
    text: 'Soluções de envidraçamento de varandas com sistemas retráteis ou fixos, ampliando o conforto sem comprometer a estética.',
    delay: 'delay-5',
  },
  {
    icon: 'fa-solid fa-drafting-compass',
    title: 'Projetos Especiais',
    text: 'Desenvolvemos soluções customizadas para projetos arquitetônicos singulares: pergolados, coberturas, biombos e mais.',
    delay: 'delay-6',
  },
];

export default function Solutions() {
  return (
    <section className="section solutions" id="solucoes">
      <div className="container">
        <div className="section-header fade-in">
          <span className="label">O Que Fazemos</span>
          <div className="divider" />
          <h2>Nossas Soluções</h2>
          <p>
            Fabricação e instalação de esquadrias de alumínio para todos os
            ambientes — com foco em performance, estética e durabilidade.
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map((s) => (
            <div key={s.title} className={`solution-card fade-in ${s.delay}`}>
              <div className="solution-icon">
                <i className={s.icon} />
              </div>
              <div className="solution-line" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

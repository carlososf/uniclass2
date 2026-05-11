const diffs = [
  {
    number: '01',
    title: 'Perfis Minimalistas',
    text: 'Trabalhamos com sistemas de alumínio de perfil ultra slim, garantindo a máxima entrada de luz natural e o mínimo de interferência visual no projeto.',
  },
  {
    number: '02',
    title: 'Alto Desempenho Termoacústico',
    text: 'Nossas esquadrias utilizam materiais de vedação de alta tecnologia que asseguram conforto térmico e isolamento acústico eficiente para o ambiente interno.',
  },
  {
    number: '03',
    title: 'Execução Precisa',
    text: 'Da fabricação à instalação, cada etapa é realizada com rigor técnico e controle de qualidade. Tolerâncias mínimas e acabamentos que falam por si.',
  },
  {
    number: '04',
    title: 'Atendimento Consultivo',
    text: 'Trabalhamos lado a lado com arquitetos, engenheiros e clientes para entender cada projeto e propor a solução ideal, com transparência e agilidade.',
  },
  {
    number: '05',
    title: 'Projetos Sob Medida',
    text: 'Cada esquadria é fabricada exclusivamente para o seu projeto. Atendemos desde janelas residenciais simples até fachadas corporativas de grande porte.',
  },
  {
    number: '06',
    title: 'Pontualidade e Pós-Obra',
    text: 'Comprometemo-nos com prazos e permanecemos presentes após a entrega, com suporte técnico e atendimento pós-instalação diferenciado.',
  },
];

export default function Differentials() {
  return (
    <section className="section differentials" id="diferenciais">
      <div className="container">
        <div className="section-header centered fade-in">
          <span className="label">Por Que a Uniclass</span>
          <div className="divider" />
          <h2>Nossos Diferenciais</h2>
          <p>
            Qualidade, precisão e compromisso com o resultado final — em
            cada detalhe do seu projeto.
          </p>
        </div>

        <div className="diff-grid">
          {diffs.map((d) => (
            <div key={d.number} className={`diff-card fade-in`}>
              <div className="diff-number">{d.number}</div>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

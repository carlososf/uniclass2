import { useState, FormEvent } from 'react';

interface FormData {
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  tipo: string;
  mensagem: string;
}

interface FormErrors {
  nome?: string;
  email?: string;
  telefone?: string;
  cidade?: string;
  tipo?: string;
  mensagem?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    nome: '',
    email: '',
    telefone: '',
    cidade: '',
    tipo: '',
    mensagem: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.nome.trim()) errs.nome = 'Nome é obrigatório';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'E-mail válido é obrigatório';
    if (!form.telefone.trim()) errs.telefone = 'Telefone é obrigatório';
    if (!form.cidade.trim()) errs.cidade = 'Cidade é obrigatória';
    if (!form.tipo) errs.tipo = 'Selecione o tipo de projeto';
    if (!form.mensagem.trim()) errs.mensagem = 'Mensagem é obrigatória';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSuccess(true);
    setForm({ nome: '', email: '', telefone: '', cidade: '', tipo: '', mensagem: '' });
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section className="section contact" id="contato">
      <div className="container">
        <div className="contact-grid">
          {/* Form */}
          <div className="contact-form-wrapper fade-in">
            <span className="label">Solicite seu Orçamento</span>
            <div className="divider" />
            <h2>Vamos conversar sobre seu projeto.</h2>
            <p>
              Envie-nos as informações do seu projeto — planta, medidas ou
              apenas uma ideia — e retornaremos com uma proposta personalizada
              em até 24 horas.
            </p>

            <form className="form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="nome">Nome *</label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    placeholder="Seu nome completo"
                    value={form.nome}
                    onChange={handleChange}
                    className={errors.nome ? 'error' : ''}
                  />
                  {errors.nome && (
                    <span className="error-msg show">{errors.nome}</span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="email">E-mail *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && (
                    <span className="error-msg show">{errors.email}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="telefone">Telefone / WhatsApp *</label>
                  <input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={form.telefone}
                    onChange={handleChange}
                    className={errors.telefone ? 'error' : ''}
                  />
                  {errors.telefone && (
                    <span className="error-msg show">{errors.telefone}</span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="cidade">Cidade *</label>
                  <input
                    id="cidade"
                    name="cidade"
                    type="text"
                    placeholder="Sua cidade"
                    value={form.cidade}
                    onChange={handleChange}
                    className={errors.cidade ? 'error' : ''}
                  />
                  {errors.cidade && (
                    <span className="error-msg show">{errors.cidade}</span>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="tipo">Tipo de Projeto *</label>
                <select
                  id="tipo"
                  name="tipo"
                  value={form.tipo}
                  onChange={handleChange}
                  className={errors.tipo ? 'error' : ''}
                >
                  <option value="">Selecione...</option>
                  <option value="residencial">Residencial</option>
                  <option value="comercial">Comercial / Corporativo</option>
                  <option value="condominio">Condomínio / Construtora</option>
                  <option value="varanda">Fechamento de Varanda</option>
                  <option value="fachada">Fachada Envidraçada</option>
                  <option value="guardacorpo">Guarda-Corpo</option>
                  <option value="outro">Outro</option>
                </select>
                {errors.tipo && (
                  <span className="error-msg show">{errors.tipo}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="mensagem">Mensagem *</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  placeholder="Descreva seu projeto, dimensões ou dúvidas. Quanto mais detalhe, melhor."
                  value={form.mensagem}
                  onChange={handleChange}
                  className={errors.mensagem ? 'error' : ''}
                />
                {errors.mensagem && (
                  <span className="error-msg show">{errors.mensagem}</span>
                )}
              </div>

              <div className="form-submit">
                <button type="submit" className="btn btn-primary">
                  <i className="fa-regular fa-paper-plane" />
                  Enviar mensagem
                </button>
              </div>

              {success && (
                <div className="form-success show">
                  <i className="fa-solid fa-circle-check" />
                  <p>
                    Mensagem enviada com sucesso! Entraremos em contato em
                    breve.
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Info */}
          <div className="contact-info fade-in delay-3">
            <h3>Informações de Contato</h3>

            <div className="info-item">
              <div className="info-icon">
                <i className="fa-solid fa-location-dot" />
              </div>
              <div className="info-content">
                <div className="info-label">Endereço</div>
                <div className="info-value">
                  R. Norberto, 139 – Vila Jovina<br />
                  Cotia – SP, 06705-170
                </div>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <i className="fa-solid fa-phone" />
              </div>
              <div className="info-content">
                <div className="info-label">Telefone / WhatsApp</div>
                <div className="info-value">
                  <a href="tel:+5511934745038">(11) 93474-5038</a>
                </div>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <i className="fa-regular fa-clock" />
              </div>
              <div className="info-content">
                <div className="info-label">Horário de Atendimento</div>
                <div className="info-value">
                  Segunda a Sexta, 8h às 17h<br />
                  Sábado, 8h às 12h
                </div>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <i className="fa-solid fa-map" />
              </div>
              <div className="info-content">
                <div className="info-label">Área de Atuação</div>
                <div className="info-value">
                  Cotia, Granja Viana, Alphaville<br />
                  e Região Metropolitana de SP
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/5511934745038?text=Olá,%20gostaria%20de%20um%20orçamento%20de%20esquadrias%20minimalistas."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <i className="fa-brands fa-whatsapp" />
              Iniciar conversa no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

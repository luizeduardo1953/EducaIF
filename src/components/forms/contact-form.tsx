"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
export function ContactForm() {
  const [success, setSuccess] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess(true);
    e.currentTarget.reset();
  }
  return (
    <form className="form-stack contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          Seu nome
          <input
            name="name"
            placeholder="Nome completo"
            autoComplete="name"
            required
            minLength={3}
            maxLength={120}
          />
        </label>
        <label>
          Seu e-mail
          <input
            name="email"
            type="email"
            placeholder="seuemail@exemplo.com"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
      </div>
      <label>
        Assunto
        <select name="subject" required defaultValue="">
          <option value="" disabled>
            Como podemos ajudar?
          </option>
          <option>Dúvidas sobre os cursos</option>
          <option>Cadastro e acesso</option>
          <option>Quero ser instrutor</option>
          <option>Sugestões e outros assuntos</option>
        </select>
      </label>
      <label>
        Mensagem
        <textarea
          name="message"
          placeholder="Conte um pouco mais para a gente..."
          required
          minLength={10}
          maxLength={3000}
          rows={5}
        />
      </label>
      {success && (
        <p className="form-success" role="status">
          <CheckCircle2 size={20} />
          Tudo certo! O envio foi simulado para demonstração.
        </p>
      )}
      <div className="contact-submit">
        <small>
          Formulário demonstrativo. Não armazena mensagens nem envia e-mails.
        </small>
        <button className="button">Enviar mensagem</button>
      </div>
    </form>
  );
}

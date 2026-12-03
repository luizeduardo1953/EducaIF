import { BookOpen, Users, Heart, Globe, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
export const metadata = { title: "Sobre e contato" };
export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container about-intro">
          <div>
            <span className="eyebrow">MUITO MAIS QUE UMA PLATAFORMA</span>
            <h1>
              Conhecimento que conecta.
              <br />
              <span>Educação que transforma.</span>
            </h1>
            <p>
              Acreditamos que aprender é o primeiro passo para construir um
              futuro com mais possibilidades.
            </p>
          </div>
          <div className="about-art" aria-hidden="true">
            <div className="about-circle" />
            <BookOpen size={100} />
            <span className="about-spark">✦</span>
            <span className="about-heart">
              <Heart size={27} />
            </span>
          </div>
        </div>
      </section>
      <section className="container section about-mission">
        <div>
          <span className="eyebrow">NOSSA ESSÊNCIA</span>
          <h2>Aprender abre caminhos.</h2>
        </div>
        <div>
          <p>
            O EducaIF nasceu como um projeto acadêmico com um propósito simples:
            aproximar pessoas e conhecimento. Um espaço para descobrir
            habilidades, compartilhar experiências e aprender de verdade.
          </p>
          <p>
            Reunimos cursos gratuitos em diferentes áreas, com conteúdo
            organizado e uma experiência acessível. Aqui, cada pessoa aprende no
            seu tempo, de onde estiver.
          </p>
        </div>
      </section>
      <section className="container">
        <div className="stats-grid">
          <div>
            <BookOpen />
            <strong>3</strong>
            <span>Cursos gratuitos</span>
          </div>
          <div>
            <Users />
            <strong>3</strong>
            <span>Áreas de conhecimento</span>
          </div>
          <div>
            <Globe />
            <strong>100%</strong>
            <span>On-line e no seu ritmo</span>
          </div>
        </div>
      </section>
      <section id="contato" className="container section contact-layout">
        <div>
          <span className="eyebrow">VAMOS CONVERSAR</span>
          <h2>
            Como podemos
            <br />
            ajudar você?
          </h2>
          <p>
            Tem alguma dúvida, uma ideia ou quer fazer parte do projeto? Deixe
            sua mensagem.
          </p>
          <div className="contact-note">
            <MessageCircle size={26} />
            <div>
              <strong>Uma boa conversa é um começo.</strong>
              <p>Escolha o assunto e conte com detalhes o que você precisa.</p>
            </div>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}

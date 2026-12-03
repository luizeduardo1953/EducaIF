import Link from "next/link";
import {
  BookOpen,
  GraduationCap,
  MonitorPlay,
  Sparkles,
  CheckCircle2,
  Users,
  Clock3,
} from "lucide-react";
import { courses } from "@/data/courses";
import { CourseCard } from "@/components/courses/course-card";
export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div>
            <span className="eyebrow">
              <span className="little-line" /> CONHECIMENTO QUE TRANSFORMA
            </span>
            <h1>
              Seu futuro começa
              <br />
              com uma nova
              <br />
              <span>descoberta.</span>
            </h1>
            <p>
              Aprenda, conecte-se e vá além. Cursos gratuitos para transformar
              sua curiosidade em novas oportunidades.
            </p>
            <div className="hero-actions">
              <Link href="/cursos" className="button">
                Explorar cursos
              </Link>
              <Link href="/sobre" className="button button-outline">
                Conheça o EducaIF
              </Link>
            </div>
            <div className="hero-caption">
              <span className="avatar-stack">
                <b>A</b>
                <b>M</b>
                <b>C</b>
              </span>
              <span>
                <strong>O conhecimento é para todos.</strong>
                <small>Comece hoje. No seu tempo, do seu jeito.</small>
              </span>
            </div>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="hero-circle" />
            <div className="learning-window">
              <div className="learning-top">
                <i />
                <i />
                <i />
                <span>seu próximo capítulo</span>
              </div>
              <div className="learning-screen">
                <GraduationCap size={100} />
                <span>Aprender muda tudo.</span>
                <small>Uma ideia. Infinitas possibilidades.</small>
              </div>
              <div className="learning-progress">
                <BookOpen size={23} />
                <div>
                  <b>Um passo de cada vez</b>
                  <span>
                    <i />
                  </span>
                </div>
                <CheckCircle2 size={21} />
              </div>
            </div>
            <div className="floating-note note-top">
              <Sparkles size={25} />
              <span>
                Novas habilidades.
                <br />
                <b>Novas possibilidades.</b>
              </span>
            </div>
            <div className="floating-note note-bottom">
              <span className="floating-icon">
                <MonitorPlay size={24} />
              </span>
              <span>
                <b>100% on-line</b>
                <br />
                100% no seu ritmo
              </span>
            </div>
            <span className="hero-star">✦</span>
          </div>
        </div>
      </section>
      <section className="benefits">
        <div className="container benefits-grid">
          <div>
            <BookOpen />
            <span>
              <strong>Conteúdo que faz sentido</strong>
              <small>Aprenda para colocar em prática</small>
            </span>
          </div>
          <div>
            <Clock3 />
            <span>
              <strong>Seu tempo, seu ritmo</strong>
              <small>Acesse quando e onde quiser</small>
            </span>
          </div>
          <div>
            <Users />
            <span>
              <strong>Aprendemos juntos</strong>
              <small>Uma comunidade que compartilha</small>
            </span>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">APRENDA ALGO NOVO</div>
            <h2>Seu próximo passo está aqui.</h2>
            <p>Explore nossos cursos e descubra o que você pode criar.</p>
          </div>
          <Link href="/cursos" className="button button-outline">
            Ver todos os cursos
          </Link>
        </div>
        <div className="home-course-grid">
          {courses.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      </section>
      <section className="container">
        <div className="teach-banner">
          <div className="teach-icon">
            <GraduationCap size={54} />
          </div>
          <div>
            <div className="eyebrow">COMPARTILHE O QUE VOCÊ SABE</div>
            <h2>Seu conhecimento pode inspirar.</h2>
            <p>Faça parte do EducaIF e ajude outras pessoas a ir além.</p>
          </div>
          <Link className="button" href="/cadastro/instrutor">
            Quero ser instrutor
          </Link>
        </div>
      </section>
    </>
  );
}

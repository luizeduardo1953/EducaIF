import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Check,
  Clock3,
  BarChart3,
  MonitorPlay,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import { courses } from "@/data/courses";
import { CourseArt } from "@/components/courses/course-art";
import { CourseCard } from "@/components/courses/course-card";
import { EnrollButton } from "@/components/courses/enroll-button";
export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title:
      courses.find((c) => c.slug === slug)?.title || "Curso não encontrado",
  };
}
export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = courses.find((c) => c.slug === slug);
  if (!c) notFound();
  return (
    <>
      <section className="course-detail-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Navegação estrutural">
            <Link href="/">Início</Link>
            <span>/</span>
            <Link href="/cursos">Cursos</Link>
            <span>/</span>
            <span>{c.category}</span>
          </nav>
          <div className="detail-title">
            <span className="category-label">{c.category}</span>
            <h1>{c.title}</h1>
            <p>{c.description}</p>
            <div className="course-meta">
              <span>
                <Clock3 size={17} />
                {c.hours} horas
              </span>
              <span>
                <BarChart3 size={17} />
                {c.level}
              </span>
              <span>
                <MonitorPlay size={17} />
                100% on-line
              </span>
            </div>
          </div>
        </div>
      </section>
      <div className="container detail-layout section">
        <div className="detail-content">
          <section>
            <h2>Sobre o curso</h2>
            <p>{c.description}</p>
            <p>
              Com conteúdo dividido em módulos, você avança passo a passo e
              aplica o que aprende em atividades práticas. Não é necessário ter
              experiência prévia{" "}
              {c.level === "Iniciante" ? "na área" : "em gestão profissional"}.
            </p>
            <h3>O que você vai aprender</h3>
            <ul className="skill-list">
              {c.skills.map((s) => (
                <li key={s}>
                  <CheckCircle2 size={19} />
                  {s}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <div className="module-heading">
              <h2>Conteúdo do curso</h2>
              <p>
                {c.modules.length} módulos ·{" "}
                {c.modules.reduce((n, m) => n + m.lessons.length, 0)} tópicos ·{" "}
                {c.hours} horas
              </p>
            </div>
            <div className="modules">
              {c.modules.map((m, i) => (
                <details key={m.title} open={i === 0}>
                  <summary>
                    <span>
                      <b>{String(i + 1).padStart(2, "0")}</b>
                      {m.title}
                    </span>
                    <span className="module-plus">+</span>
                  </summary>
                  <ul>
                    {m.lessons.map((l) => (
                      <li key={l}>
                        <BookOpen size={16} />
                        {l}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>
          <section className="instructor-section">
            <span className="eyebrow">QUEM VAI APRENDER COM VOCÊ</span>
            <h2>Conheça seu instrutor</h2>
            <div className="instructor-profile">
              <div className="instructor-avatar">{c.initials}</div>
              <div>
                <h3>{c.instructor}</h3>
                <p>{c.bio}</p>
                <small>Perfil demonstrativo do projeto acadêmico.</small>
              </div>
            </div>
          </section>
        </div>
        <aside className="enroll-card">
          <CourseArt kind={c.art} large />
          <div className="enroll-body">
            <span className="eyebrow">INVISTA NO SEU CONHECIMENTO</span>
            <h2>
              Gratuito<span>Para você começar agora</span>
            </h2>
            <EnrollButton slug={c.slug} />
            <ul>
              <li>
                <Check size={17} />
                Conteúdo organizado em módulos
              </li>
              <li>
                <Check size={17} />
                Acesso no computador e celular
              </li>
              <li>
                <Check size={17} />
                Aprenda no seu ritmo
              </li>
            </ul>
            <p className="enroll-note">
              Projeto acadêmico: matrícula gratuita, sem cobrança.
            </p>
          </div>
        </aside>
      </div>
      <section className="container section related-courses">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CONTINUE DESCOBRINDO</span>
            <h2>Mais caminhos para você.</h2>
          </div>
          <Link href="/cursos" className="button button-outline">
            Explorar cursos
          </Link>
        </div>
        <div className="home-course-grid">
          {courses
            .filter((x) => x.slug !== slug)
            .map((x) => (
              <CourseCard course={x} key={x.slug} />
            ))}
        </div>
      </section>
    </>
  );
}

import { BookOpen, CheckCircle2, GraduationCap } from "lucide-react";
export function AuthShell({
  children,
  instructor = false,
}: {
  children: React.ReactNode;
  instructor?: boolean;
}) {
  return (
    <section className="auth-section">
      <div className="container auth-layout">
        <aside className="auth-story">
          <span className="eyebrow">
            {instructor
              ? "ENSINAR TAMBÉM É TRANSFORMAR"
              : "SEU PRÓXIMO CAPÍTULO COMEÇA AQUI"}
          </span>
          <h1>
            {instructor ? (
              <>
                Compartilhe saberes.
                <br />
                <span>Inspire futuros.</span>
              </>
            ) : (
              <>
                Aprenda hoje.
                <br />
                <span>Transforme o amanhã.</span>
              </>
            )}
          </h1>
          <p>
            {instructor
              ? "Conecte seu conhecimento a quem quer aprender. Faça parte de uma comunidade que cresce junto."
              : "Novos conhecimentos abrem novas portas. Dê o primeiro passo com o EducaIF."}
          </p>
          <ul className="auth-benefits">
            <li>
              <CheckCircle2 />
              Cursos gratuitos e acessíveis
            </li>
            <li>
              <CheckCircle2 />
              Aprendizado no seu ritmo
            </li>
            <li>
              <CheckCircle2 />
              Conhecimento para a vida
            </li>
          </ul>
          <div className="auth-graphic" aria-hidden="true">
            <span />
            <GraduationCap size={100} />
            <BookOpen size={43} />
            <i>✦</i>
          </div>
        </aside>
        <div className="auth-card">{children}</div>
      </div>
    </section>
  );
}

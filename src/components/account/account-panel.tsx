"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  currentUser,
  logout,
  myEnrollments,
  type User,
} from "@/lib/demo-session";
import { courses } from "@/data/courses";
import { CourseCard } from "@/components/courses/course-card";

export function AccountPanel() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [enrollments, setEnrollments] = useState<string[]>([]);
  useEffect(() => {
    const profile = currentUser();
    if (!profile) {
      router.replace("/login");
      return;
    }
    setUser(profile);
    setEnrollments(myEnrollments());
  }, [router]);
  if (!user)
    return (
      <section className="container section">
        <p>Carregando sua conta...</p>
      </section>
    );
  const enrolled = courses.filter((c) => enrollments.includes(c.slug));
  return (
    <>
      <section className="page-hero">
        <div className="container account-heading">
          <div>
            <span className="eyebrow">SEU ESPAÇO NO EDUCAIF</span>
            <h1>
              Olá, <span>{user.name.split(" ")[0]}.</span>
            </h1>
            <p>
              {user.role === "instrutor"
                ? "Obrigado por querer compartilhar conhecimento."
                : "Que bom ter você aqui. Vamos continuar aprendendo?"}
            </p>
          </div>
          <button
            className="button button-outline"
            onClick={() => {
              logout();
              router.push("/login");
            }}
          >
            Sair da conta
          </button>
        </div>
      </section>
      <section className="container section">
        <div className="account-info">
          <span className="instructor-avatar">{user.name.slice(0, 1)}</span>
          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className="category-label">Conta de {user.role}</span>
            {user.expertise && <p>Área de atuação: {user.expertise}</p>}
          </div>
        </div>
        {user.role === "aluno" ? (
          <>
            <div className="section-heading">
              <div>
                <span className="eyebrow">UM PASSO DE CADA VEZ</span>
                <h2>Meus cursos</h2>
              </div>
              <Link href="/cursos" className="button button-outline">
                Explorar cursos
              </Link>
            </div>
            {enrolled.length ? (
              <div className="home-course-grid">
                {enrolled.map((c) => (
                  <CourseCard key={c.slug} course={c} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3>Seu próximo aprendizado está esperando.</h3>
                <p>
                  Você ainda não se matriculou em um curso. Encontre o seu
                  primeiro!
                </p>
                <Link href="/cursos" className="button">
                  Escolher meu primeiro curso
                </Link>
              </div>
            )}
          </>
        ) : (
          <div className="instructor-welcome">
            <h2>Bem-vindo à comunidade de instrutores!</h2>
            <p>
              Seu perfil de instrutor está ativo nesta demonstração. A
              publicação e a gestão de cursos não fazem parte desta versão.
            </p>
            <Link href="/sobre#contato" className="button">
              Conversar com a equipe
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

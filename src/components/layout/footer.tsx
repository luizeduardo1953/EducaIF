"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Mail, MapPin, GraduationCap } from "lucide-react";
import { Logo } from "../ui/logo";
export function Footer() {
  const [date, setDate] = useState("");
  useEffect(() => {
    const tick = () =>
      setDate(
        new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      );
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p>
            Aprender abre caminhos.
            <br />
            Transforme seu futuro com a gente.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/cursos">Nossos cursos</Link>
          <Link href="/sobre">Sobre o EducaIF</Link>
          <Link href="/sobre#contato">Fale com a gente</Link>
        </div>
        <div>
          <h3>Faça parte</h3>
          <Link href="/cadastro/aluno">Quero aprender</Link>
          <Link href="/cadastro/instrutor">Quero ser instrutor</Link>
          <Link href="/login">Acessar minha conta</Link>
        </div>
        <div>
          <h3>Educação que conecta</h3>
          <p>
            <GraduationCap size={17} /> Conhecimento para todos
          </p>
          <p>
            <MapPin size={17} /> Aprenda de onde estiver
          </p>
          <Link href="/sobre#contato">
            <Mail size={17} /> Entre em contato
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 EducaIF · Projeto acadêmico</span>
        <span>
          Luiz Eduardo Rodrigues do Nascimento ·{" "}
          <time suppressHydrationWarning>{date || "Horário de Brasília"}</time>
        </span>
      </div>
    </footer>
  );
}

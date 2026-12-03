"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, UserRound } from "lucide-react";
import { Logo } from "../ui/logo";
import { currentUser, sessionEvent } from "@/lib/demo-session";
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  useEffect(() => {
    setOpen(false);
    const update = () => setName(currentUser()?.name.split(" ")[0] || "");
    update();
    window.addEventListener(sessionEvent, update);
    return () => window.removeEventListener(sessionEvent, update);
  }, [path]);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-nav"
          className={open ? "main-nav is-open" : "main-nav"}
          aria-label="Menu principal"
        >
          {[
            ["/", "Início"],
            ["/cursos", "Cursos"],
            ["/sobre", "Sobre e contato"],
          ].map(([href, text]) => (
            <Link
              key={href}
              href={href}
              className={
                path === href ||
                (href === "/cursos" && path.startsWith("/cursos/"))
                  ? "active"
                  : ""
              }
            >
              {text}
            </Link>
          ))}
          <span className="nav-divider" />
          <Link href={name ? "/minha-conta" : "/login"} className="login-link">
            <UserRound size={17} />
            {name || "Entrar"}
          </Link>
          <details className="register-menu">
            <summary className="button button-small">Cadastre-se</summary>
            <div>
              <Link
                href="/cadastro/aluno"
                onClick={(event) =>
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open")
                }
              >
                Quero ser aluno
              </Link>
              <Link
                href="/cadastro/instrutor"
                onClick={(event) =>
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open")
                }
              >
                Quero ser instrutor
              </Link>
            </div>
          </details>
          <Link href="/cadastro/instrutor" className="mobile-instructor">
            Seja instrutor
          </Link>
        </nav>
      </div>
    </header>
  );
}

"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { login as loginLocally, register } from "@/lib/demo-session";
export function AuthForm({
  role,
  login = false,
}: {
  role?: "aluno" | "instrutor";
  login?: boolean;
}) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!login && data.password !== data.confirm) {
      setError("As senhas precisam ser iguais.");
      setBusy(false);
      return;
    }
    try {
      if (login) loginLocally(String(data.email), String(data.password));
      else
        register({
          name: String(data.name),
          email: String(data.email),
          password: String(data.password),
          role: role!,
          expertise: String(data.expertise || ""),
        });
      router.push("/minha-conta");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Não foi possível acessar a demonstração. Tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} className="form-stack">
      {!login && (
        <label>
          Nome completo
          <input
            name="name"
            autoComplete="name"
            placeholder="Como podemos chamar você?"
            required
            minLength={3}
            maxLength={120}
          />
        </label>
      )}
      <label>
        E-mail
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="seuemail@exemplo.com"
          required
          maxLength={254}
        />
      </label>
      {role === "instrutor" && (
        <label>
          Área de atuação
          <input
            name="expertise"
            placeholder="Ex.: tecnologia, matemática, gestão..."
            required
            maxLength={120}
          />
        </label>
      )}
      <label>
        Senha
        <div className="password-field">
          <input
            name="password"
            type={visible ? "text" : "password"}
            autoComplete={login ? "current-password" : "new-password"}
            placeholder={
              login
                ? "Digite sua senha"
                : "Crie uma senha com 8 ou mais caracteres"
            }
            required
            minLength={login ? 1 : 8}
            maxLength={128}
          />
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
          >
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>
      </label>
      {!login && (
        <label>
          Confirmar senha
          <input
            name="confirm"
            type="password"
            autoComplete="new-password"
            placeholder="Digite sua senha novamente"
            required
            minLength={8}
            maxLength={128}
          />
        </label>
      )}
      {!login && (
        <p className="form-hint">
          Sua conta será criada como <strong>{role}</strong> nesta aba. Use
          dados fictícios para testar.
        </p>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button disabled={busy} className="button button-full">
        {busy && <Loader2 size={18} className="spin" />}
        {busy
          ? "Só um instante..."
          : login
            ? "Entrar na minha conta"
            : `Criar conta de ${role}`}
      </button>
      <p className="secure-caption">
        Demonstração local. Os cadastros são descartados ao fechar a aba.
      </p>
      <p className="form-switch">
        {login ? "Ainda não tem uma conta?" : "Já faz parte do EducaIF?"}{" "}
        <Link href={login ? "/cadastro/aluno" : "/login"}>
          {login ? "Cadastre-se" : "Entre aqui"}
        </Link>
      </p>
      {!login && (
        <Link
          className="role-switch"
          href={role === "aluno" ? "/cadastro/instrutor" : "/cadastro/aluno"}
        >
          {role === "aluno"
            ? "Quer compartilhar conhecimento? Seja instrutor."
            : "Quer aprender? Cadastre-se como aluno."}
        </Link>
      )}
    </form>
  );
}

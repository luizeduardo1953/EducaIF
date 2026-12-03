import { AuthForm } from "@/components/forms/auth-form";
import { AuthShell } from "@/components/forms/auth-shell";
export const metadata = { title: "Cadastro de aluno" };
export default function StudentPage() {
  return (
    <AuthShell>
      <span className="form-eyebrow">VAMOS APRENDER JUNTOS</span>
      <h2>Crie sua conta de aluno</h2>
      <p className="form-description">
        Um pequeno passo para grandes descobertas.
      </p>
      <AuthForm role="aluno" />
    </AuthShell>
  );
}

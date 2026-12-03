import { AuthForm } from "@/components/forms/auth-form";
import { AuthShell } from "@/components/forms/auth-shell";
export const metadata = { title: "Entrar" };
export default function LoginPage() {
  return (
    <AuthShell>
      <span className="form-eyebrow">BOM TER VOCÊ POR AQUI</span>
      <h2>Bem-vindo de volta!</h2>
      <p className="form-description">
        Entre na sua conta e continue aprendendo.
      </p>
      <AuthForm login />
    </AuthShell>
  );
}

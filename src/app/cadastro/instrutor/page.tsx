import { AuthForm } from "@/components/forms/auth-form";
import { AuthShell } from "@/components/forms/auth-shell";
export const metadata = { title: "Cadastro de instrutor" };
export default function InstructorPage() {
  return (
    <AuthShell instructor>
      <span className="form-eyebrow">SEU CONHECIMENTO TEM VALOR</span>
      <h2>Seja um instrutor</h2>
      <p className="form-description">Ensine o que sabe. Faça a diferença.</p>
      <AuthForm role="instrutor" />
    </AuthShell>
  );
}

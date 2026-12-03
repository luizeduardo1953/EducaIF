import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container empty-state section">
      <span className="eyebrow">PÁGINA NÃO ENCONTRADA</span>
      <h1>Vamos encontrar outro caminho?</h1>
      <p>Este endereço não existe. Explore os cursos e continue descobrindo.</p>
      <Link href="/cursos" className="button">
        Explorar cursos
      </Link>
    </section>
  );
}

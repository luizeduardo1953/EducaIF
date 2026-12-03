"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container empty-state section">
      <h1>Não foi possível carregar esta página.</h1>
      <p>Tente novamente em alguns instantes.</p>
      <button className="button" onClick={reset}>
        Tentar novamente
      </button>
    </section>
  );
}

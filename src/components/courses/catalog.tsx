"use client";
import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { courses } from "@/data/courses";
import { CourseCard } from "./course-card";
export function Catalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [level, setLevel] = useState("Todos");
  const [sort, setSort] = useState("recommended");
  const [filters, setFilters] = useState(false);
  const normalize = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const filtered = courses
    .filter(
      (c) =>
        (category === "Todas" || c.category === category) &&
        (level === "Todos" || c.level === level) &&
        normalize(`${c.title} ${c.description} ${c.category}`).includes(
          normalize(query),
        ),
    )
    .sort((a, b) =>
      sort === "name"
        ? a.title.localeCompare(b.title)
        : sort === "hours"
          ? a.hours - b.hours
          : 0,
    );
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">SEU PRÓXIMO PASSO COMEÇA AQUI</div>
          <h1>
            Encontre seu próximo <span>curso.</span>
          </h1>
          <p>Novas habilidades, novas possibilidades. Aprenda no seu ritmo.</p>
          <form className="search-form" onSubmit={(e) => e.preventDefault()}>
            <Search size={21} />
            <input
              aria-label="Buscar cursos"
              placeholder="O que você quer aprender?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="button">Buscar cursos</button>
          </form>
        </div>
      </section>
      <section className="container catalog-layout section">
        <button
          className="button button-outline filter-toggle"
          onClick={() => setFilters(!filters)}
          aria-expanded={filters}
        >
          <SlidersHorizontal size={18} />
          Filtros
        </button>
        <aside className={`filters ${filters ? "filters-open" : ""}`}>
          <div className="filter-heading">
            <h2>
              <SlidersHorizontal size={19} />
              Filtros
            </h2>
            <button
              className="text-button"
              onClick={() => {
                setCategory("Todas");
                setLevel("Todos");
                setQuery("");
              }}
            >
              Limpar
            </button>
          </div>
          <fieldset>
            <legend>Área de conhecimento</legend>
            {["Todas", "Tecnologia", "Exatas", "Gestão"].map((c) => (
              <label className="check-label" key={c}>
                <input
                  type="radio"
                  name="category"
                  checked={category === c}
                  onChange={() => setCategory(c)}
                />
                {c === "Todas" ? "Todas as áreas" : c}
                <span>{c === "Todas" ? 3 : 1}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Nível</legend>
            {["Todos", "Iniciante", "Intermediário"].map((l) => (
              <label className="check-label" key={l}>
                <input
                  type="radio"
                  name="level"
                  checked={level === l}
                  onChange={() => setLevel(l)}
                />
                {l}
              </label>
            ))}
          </fieldset>
          <div className="filter-note">
            <span className="note-icon">✦</span>
            <strong>Aprender é para todos.</strong>
            <p>
              Todos os nossos cursos são gratuitos e têm conteúdo para você ir
              além.
            </p>
          </div>
        </aside>
        <div className="catalog-results">
          <div className="results-toolbar">
            <p aria-live="polite">
              <strong>
                {filtered.length}{" "}
                {filtered.length === 1
                  ? "curso disponível"
                  : "cursos disponíveis"}
              </strong>
            </p>
            <label>
              Ordenar por{" "}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Ordenar cursos"
              >
                <option value="recommended">Recomendados</option>
                <option value="name">Nome: A a Z</option>
                <option value="hours">Menor duração</option>
              </select>
            </label>
          </div>
          {category !== "Todas" && (
            <button
              className="filter-chip"
              onClick={() => setCategory("Todas")}
            >
              {category}
              <X size={14} />
            </button>
          )}
          <div className="course-grid">
            {filtered.map((c) => (
              <CourseCard course={c} key={c.slug} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state">
              <Search size={38} />
              <h2>Nenhum curso encontrado</h2>
              <p>
                Tente outro termo ou limpe os filtros para explorar os cursos.
              </p>
              <button
                className="button"
                onClick={() => {
                  setQuery("");
                  setCategory("Todas");
                  setLevel("Todos");
                }}
              >
                Ver todos os cursos
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

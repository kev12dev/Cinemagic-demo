"use client";

import { useEffect, useState } from "react";
import type { Movie } from "@/lib/tmdb";

const image = (path: string | null, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

const genres = [
  { id: 27, name: "Terror" },
  { id: 28, name: "Ação" },
  { id: 35, name: "Comédia" },
  { id: 18, name: "Drama" },
  { id: 878, name: "Ficção científica" },
  { id: 53, name: "Suspense" },
  { id: 10749, name: "Romance" },
  { id: 16, name: "Animação" },
  { id: 9648, name: "Mistério" },
];

const collections = [
  { id: "slasher", name: "Slasher adolescente", detail: "Máscaras, mistério e sobrevivência", icon: "🔪" },
  { id: "camp", name: "Acampamento slasher", detail: "Férias que viraram pesadelo", icon: "🏕️" },
  { id: "psychological", name: "Terror psicológico", detail: "O medo está na sua cabeça", icon: "🧠" },
  { id: "foundfootage", name: "Found footage", detail: "Imagens que nunca deveriam existir", icon: "📹" },
  { id: "gore", name: "Gore e splatter", detail: "Terror sem delicadeza", icon: "🩸" },
  { id: "supernatural", name: "Sobrenatural", detail: "Além do mundo conhecido", icon: "👁️" },
  { id: "monsters", name: "Criaturas e monstros", detail: "Pesadelos ganham forma", icon: "👹" },
];

function MovieGrid({ movies }: { movies: Movie[] }) {
  if (!movies.length) {
    return <p className="empty">Nenhum filme encontrado nesta seleção.</p>;
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => {
        const poster = image(movie.poster_path);
        return (
          <article className="movie-card" key={movie.id}>
            <div className="poster">
              {poster ? (
                <img src={poster} alt={`Pôster de ${movie.title}`} loading="lazy" />
              ) : (
                <span className="no-poster">CINEMAGIC</span>
              )}
              <span className="rating">
                ★ {movie.vote_average?.toFixed(1) || "—"}
              </span>
            </div>
            <div className="movie-info">
              <h3>{movie.title}</h3>
              <p>{movie.release_date?.slice(0, 4) || "Ano desconhecido"}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [collection, setCollection] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [heading, setHeading] = useState("Em alta nesta semana");

  async function load(url: string, title: string) {
    setLoading(true);
    setError("");
    setHeading(title);

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Erro ao consultar o catálogo.");

      setMovies(data.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  function trending() {
    setQuery("");
    setGenre("");
    setCollection("");
    void load("/api/movies/trending", "Em alta nesta semana");
  }

  function search(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) return;
    setGenre("");
    setCollection("");
    void load(
      `/api/movies/search?query=${encodeURIComponent(query.trim())}`,
      `Resultados para "${query.trim()}"`
    );
  }

  function selectGenre(id: number, name: string) {
    setGenre(String(id));
    setCollection("");
    setQuery("");
    void load(`/api/movies/discover?genre=${id}`, `Filmes de ${name}`);
  }

  function selectCollection(id: string, name: string) {
    setCollection(id);
    setGenre("");
    setQuery("");
    void load(`/api/movies/discover?collection=${id}`, name);
  }

  useEffect(() => {
    trending();
  }, []);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#">
          CINEMAGIC<span>✦</span>
        </a>
        <nav>
          <a href="#catalogo">Explorar</a>
          <a href="#colecoes">Coleções</a>
          <a href="#sobre">Sobre</a>
          <a className="club-link" href="#club">CINEMAGIC CLUB</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">CINEMA · CRÍTICA · COMUNIDADE</span>
          <h1>O cinema<br />tem sua <em>magia.</em></h1>
          <p>Descubra histórias, encontre seu próximo filme favorito e explore o universo cinematográfico.</p>
          <form className="search" onSubmit={search}>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Qual filme você procura?"
              aria-label="Buscar filme"
            />
            <button type="submit">Buscar ↗</button>
          </form>
          <span className="hero-note">UMA VIDA. MILHARES DE FILMES.</span>
        </div>
        <div className="hero-stamp">
          <span>THE ART OF</span>
          <strong>MOVIES</strong>
          <span>EST. CINEMAGIC</span>
          <b>✦</b>
        </div>
      </section>

      <section className="catalog section" id="catalogo">
        <div className="section-heading">
          <div>
            <span className="eyebrow">SUA PRÓXIMA SESSÃO</span>
            <h2>{heading}</h2>
          </div>
          <button className="text-button" onClick={trending}>Ver tendências ↗</button>
        </div>

        <div className="filter-label">EXPLORE POR GÊNERO</div>
        <div className="chips">
          {genres.map((item) => (
            <button
              key={item.id}
              className={genre === String(item.id) ? "chip active" : "chip"}
              onClick={() => selectGenre(item.id, item.name)}
            >
              {item.name}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="status">Preparando a sessão...</p>
        ) : error ? (
          <div className="error">
            <strong>Não foi possível carregar o catálogo.</strong>
            <p>{error === "TMDB_NOT_CONFIGURED"
              ? "Verifique a configuração local do TMDB."
              : "Confira sua conexão e tente novamente."}</p>
            <button className="chip active" onClick={trending}>Tentar novamente</button>
          </div>
        ) : (
          <MovieGrid movies={movies} />
        )}
      </section>

      <section className="collections section" id="colecoes">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ESCOLHA SUA ATMOSFERA</span>
            <h2>Entre em outro universo.</h2>
          </div>
        </div>
        <p className="section-description">
          Mais que gêneros: encontre estilos, épocas e obsessões cinematográficas.
        </p>
        <div className="collection-grid">
          {collections.map((item) => (
            <button
              key={item.id}
              className={collection === item.id ? "collection-card selected" : "collection-card"}
              onClick={() => selectCollection(item.id, item.name)}
            >
              <span className="collection-icon">{item.icon}</span>
              <strong>{item.name}</strong>
              <span>{item.detail}</span>
              <i>EXPLORAR ↗</i>
            </button>
          ))}
        </div>
        <p className="collection-note">
          Coleções temáticas em curadoria, com descoberta baseada nas palavras-chave do TMDB.
        </p>
      </section>

      <section className="club section" id="club">
        <span className="eyebrow">SUA HISTÓRIA COM O CINEMA</span>
        <h2>O CINEMAGIC CLUB está chegando.</h2>
        <p>Um espaço para registrar filmes assistidos, escrever críticas, criar listas e encontrar pessoas que amam cinema.</p>
        <span className="club-status">CONTAS E PERFIS · PRÓXIMA ETAPA</span>
      </section>

      <footer id="sobre">
        <a className="brand" href="#">CINEMAGIC<span>✦</span></a>
        <p>Mais do que assistir. É sobre o que o filme deixa.</p>
        <small>Dados cinematográficos fornecidos pelo TMDB. Projeto independente.</small>
      </footer>
    </main>
  );
}

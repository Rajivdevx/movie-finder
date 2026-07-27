import { useState } from 'react';
import { Link } from 'react-router-dom';

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      if (data.Response === 'False') {
        setMovies([]);
        setError(data.Error);
      } else {
        setMovies(data.Search);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reel">
      <header className="reel-header">
        <p className="eyebrow">Film archive</p>
        <h1>Movie Finder</h1>
      </header>

      <form className="search-row" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search a movie title…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="status">Searching…</p>}
      {error && <p className="status error">{error}</p>}
      {!loading && searched && !error && movies.length === 0 && (
        <p className="status muted">No results found.</p>
      )}

      <div className="movie-grid">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} className="movie-card">
            <div className="poster-wrap">
              {movie.Poster && movie.Poster !== 'N/A' ? (
                <img src={movie.Poster} alt={movie.Title} />
              ) : (
                <div className="poster-placeholder">No image</div>
              )}
            </div>
            <p className="movie-title">{movie.Title}</p>
            <p className="movie-year">{movie.Year}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
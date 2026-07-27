import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
        );
        const data = await res.json();
        if (data.Response === 'False') {
          setError(data.Error);
        } else {
          setMovie(data);
        }
      } catch (err) {
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  return (
    <div className="reel">
      <Link to="/" className="back-link">
        ← Back to search
      </Link>

      {loading && <p className="status">Loading…</p>}
      {error && <p className="status error">{error}</p>}

      {movie && !loading && (
        <div className="detail-layout">
          <div className="detail-poster">
            {movie.Poster && movie.Poster !== 'N/A' ? (
              <img src={movie.Poster} alt={movie.Title} />
            ) : (
              <div className="poster-placeholder">No image</div>
            )}
          </div>

          <div className="detail-info">
            <h1>{movie.Title}</h1>
            <p className="detail-meta">
              {movie.Year} · {movie.Runtime} · {movie.Genre}
            </p>

            <div className="gauge-grid">
              <div className="gauge">
                <span className="gauge-label">IMDb rating</span>
                <span className="gauge-value">{movie.imdbRating}</span>
              </div>
              <div className="gauge">
                <span className="gauge-label">Director</span>
                <span className="gauge-value small">{movie.Director}</span>
              </div>
              <div className="gauge">
                <span className="gauge-label">Actors</span>
                <span className="gauge-value small">{movie.Actors}</span>
              </div>
            </div>

            <p className="detail-plot">{movie.Plot}</p>
          </div>
        </div>
      )}
    </div>
  );
}
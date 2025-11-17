import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { popularMovies, searchMovies } from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const results = await popularMovies(); // renamed to avoid shadowing the import
        setMovies(Array.isArray(results) ? results : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load popular movies.");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);
  // const movies = popularMovies();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const results = await searchMovies(searchQuery);
      setMovies(Array.isArray(results) ? results : []);
    } catch (err) {
      console.error(err);
      setError("Search failed. Please try again.");
    } finally {
      setLoading(false);
      setSearchQuery("");
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
      {error && <p style={{ color: "salmon", textAlign: "center" }}>{error}</p>}

      <div className="movies-grid">
        {movies && movies.length > 0 ? (
          movies.map((movie) => <MovieCard movie={movie} key={movie.id || movie.imdbID} />)
        ) : (
          !loading && <p style={{ textAlign: "center" }}>No results found.</p>
        )}
      </div>
    </div>
  );
}

export default Home;

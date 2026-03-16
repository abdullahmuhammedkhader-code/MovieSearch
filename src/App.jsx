import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import MovieDetails from "../components/MovieDetails";

const API_KEY = "f28eabc0";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const searchMovies = async (query) => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setHasSearched(true);
    setSelectedMovie(null);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(
          query
        )}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError("Movie not found");
      }
    } catch (err) {
      setMovies([]);
      setError("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  const fetchMovieDetails = async (imdbID) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError("Could not load movie details");
      }
    } catch (err) {
      setError("Error loading movie details");
    } finally {
      setLoading(false);
    }
  };

 return (
    <div style={styles.app}>
      <div style={styles.inner}>
        <h1 style={styles.heading}>Advanced Movie Search</h1>

        <SearchBar onSearch={searchMovies} />

        {loading && <p>Loading...</p>}
        {!loading && error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && hasSearched && movies.length === 0 && (
          <p>Movie not found</p>
        )}

        <MovieList movies={movies} onSelectMovie={fetchMovieDetails} />
        {selectedMovie && <MovieDetails movie={selectedMovie} />}
      </div>
    </div>
  );
}
const styles = {
  app: {
    minHeight: "100vh",
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    margin: 0,
    padding: "32px 16px",
    background:
      "radial-gradient(circle at 0% 0%, #1f2937 0, #020617 40%), radial-gradient(circle at 100% 100%, #4b5563 0, #020617 50%)",
    color: "#5f85d1",
    display: "grid",
    placeItems: "center",           // center children horizontally & vertically
    boxSizing: "border-box",
  },
  heading: {
    textAlign: "center",
    fontSize: "2.4rem",
    fontWeight: 700,
    marginBottom: "24px",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    color: "#f9fafb",
    textShadow: "0 10px 40px rgba(0,0,0,0.8)",
  },
  inner: {
    width: "100%",
    maxWidth: "1100px",             // same width as movie grid
    marginInline: "auto",
  },
};


export default App;
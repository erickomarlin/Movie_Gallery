import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { type FormEvent } from "react";
import { getPopularMovies, searchMovies } from "../services/api";
import { type Movie } from "../../contexts/MovieContexts";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load movie...");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  const handleSearch = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    if (loading) return;
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Error to search movies...");
    } finally {
      setLoading(false);
    }
    setSearchQuery("");
  };

  return (
    <div id="home" className="px-4">
      <form onSubmit={handleSearch} className="flex justify-center mb-8">
        <input
          className="w-90 bg-[#413e3e] pl-2 py-1 rounded-l text-sm pr-4 mr-4"
          type="text"
          placeholder="Search for movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          className="text-m font-bold w-20 bg-red-600 hover:scale-105 cursor-pointer rounded-l"
          type="submit"
        >
          Search
        </button>
      </form>

      {error && <div>{error}</div>}

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div
          id="movies-grid"
          className="w-75 mx-auto grid md:grid-cols-2 md:w-150  lg:w-250 lg:grid-cols-4"
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="h-126 mb-10 bg-[#212121] rounded-xl md:w-60 md:h-104 md:mx-auto "
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;

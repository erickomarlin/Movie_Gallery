import { useMovieContext } from "../../contexts/MovieContexts";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div id="favorites">
        <h2 className="text-2xl font-bold mb-4 ml-4">Your Favorites</h2>
        <div
          id="movies-grid"
          className="w-75 mx-auto grid grid-cols-1 md:grid-cols-2  gap-4 md:w-150  lg:w-250 lg:grid-cols-4 lg:mb-25"
        >
          {favorites.map((movie) => (
            <div
              key={movie.id}
              className="h-126 mb-10 bg-[#212121] rounded-xl md:w-60 md:h-104 md:mx-auto"
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div id="favorites-empty" className="px-8 h-screen mt-100 text-center">
      <h2 className="font-bold text-xl">No Favorite Movies Yet</h2>
      <p className="text-[12px] mt-2">
        Add favorite movies and they will appear here
      </p>
    </div>
  );
}

export default Favorites;

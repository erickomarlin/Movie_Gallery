import { CiHeart } from "react-icons/ci";
import { useMovieContext, type Movie } from "../../contexts/MovieContexts";
import type { MouseEvent } from "react";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id);

  function onFavClick(e: MouseEvent<HTMLButtonElement>): void {
    e.preventDefault();
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  }

  return (
    <div id="movie-card" className="flex flex-col content-between md:w-60">
      <div id="movie-poster" className="relative mb-2 rounded-xl">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="rounded-xl"
        />
        <div className="absolute inset-s-0 top-3 left-67 scale-150 hover:scale-165 cursor-pointer md:left-52">
          <button onClick={onFavClick}>
            <div
              className={`favorite-btn cursor-pointer ${favorite ? "active" : ""}`}
            >
              <CiHeart className={favorite ? "fill-red-600" : ""} />
            </div>
          </button>
        </div>
      </div>
      <div id="movie-info" className="px-2">
        <h3 className="text-sm">{movie.title}</h3>
        <p className="text-[10px] italic">
          {movie.release_date?.split("-")[0]}
        </p>
      </div>
    </div>
  );
}

export default MovieCard;

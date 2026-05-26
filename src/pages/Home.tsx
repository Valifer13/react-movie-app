import MovieCard from "../components/MovieCard";
import dataMovies from "../data/movies.json";

export default function Home() {
    return (
        <div className="grid grid-cols-5 gap-5 my-20">
            {dataMovies.map((movie) => (
                <MovieCard movie={movie} key={movie.title} />
            ))}
        </div>
    )
}
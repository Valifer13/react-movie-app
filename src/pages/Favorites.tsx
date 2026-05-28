import { LucideHeartOff } from "lucide-react";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../contexts/MovieContext";

export default function Favorites() {
    const { favorites } = useMovieContext();

    return (
        <div>
            {favorites.length === 0 ? (
                <div className="flex flex-col w-full justify-center items-center text-white gap-4">
                    <div className="size-20 bg-primary/10 text-primary flex justify-center items-center rounded-md">
                        <LucideHeartOff size={40} />
                    </div>
                    <div className="flex flex-col gap-2 justify-center items-center">
                        <h2 className="text-2xl font-medium">There's no movies in your favorite page!</h2>
                        <p>Add some movies to favorite and they will appear here.</p>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-5 gap-5 mt-5">
                    {favorites.map((movie) => (
                        <MovieCard movie={movie} key={movie.title} />
                    ))}
                </div>
            )}
        </div>
    )
}
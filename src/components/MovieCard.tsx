import { LucideHeart } from "lucide-react";
import { useMovieContext } from "../contexts/MovieContext";
import type { Movie } from "../interfaces/movie"
import type { MouseEvent } from "react";

type movieCardProps = {
    movie: Movie
}

export default function MovieCard({ movie }: movieCardProps) {
    const { isFavorites, addToFavorites, removeFromFavorites } = useMovieContext();
    const favorite = isFavorites(movie.id);

    const poster_url = 'https://image.tmdb.org/t/p/w500' + movie.poster_path;
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: '2-digit'
    });

    function onFavoriteClick(e: MouseEvent<HTMLButtonElement>) {
        e.preventDefault();
        if (favorite) removeFromFavorites(movie.id);
        else addToFavorites(movie);
    }

    return (
        <div className="relative flex flex-col bg-card border border-card-line shadow-2xs rounded-xl justify-between" >
            <img className="w-full h-auto min-h-[250px] rounded-t-xl" src={poster_url} alt={movie.title} />
            <div className="p-4 flex flex-col justify-between h-full max-h-40">
                <div>
                    <h3 className="font-semibold text-foreground">
                        {movie.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground-1">
                        {dateFormatter.format(new Date(movie.release_date))}
                    </p>
                </div>
                <div className="flex gap-2 items-stretch">
                    <a className="w-full py-2 px-3 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-md bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none" href="#">
                        Watch Now
                    </a>
                    <button type="button" className="py-1.5 px-2.5 flex justify-center items-center size-11 text-sm font-medium rounded-md bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none" title="Add to your favorite" onClick={onFavoriteClick}>
                        {
                            favorite ? (<LucideHeart fill="#ff0000" />) : (<LucideHeart fill="#ffffff" />)
                        }
                    </button>
                </div>
            </div>
        </div>
    )
}

export function MovieCardSkeleton() {
    return (
        <div className="relative flex flex-col bg-card rounded-xl justify-between animate-pulse">
            <div className="w-full h-auto min-h-[400px] rounded-t-xl bg-surface"></div>
            <div className="p-4 flex flex-col gap-4 justify-between h-full max-h-40">
                <div className="flex flex-col gap-2">
                    <p className="h-4 bg-surface-1 rounded-full w-full"></p>
                    <p className="h-4 bg-surface-1 rounded-full w-[40%]"></p>
                </div>
                <div className="flex gap-2 items-stretch">
                    <div className="w-full py-2 px-3 inline-flex justify-center items-center gap-x-2 rounded-md bg-surface"></div>
                    <div className="py-1.5 px-2.5 flex justify-center items-center size-11 rounded-md bg-surface"></div>
                </div>
            </div>
        </div>
    )
}
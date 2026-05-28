import { useEffect, useState, type SubmitEventHandler } from "react";
import MovieCard, { MovieCardSkeleton } from "../components/MovieCard";
import type { Movie } from "../interfaces/movie";
import { getPopularMovies, searchMovies } from "../services/api";
import { LucideSearch } from "lucide-react";

export default function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState<Movie[]>([]);
    const [error, setError] = useState<null | string>(null);
    const [loading, setLoading] = useState(true);
    const movieCardSkeletons = [];

    for (let i = 0; i < 10; i++) {
        movieCardSkeletons.push(<MovieCardSkeleton />);
    }

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.error("Fetch error", error);
                setError("Failed to load movies...");
            } finally {
                setLoading(false);
            }
        }

        loadPopularMovies();
    }, []);

    const searchHandler = async (event: any) => {
        event.preventDefault();
        if (!searchQuery.trim()) return;
        if (loading) return;

        setLoading(true);
        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to search movie...");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <form onSubmit={searchHandler}>
                <div className="max-w-sm w-full space-y-3">
                    <div className="relative">
                        <input type="text" className="peer py-2.5 sm:py-3 px-4 ps-11 block w-full bg-surface border-transparent rounded-lg sm:text-sm text-foreground placeholder:text-muted-foreground-1 focus:bg-layer focus:border-primary-focus focus:ring-primary-focus disabled:opacity-50 disabled:pointer-events-none" placeholder="Enter name" onChange={(e) => setSearchQuery(e.target.value)} />
                        <div className="absolute inset-y-0 inset-s-0 flex items-center pointer-events-none ps-4 peer-disabled:opacity-50 peer-disabled:pointer-events-none">
                            <LucideSearch color="#126acf" className="size-4" />
                        </div>
                    </div>
                </div>
            </form>

            {error && (<div className="">{error}</div>)}

            {loading ? (
                <div className="grid grid-cols-5 gap-5 mt-5">
                    {movieCardSkeletons}
                </div>
            ) : (
                <div className="grid grid-cols-5 gap-5 mt-5">
                    {movies.map((movie) => (
                        <MovieCard movie={movie} key={movie.title}  />
                    ))}
                </div>
            )}
        </div>
    )
}
import { createContext, useContext, useEffect, useState, type ReactElement, type ReactNode } from "react";
import type { Movie } from "../interfaces/movie";

interface MovieContextType {
    favorites: Movie[];
    addToFavorites: (movie: Movie) => void;
    removeFromFavorites: (movieId: number) => void;
    isFavorites: (movieId: number) => boolean;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const useMovieContext = () => {
    const context = useContext(MovieContext);

    if (!context) {
        throw new Error("useMovieContext must be used within a MovieProvider");
    }

    return context;
}

export const MovieProvider = ({ children }: { children: ReactNode }) => {
    const [favorites, setFavorites] = useState<Movie[]>([]);

    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites");

        if (storedFavs) {
            try {
                setFavorites(JSON.parse(storedFavs))
            } catch (e) {
                console.error("Failed to parse favorites: ", e);
            }
        };
    }, []);

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorites = (movie: Movie) => {
        setFavorites(prev => [...prev, movie]);
    }

    const removeFromFavorites = (movieId: number) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId));
    }

    const isFavorites = (movieId: number) => {
        return favorites.some(movie => movie.id === movieId);
    }

    return (
        <MovieContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorites }}>
            {children}
        </MovieContext.Provider>
    )
}
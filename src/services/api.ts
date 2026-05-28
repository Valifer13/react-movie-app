import type { Movie } from "../interfaces/movie";

const BASE_URL = import.meta.env.VITE_TMDB_API_URL;
const API_ACCESS_TOKEN = import.meta.env.VITE_TMDB_API_ACCESS_TOKEN;

const options: RequestInit = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${API_ACCESS_TOKEN}`,
    }
}

export const getPopularMovies = async (): Promise<Movie[]> => {
    const url = `${BASE_URL}/movie/popular?language=en-US`;

    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Failed to fetch data!');
    const data = await response.json();

    return data.results;
}

export const searchMovies = async (query: string) => {
    const url = `${BASE_URL}/search/movie?include_adult=true&query=${encodeURIComponent(query)}`;

    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Failed to search movie!');
    const data = await response.json();

    return data.results;
}

export const getFavoriteMovies = async (accountId: number) => {
    const url = `${BASE_URL}/account/${accountId}/favorite/movies?language=en-US`;

    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Failed to fetch favorite movies!');
    const data = await response.json();

    return data.results;
}

export const getFavoriteMovieIds = async (accountId: number) => {
    const url = `${BASE_URL}/account/${accountId}/favorite/movies?language=en-US`;
    const favoriteMovieIds: number[] = [];

    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Failed to fetch favorite movies!');
    const data = await response.json();

    data.results.forEach((movie: Movie) => {
        favoriteMovieIds.push(movie.id);
    })

    return favoriteMovieIds;
}

export const addMovieToFavorite = async (accountId: number, movieId: number, favoriteStatus: boolean) => {
    const url = `${BASE_URL}/account/${accountId}/favorite`;

    const response = await fetch(url, {
        ...options,
        method: 'POST',
        body: JSON.stringify({
            media_type: 'movie',
            media_id: movieId,
            favorite: favoriteStatus 
        })
    });
    if (!response.ok) throw new Error('Failed to add movie to favorite!');
    const {status_code, status_message} = await response.json();

    return {status_code, status_message};
}
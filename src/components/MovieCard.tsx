import type { Movie } from "../interfaces/movie"

type MovieCardProps = {
    movie: Pick<Movie, 'title' | 'release_date' | 'poster_path'>;
}

export default function MovieCard({ movie }: MovieCardProps) {
    return (
        <div className="flex flex-col bg-card border border-card-line shadow-2xs rounded-xl" >
            <img className="w-full h-auto min-h-[250px] rounded-t-xl" src={movie.poster_path ?? "#"} alt={movie.title} />
            <div className="p-4">
                <h3 className="font-semibold text-foreground">
                    {movie.title}
                </h3>
                <p className="mt-1 text-muted-foreground-1">
                    {movie.release_date}
                </p>
                <a className="mt-2 py-2 px-3 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:outline-hidden focus:bg-primary-focus disabled:opacity-50 disabled:pointer-events-none" href="#">
                    Watch Now
                </a>
            </div>
        </div >
    )
}
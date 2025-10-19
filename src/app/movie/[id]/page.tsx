import Image from 'next/image';
import { tmdbApi, getImageUrl } from '@/lib/tmdb';
import { FavoriteButton } from '@/components/FavoriteButton';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: PageProps) {
    const { id } = await params;
    const movie = await tmdbApi.getMovieDetails(id);

    return (
        <div className="min-h-screen">
            <div className="relative h-[500px] w-full">
                <Image
                    src={getImageUrl(movie.backdrop_path, 'original')}
                    alt={movie.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" />
            </div>

            <div className="container mx-auto px-4 -mt-64 relative z-10">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-shrink-0">
                        <Image
                            src={getImageUrl(movie.poster_path, 'w500')}
                            alt={movie.title}
                            width={300}
                            height={450}
                            className="rounded-lg shadow-2xl"
                        />
                    </div>

                    <div className="flex-1 text-white">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            {movie.title}
                        </h1>

                        {movie.tagline && (
                            <p className="text-xl text-gray-300 italic mb-6">
                                "{movie.tagline}"
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            <div className="flex items-center gap-2">
                                <span className="text-yellow-500 text-2xl">⭐</span>
                                <span className="text-2xl font-bold">
                  {movie.vote_average.toFixed(1)}
                </span>
                            </div>

                            {movie.runtime && (
                                <span className="text-gray-300">
                  {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </span>
                            )}

                            {movie.release_date && (
                                <span className="text-gray-300">
                  {new Date(movie.release_date).getFullYear()}
                </span>
                            )}

                            <FavoriteButton movie={movie} />
                        </div>

                        {movie.genres && movie.genres.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {movie.genres.map((genre: { id: number; name: string }) => (
                                    <span
                                        key={genre.id}
                                        className="px-4 py-2 bg-primary rounded-full text-sm font-medium"
                                    >
                    {genre.name}
                  </span>
                                ))}
                            </div>
                        )}

                        <div className="mb-8">
                            <h2 className="text-2xl font-bold mb-4">Overview</h2>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                {movie.overview}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types';
import { getImageUrl } from '@/lib/tmdb';
import { useFavorites } from '@/hooks/useFavorites';

interface MovieCardProps {
    movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(movie.id);

    return (
        <div className="group relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <Link href={`/movie/${movie.id}`}>
                <div className="relative aspect-[2/3] overflow-hidden">
                    <Image
                        src={getImageUrl(movie.poster_path)}
                        alt={movie.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
            </Link>

            <div className="p-4">
                <Link href={`/movie/${movie.id}`}>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-1 hover:text-primary transition-colors">
                        {movie.title}
                    </h3>
                </Link>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-500">⭐</span>
                        <span className="text-sm font-medium">
              {movie.vote_average.toFixed(1)}
            </span>
                    </div>

                    <button
                        onClick={() => toggleFavorite(movie)}
                        className="text-2xl hover:scale-110 transition-transform"
                        aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        {favorite ? '❤️' : '🤍'}
                    </button>
                </div>

                {movie.release_date && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {new Date(movie.release_date).getFullYear()}
                    </p>
                )}
            </div>
        </div>
    );
}
'use client';

import { useEffect, useState, useCallback } from 'react';
import { Movie } from '@/types';
import { MovieCard } from './MovieCard';
import { tmdbApi } from '@/lib/tmdb';
import { useSearchParams } from 'next/navigation';
import { LoadingSkeleton } from './LoadingSkeleton';

export function MovieGrid({ initialMovies }: { initialMovies: Movie[] }) {
    const searchParams = useSearchParams();
    const query = searchParams.get('q');

    const [movies, setMovies] = useState<Movie[]>(initialMovies);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        setMovies(initialMovies);
        setPage(1);
        setHasMore(true);
    }, [initialMovies, query]);

    const loadMore = useCallback(async () => {
        if (loading || !hasMore) return;

        setLoading(true);
        try {
            const nextPage = page + 1;
            const data = query
                ? await tmdbApi.searchMovies(query, nextPage)
                : await tmdbApi.getPopularMovies(nextPage);

            if (data.results.length === 0) {
                setHasMore(false);
            } else {
                setMovies((prev) => [...prev, ...data.results]);
                setPage(nextPage);
            }
        } catch (error) {
            console.error('Failed to load more movies:', error);
        } finally {
            setLoading(false);
        }
    }, [page, loading, hasMore, query]);

    useEffect(() => {
        const handleScroll = () => {
            if (
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 1000
            ) {
                loadMore();
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [loadMore]);

    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            {loading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6">
                    {[...Array(10)].map((_, i) => (
                        <LoadingSkeleton key={i} />
                    ))}
                </div>
            )}

            {!hasMore && movies.length > 0 && (
                <p className="text-center text-gray-500 dark:text-gray-400 mt-8">
                    No more movies to load
                </p>
            )}
        </>
    );
}
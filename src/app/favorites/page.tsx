'use client';

import { useFavorites } from '@/hooks/useFavorites';
import { MovieCard } from '@/components/MovieCard';

export default function FavoritesPage() {
    const { favorites } = useFavorites();

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">My Favorites</h1>

            {favorites.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-2xl text-gray-500 dark:text-gray-400 mb-4">
                        You haven't added any favorites yet
                    </p>
                    <p className="text-gray-400">
                        Browse movies and click the heart icon to add them here!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {favorites.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
}
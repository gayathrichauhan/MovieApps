'use client';

import { useFavorites } from '@/hooks/useFavorites';
import { Movie } from '@/types';

export function FavoriteButton({ movie }: { movie: Movie }) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(movie.id);

    return (
        <button
            onClick={() => toggleFavorite(movie)}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg transition-colors text-lg font-medium"
        >
            <span className="text-2xl">{favorite ? '❤️' : '🤍'}</span>
            {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>
    );
}
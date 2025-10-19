const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const tmdbApi = {
    getPopularMovies: async (page: number = 1) => {
        const res = await fetch(
            `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`,
            { next: { revalidate: 3600 } }
        );
        if (!res.ok) throw new Error('Failed to fetch movies');
        return res.json();
    },

    searchMovies: async (query: string, page: number = 1) => {
        const res = await fetch(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
        );
        if (!res.ok) throw new Error('Failed to search movies');
        return res.json();
    },

    getMovieDetails: async (id: string) => {
        const res = await fetch(
            `${BASE_URL}/movie/${id}?api_key=${API_KEY}`,
            { next: { revalidate: 3600 } }
        );
        if (!res.ok) throw new Error('Failed to fetch movie details');
        return res.json();
    },
};

export const getImageUrl = (path: string | null, size: string = 'w500') => {
    if (!path) return '/placeholder-movie.jpg';
    return `https://image.tmdb.org/t/p/${size}${path}`;
};
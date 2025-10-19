import { tmdbApi } from '@/lib/tmdb';
import { MovieGrid } from '@/components/MovieGrid';
import { SearchBar } from '@/components/SearchBar';

interface PageProps {
    searchParams: Promise<{ q?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
    const { q: query } = await searchParams;

    const data = query
        ? await tmdbApi.searchMovies(query)
        : await tmdbApi.getPopularMovies();

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8 text-center">
                {query ? `Search Results for "${query}"` : 'Popular Movies'}
            </h1>

            <SearchBar />

            {data.results.length === 0 ? (
                <p className="text-center text-gray-500 dark:text-gray-400 text-xl mt-12">
                    No movies found. Try a different search.
                </p>
            ) : (
                <MovieGrid initialMovies={data.results} />
            )}
        </div>
    );
}
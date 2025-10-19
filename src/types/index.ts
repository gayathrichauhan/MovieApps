export interface Movie {
    id: number;
    title: string;
    poster_path: string | null;
    backdrop_path: string | null;
    overview: string;
    vote_average: number;
    release_date: string;
    genre_ids?: number[];
    genres?: { id: number; name: string }[];
    runtime?: number;
    tagline?: string;
}

export interface MovieResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export interface User {
    id: string;
    email: string;
    name: string;
}
'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function Navbar() {
    const { data: session } = useSession();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold text-primary">
                        🎬 Movie Explorer
                    </Link>

                    <div className="flex items-center gap-6">
                        {session ? (
                            <>
                                <Link
                                    href="/"
                                    className="hover:text-primary transition-colors"
                                >
                                    Browse
                                </Link>
                                <Link
                                    href="/favorites"
                                    className="hover:text-primary transition-colors"
                                >
                                    Favorites
                                </Link>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {session.user?.name}
                </span>
                                <button
                                    onClick={() => signOut({ callbackUrl: '/login' })}
                                    className="text-sm hover:text-primary transition-colors"
                                >
                                    Logout
                                </button>
                            </>
                        ) : null}

                        {mounted && (
                            <button
                                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                                aria-label="Toggle theme"
                            >
                                {theme === 'dark' ? '☀️' : '🌙'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
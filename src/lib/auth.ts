import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import type { JWT } from 'next-auth/jwt';
import type { Session, User } from 'next-auth';

// Simple in-memory user store (for demo)
const users: { id: string; name: string; email: string; password: string }[] = [];

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;

                const user = users.find((u) => u.email === credentials.email);

                if (user && user.password === credentials.password) {
                    return {
                        id: user.id,
                        email: user.email,
                        name: user.name,
                    } as User;
                }

                return null;
            },
        }),
    ],

    pages: {
        signIn: '/login',
    },

    session: {
        strategy: 'jwt',
    },

    callbacks: {
        async jwt({ token, user }) {
            // Add user.id to token on login
            if (user) {
                token.id = (user as any).id;
            }
            return token;
        },

        async session({ session, token }) {
            // Add id from token to session.user
            if (session.user) {
                (session.user as any).id = token.id;
            }
            return session;
        },
    },
};

export { users };

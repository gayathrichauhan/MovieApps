import { NextResponse } from 'next/server';
import { users } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        const { email, password, name } = await request.json();

        if (!email || !password || !name) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const existingUser = users.find((u) => u.email === email);
        if (existingUser) {
            return NextResponse.json(
                { error: 'User already exists' },
                { status: 400 }
            );
        }

        const newUser = {
            id: Date.now().toString(),
            email,
            password,
            name,
        };

        users.push(newUser);

        return NextResponse.json(
            { message: 'User registered successfully' },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: 'Registration failed' },
            { status: 500 }
        );
    }
}
import { apiClient } from "@/app/lib/api-client";

export async function POST(request: Request) {
    const { username, password } = await request.json();

    try {
        const response = await apiClient('auth/login/', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
            headers: {
                'Content-Type': 'application/json',
            },
        });

        return new Response(JSON.stringify(response), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Login failed' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' },
        });
    }
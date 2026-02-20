import { NextResponse } from 'next/server';
import { TILES } from '@/lib/data';

interface Context {
    params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: Context) {
    const { id } = await params;
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const tile = TILES.find((t) => t.id === id);

    if (!tile) {
        return NextResponse.json({ error: 'Tile not found' }, { status: 404 });
    }

    return NextResponse.json(tile);
}

import { Tile } from '@/types';

export const TILES: Tile[] = Array.from({ length: 7 }, (_, i) => ({
    id: `tile-${i + 1}`,
    title: `Tile Title ${i + 1}`,
    description: `This is a detailed description for Tile ${i + 1}. The content here serves as a placeholder to demonstrate the layout and responsiveness of the application.`,
    imageUrl: `https://picsum.photos/seed/${i + 1}/600/400`,
}));

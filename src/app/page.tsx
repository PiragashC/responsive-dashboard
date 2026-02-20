import Dashboard from '@/components/Dashboard/Dashboard';
import { Tile } from '@/types';

async function getTiles(): Promise<Tile[]> {
  const res = await fetch('http://localhost:3000/api/tiles', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch tiles');
  }

  return res.json();
}

export default async function Home() {
  const tiles = await getTiles();
  return <Dashboard initialTiles={tiles} />;
}

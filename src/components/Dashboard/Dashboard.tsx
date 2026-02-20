'use client';
import { Box, Container, Grid, Typography } from '@mui/material';
import { useState } from 'react';
import { Tile } from '@/types';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import TileItem from './TileItem';
import DetailView from './DetailView';

const DRAWER_WIDTH = 240;

interface DashboardProps {
    initialTiles: Tile[];
}

export default function Dashboard({ initialTiles }: DashboardProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [currentView, setCurrentView] = useState('Overview');

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            <Sidebar currentView={currentView} onViewChange={setCurrentView} />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    mt: 0,
                    pb: { xs: 8, md: 3 },
                    width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
                }}
            >
                <Container maxWidth="lg">
                    <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, fontWeight: 700, color: 'text.primary' }}>
                        {currentView}
                    </Typography>

                    {currentView === 'Overview' ? (
                        <Grid container spacing={3}>
                            {initialTiles.map((tile) => (
                                <Grid key={tile.id} size={{ xs: 12, md: 4 }}>
                                    <TileItem tile={tile} onClick={() => setSelectedId(tile.id)} />
                                </Grid>
                            ))}
                        </Grid>
                    ) : (
                        <Box sx={{ p: 4, textAlign: 'center', bgcolor: 'background.paper', borderRadius: 2 }}>
                            <Typography variant="h6" color="text.secondary">
                                {currentView}
                            </Typography>
                        </Box>
                    )}
                </Container>
            </Box>

            <BottomNav currentView={currentView} onViewChange={setCurrentView} />

            <DetailView
                id={selectedId}
                onClose={() => setSelectedId(null)}
            />
        </Box>
    );
}

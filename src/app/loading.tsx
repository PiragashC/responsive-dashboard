'use client';
import { Box, Container, Grid, Typography } from '@mui/material';
import TileItem from '@/components/Dashboard/TileItem';
import Sidebar from '@/components/Dashboard/Sidebar';
import BottomNav from '@/components/Dashboard/BottomNav';

const DRAWER_WIDTH = 240;

export default function Loading() {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            <Sidebar currentView="Overview" onViewChange={() => { }} />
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
                        Overview
                    </Typography>

                    <Grid container spacing={3}>
                        {Array.from(new Array(6)).map((_, index) => (
                            <Grid key={index} size={{ xs: 12, md: 4 }}>
                                <TileItem isLoading />
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>
            <BottomNav currentView="Overview" onViewChange={() => { }} />
        </Box>
    );
}

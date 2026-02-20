'use client';
import { Card, CardActionArea, CardContent, CardMedia, Typography, Skeleton } from '@mui/material';
import { Tile } from '@/types';

interface TileItemProps {
    tile?: Tile;
    isLoading?: boolean;
    onClick?: () => void;
}

export default function TileItem({ tile, isLoading, onClick }: TileItemProps) {
    if (isLoading) {
        return (
            <Card>
                <Skeleton variant="rectangular" height={200} animation="wave" />
                <CardContent>
                    <Skeleton variant="text" height={32} width="80%" animation="wave" sx={{ mb: 1 }} />
                    <Skeleton variant="text" height={20} width="100%" animation="wave" />
                    <Skeleton variant="text" height={20} width="60%" animation="wave" />
                </CardContent>
            </Card>
        );
    }

    if (!tile) return null;

    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                }
            }}
        >
            <CardActionArea
                onClick={onClick}
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    justifyContent: 'flex-start'
                }}
            >
                <CardMedia
                    component="img"
                    height="200"
                    image={tile.imageUrl}
                    alt={tile.title}
                    sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                    <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 600 }}>
                        {tile.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{
                        display: '-webkit-box',
                        overflow: 'hidden',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 2,
                    }}>
                        {tile.description}
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    );
}

'use client';
import { Dialog, DialogContent, Drawer, Box, Typography, CardMedia, Skeleton, IconButton, Grow, Alert } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Tile } from '@/types';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useQuery } from '@tanstack/react-query';

interface DetailViewProps {
    id: string | null;
    onClose: () => void;
}

export default function DetailView({ id, onClose }: DetailViewProps) {
    const theme = useTheme();
    // 'sm' breakpoint -- mobile boundary
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const { data, isLoading, isError } = useQuery({
        queryKey: ['tile', id],
        queryFn: async () => {
            if (!id) return null;
            const res = await fetch(`/api/tiles/${id}`);
            if (!res.ok) throw new Error('Failed to fetch');
            return res.json() as Promise<Tile>;
        },
        enabled: !!id,
    });

    const content = (
        <Box sx={{ p: 0, position: 'relative', minHeight: 200 }}>
            <IconButton
                onClick={onClose}
                aria-label="close"
                sx={{
                    position: 'absolute',
                    right: 8,
                    top: 8,
                    zIndex: 1,
                    bgcolor: 'rgba(255,255,255,0.8)',
                    boxShadow: 1,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.95)' }
                }}
            >
                <CloseIcon />
            </IconButton>

            {isLoading ? (
                <Box>
                    <Skeleton variant="rectangular" height={300} animation="wave" />
                    <Box sx={{ p: 3 }}>
                        <Skeleton variant="text" height={40} width="60%" sx={{ mb: 2 }} />
                        <Skeleton variant="text" height={24} />
                        <Skeleton variant="text" height={24} />
                        <Skeleton variant="text" height={24} width="80%" />
                    </Box>
                </Box>
            ) : isError ? (
                <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: 300 }}>
                    <Alert severity="error" sx={{ width: '100%' }}>
                        Failed to load content. Please try again later.
                    </Alert>
                </Box>
            ) : data ? (
                <>
                    <CardMedia
                        component="img"
                        height="300"
                        image={data.imageUrl}
                        alt={data.title}
                        sx={{ objectFit: 'cover' }}
                    />
                    <Box sx={{ p: 3 }}>
                        <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
                            {data.title}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                            {data.description}
                        </Typography>
                    </Box>
                </>
            ) : null}
        </Box>
    );

    if (isMobile) {
        return (
            <Drawer
                anchor="bottom"
                open={!!id}
                onClose={onClose}
                slotProps={{
                    paper: {
                        sx: {
                            borderTopLeftRadius: 16,
                            borderTopRightRadius: 16,
                            maxHeight: '90vh',
                            overflow: 'hidden'
                        }
                    }
                }}
                ModalProps={{
                    keepMounted: false
                }}
            >
                {content}
            </Drawer>
        );
    }

    return (
        <Dialog
            open={!!id}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            slots={{ transition: Grow }}
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 3,
                        overflow: 'hidden'
                    }
                }
            }}
        >
            <DialogContent sx={{ p: 0 }}>
                {content}
            </DialogContent>
        </Dialog>
    );
}

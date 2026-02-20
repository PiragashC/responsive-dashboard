'use client';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box, Typography, Divider } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SettingsIcon from '@mui/icons-material/Settings';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';

const DRAWER_WIDTH = 240;

interface SidebarProps {
    currentView: string;
    onViewChange: (view: string) => void;
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
    return (
        <Drawer
            variant="permanent"
            sx={{
                display: { xs: 'none', md: 'block' },
                width: DRAWER_WIDTH,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: DRAWER_WIDTH, boxSizing: 'border-box', borderRight: '1px solid rgba(0, 0, 0, 0.12)' },
            }}
        >
            <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="h5" component="div" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    MyDash
                </Typography>
            </Box>
            <Divider />
            <List sx={{ pt: 2 }}>
                {['Overview', 'Analytics', 'Reports', 'Settings'].map((text, index) => (
                    <ListItem key={text} disablePadding sx={{ mb: 1 }}>
                        <ListItemButton
                            selected={currentView === text}
                            onClick={() => onViewChange(text)}
                            sx={{
                                mx: 1,
                                borderRadius: 2,
                                '&.Mui-selected': {
                                    bgcolor: 'primary.light',
                                    color: 'primary.dark',
                                    '& .MuiListItemIcon-root': {
                                        color: 'primary.dark',
                                    },
                                },
                                '&:hover': {
                                    bgcolor: 'action.hover',
                                }
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                {index === 0 ? <DashboardIcon /> : index === 1 ? <PeopleIcon /> : index === 2 ? <AssessmentIcon /> : <SettingsIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} slotProps={{ primary: { fontWeight: 500 } }} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );
}

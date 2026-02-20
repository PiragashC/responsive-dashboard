'use client';
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SettingsIcon from '@mui/icons-material/Settings';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';

interface BottomNavProps {
    currentView: string;
    onViewChange: (view: string) => void;
}

export default function BottomNav({ currentView, onViewChange }: BottomNavProps) {
    return (
        <Paper
            sx={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                display: { xs: 'block', md: 'none' }, // for mobile
                zIndex: 1200,
                boxShadow: 3
            }}
            elevation={3}
        >
            <BottomNavigation
                showLabels
                value={currentView}
                onChange={(_event, newValue) => {
                    onViewChange(newValue);
                }}
                sx={{
                    height: 64,
                    '& .Mui-selected': {
                        color: 'primary.main',
                    }
                }}
            >
                <BottomNavigationAction label="Overview" value="Overview" icon={<DashboardIcon />} />
                <BottomNavigationAction label="Analytics" value="Analytics" icon={<PeopleIcon />} />
                <BottomNavigationAction label="Reports" value="Reports" icon={<AssessmentIcon />} />
                <BottomNavigationAction label="Settings" value="Settings" icon={<SettingsIcon />} />
            </BottomNavigation>
        </Paper>
    );
}

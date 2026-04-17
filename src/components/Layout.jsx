import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Avatar,
  IconButton,
  useMediaQuery,
  useTheme
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { motion } from 'framer-motion';

const Layout = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      <AppBar position="sticky" color="transparent">
        <Toolbar sx={{ px: { xs: 2, sm: 3, md: 4 }, py: 0.5 }}>
          {/* Logo */}
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer', flexGrow: 1 }}
            onClick={() => navigate('/')}
            component={motion.div}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(139, 92, 246, 0.3)',
              }}
            >
              <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>N</Typography>
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #e4e4e7 0%, #a78bfa 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: { xs: 'none', sm: 'block' },
              }}
            >
              NotesApp
            </Typography>
          </Box>

          {currentUser && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 2,
                  py: 0.8,
                  borderRadius: 3,
                  background: 'rgba(139, 92, 246, 0.08)',
                  border: '1px solid rgba(139, 92, 246, 0.12)',
                }}
              >
                <Avatar
                  src={currentUser.photoURL}
                  alt={currentUser.displayName}
                  sx={{
                    width: 30,
                    height: 30,
                    border: '2px solid rgba(139, 92, 246, 0.4)',
                  }}
                />
                {!isMobile && (
                  <Typography variant="body2" sx={{ fontWeight: 500, color: '#a1a1aa' }}>
                    {currentUser.displayName}
                  </Typography>
                )}
              </Box>

              {isMobile ? (
                <IconButton
                  onClick={handleLogout}
                  sx={{
                    color: '#a1a1aa',
                    '&:hover': { color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' },
                  }}
                >
                  <LogoutIcon fontSize="small" />
                </IconButton>
              ) : (
                <Button
                  onClick={handleLogout}
                  startIcon={<LogoutIcon />}
                  sx={{
                    color: '#a1a1aa',
                    borderRadius: 3,
                    '&:hover': { color: '#ef4444', background: 'rgba(239, 68, 68, 0.08)' },
                  }}
                >
                  Logout
                </Button>
              )}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          px: { xs: 2, sm: 3, md: 4, lg: 6 },
          py: { xs: 2, sm: 3, md: 4 },
          maxWidth: 1400,
          width: '100%',
          mx: 'auto',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;

import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { createTheme } from '@mui/material';

const ThemeContext = createContext();

export const useThemeMode = () => useContext(ThemeContext);

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'dark'
      ? {
          primary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' },
          secondary: { main: '#ec4899', light: '#f472b6', dark: '#db2777' },
          background: { default: '#0a0a0f', paper: '#13131a' },
          text: { primary: '#e4e4e7', secondary: '#a1a1aa' },
          error: { main: '#ef4444' },
          success: { main: '#22c55e' },
          info: { main: '#3b82f6' },
          divider: 'rgba(139, 92, 246, 0.12)',
        }
      : {
          primary: { main: '#7c3aed', light: '#8b5cf6', dark: '#6d28d9' },
          secondary: { main: '#ec4899', light: '#f472b6', dark: '#db2777' },
          background: { default: '#f8f9fc', paper: '#ffffff' },
          text: { primary: '#1a1a2e', secondary: '#64748b' },
          error: { main: '#ef4444' },
          success: { main: '#16a34a' },
          info: { main: '#2563eb' },
          divider: 'rgba(124, 58, 237, 0.1)',
        }),
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h3: { fontWeight: 800, letterSpacing: '-0.02em' },
    h4: { fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 400, lineHeight: 1.6 },
    body1: { lineHeight: 1.6 },
    body2: { lineHeight: 1.5 },
    button: { fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: mode === 'dark' ? '#0a0a0f' : '#f8f9fc',
          transition: 'background 0.3s ease, color 0.3s ease',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 12,
          fontWeight: 600,
          padding: '10px 24px',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        contained: {
          background: mode === 'dark'
            ? 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
            : 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
          boxShadow: mode === 'dark'
            ? '0 4px 14px rgba(139, 92, 246, 0.4)'
            : '0 4px 14px rgba(124, 58, 237, 0.3)',
          '&:hover': {
            background: mode === 'dark'
              ? 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)'
              : 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            boxShadow: mode === 'dark'
              ? '0 6px 20px rgba(139, 92, 246, 0.5)'
              : '0 6px 20px rgba(124, 58, 237, 0.4)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          borderColor: mode === 'dark' ? 'rgba(139, 92, 246, 0.4)' : 'rgba(124, 58, 237, 0.3)',
          color: mode === 'dark' ? '#a78bfa' : '#7c3aed',
          '&:hover': {
            borderColor: mode === 'dark' ? '#8b5cf6' : '#7c3aed',
            background: mode === 'dark' ? 'rgba(139, 92, 246, 0.08)' : 'rgba(124, 58, 237, 0.06)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundImage: 'none',
          background: mode === 'dark' ? 'rgba(19, 19, 26, 0.8)' : '#ffffff',
          backdropFilter: mode === 'dark' ? 'blur(20px)' : 'none',
          border: mode === 'dark' ? '1px solid rgba(139, 92, 246, 0.1)' : '1px solid #e2e8f0',
          transition: 'all 0.3s ease',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundImage: 'none',
          background: mode === 'dark' ? 'rgba(19, 19, 26, 0.6)' : '#ffffff',
          backdropFilter: mode === 'dark' ? 'blur(20px)' : 'none',
          border: mode === 'dark' ? '1px solid rgba(139, 92, 246, 0.1)' : '1px solid #e2e8f0',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            background: mode === 'dark' ? 'rgba(19, 19, 26, 0.6)' : '#f8f9fc',
            '& fieldset': {
              borderColor: mode === 'dark' ? 'rgba(139, 92, 246, 0.15)' : '#e2e8f0',
              transition: 'border-color 0.2s',
            },
            '&:hover fieldset': {
              borderColor: mode === 'dark' ? 'rgba(139, 92, 246, 0.4)' : '#7c3aed',
            },
            '&.Mui-focused fieldset': {
              borderColor: mode === 'dark' ? '#8b5cf6' : '#7c3aed',
              borderWidth: 2,
            },
          },
          '& .MuiInputLabel-root': {
            color: mode === 'dark' ? '#71717a' : '#94a3b8',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: mode === 'dark' ? '#8b5cf6' : '#7c3aed',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: mode === 'dark' ? '#1a1a24' : '#ffffff',
          border: mode === 'dark' ? '1px solid rgba(139, 92, 246, 0.15)' : '1px solid #e2e8f0',
          borderRadius: 20,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: mode === 'dark' ? 'rgba(10, 10, 15, 0.8)' : 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: mode === 'dark' ? '1px solid rgba(139, 92, 246, 0.1)' : '1px solid #e2e8f0',
          boxShadow: 'none',
        },
      },
    },
  },
});

export const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem('themeMode');
    return saved || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('themeMode', mode);
  }, [mode]);

  const toggleTheme = () => {
    setMode(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      {children(theme)}
    </ThemeContext.Provider>
  );
};

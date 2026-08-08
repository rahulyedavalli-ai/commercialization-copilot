import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#155b55', dark: '#0c3e3a', light: '#d9eee9' },
    secondary: { main: '#c2642a' },
    background: { default: '#f4f1e9', paper: '#fffdf8' },
    text: { primary: '#182824', secondary: '#60706a' },
  },
  typography: {
    fontFamily: 'Inter, Aptos, Segoe UI, sans-serif',
    h1: {
      fontFamily: 'Georgia, Cambria, serif',
      fontWeight: 500,
      letterSpacing: '-0.045em',
    },
    h2: {
      fontFamily: 'Georgia, Cambria, serif',
      fontWeight: 500,
      letterSpacing: '-0.035em',
    },
    h3: { fontFamily: 'Georgia, Cambria, serif', fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { styleOverrides: { root: { boxShadow: 'none', paddingInline: 20 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 700 } } },
  },
});

import { createTheme } from '@mui/material/styles';

const muiTheme = createTheme({
  palette: {
    primary: {
      main: '#57952D',
      light: '#79B83B',
      dark: '#3E6E1E',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#A6D957',
      contrastText: '#263238',
    },
    text: {
      primary: '#263238',
      secondary: '#64748B',
    },
    background: {
      default: '#FFFFFF',
      paper: '#FFFFFF',
    },
    divider: '#E5E7EB',
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    h1: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: '#FFFFFF',
          '& fieldset': {
            borderColor: '#E5E7EB',
          },
          '&:hover fieldset': {
            borderColor: '#79B83B',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#57952D',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
  },
});

export default muiTheme;

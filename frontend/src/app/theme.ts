import { alpha, createTheme } from '@mui/material/styles';

const VIOLET = '#32184F';
const NIGHT_BLUE = '#0E0B40';
const LILAC = '#B794F6';
const EDGE = '#EDE7F6';

/** Fine grey noise, as in the brand image. */
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.4'/><feColorMatrix type='saturate' values='0'/></filter><rect width='160' height='160' filter='url(#n)' opacity='.12'/></svg>",
)}")`;

/** Header background: black, a light diagonal edge, then violet to night blue. */
export const brandBackground = `${GRAIN}, linear-gradient(50deg, #000 45%, ${EDGE} calc(45% + 1px), ${VIOLET} calc(45% + 5px), ${NIGHT_BLUE})`;

/**
 * The brand violets are too dark for text or buttons on black, so actions use a lighter violet
 * of the same family. Every text colour has a contrast of at least 4.5:1 on its surface.
 */
export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: LILAC, contrastText: '#1A0B2E' },
    success: { main: '#7FD8A4' },
    warning: { main: '#F2C46D' },
    error: { main: '#FF9A9A' },
    background: { default: '#000000', paper: '#150C24' },
    text: { primary: '#F4F0FA', secondary: '#B9AECB' },
    divider: alpha(LILAC, 0.2),
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'Roboto, system-ui, sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 700 },
    h2: { fontSize: '1.125rem', fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
  },
});

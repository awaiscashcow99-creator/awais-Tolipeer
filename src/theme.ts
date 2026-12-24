import { Platform } from 'react-native';

// Warm editorial theme matched to the Canva portfolio:
// cream paper, charcoal ink, mustard + burnt-orange accents,
// serif italic headings and typewriter "timecode" labels.
export const colors = {
  bg: '#F4EBDC',
  surface: '#FBF6EC',
  surfaceHigh: '#EFE3CD',
  border: '#E2D3BA',
  text: '#2B2622',
  muted: '#76695C',
  faint: '#A8998A',
  accent: '#C4502E', // burnt orange (Contact page)
  accentSoft: '#F3DCCF',
  mustard: '#E2A84A', // Experience page
  ink: '#3A3532', // dark title blocks
  success: '#4E7A3A',
};

export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, "Times New Roman", serif' }),
  mono: Platform.select({ ios: 'Courier', android: 'monospace', default: '"Courier New", Courier, monospace' }),
};

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 };
export const radius = { sm: 10, md: 16, lg: 24, pill: 999 };

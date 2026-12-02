import { BASE_THEME_ANIMATIONS, BASE_THEME_ASSETS } from './theme-assets';
import { WeddingTheme } from './theme.types';

export const TEMPLATE_STARTER_A: WeddingTheme = {
  name: 'starter-a',
  displayName: 'Starter A',
  palette: {
    primary: '#D08B9A',
    primaryDark: '#A86C7C',
    primarySoft: '#E7B3C0',
    primaryLight: '#F8E4E8',
    coupleSeparatorText: '#C56E84',
    cardHeading: '#B76A80',
    accent: '#D08B9A',
    heading: '#C56E84',
    text: '#4E3B40',
    surface: '#FFFFFF',
    surfaceAlt: '#F8EEF1',
    muted: '#8D7478',
    overlay: 'rgba(176, 104, 122, 0.55)',
    success: '#C56E84',
    info: '#A86C7C',
    border: '#E8D0D6',
  },
  assets: BASE_THEME_ASSETS,
  animations: BASE_THEME_ANIMATIONS,
};

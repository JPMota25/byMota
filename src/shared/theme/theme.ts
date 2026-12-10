import { createTheme } from '@mui/material/styles'

/**
 * Palette and default component behavior.
 * Visual styling lives in Tailwind classes (see tailwind.css);
 * this file only holds colors, typography and defaultProps.
 *
 * "Graphite and amber": warm neutrals and a single accent.
 * Every text/background pair meets WCAG AA (4.5:1) in both schemes.
 */
export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    dark: {
      palette: {
        primary: { main: '#e0a458', contrastText: '#14120f' },
        secondary: { main: '#a39a8e' },
        success: { main: '#8cbf72' },
        warning: { main: '#e58a5c' },
        background: { default: '#14120f', paper: '#1c1a16' },
        divider: 'rgba(237, 232, 225, 0.09)',
        text: { primary: '#ede8e1', secondary: '#a39a8e' },
      },
    },
    light: {
      palette: {
        primary: { main: '#8f520c', contrastText: '#fdfcf9' },
        secondary: { main: '#5e574d' },
        success: { main: '#336b22' },
        warning: { main: '#b4471c' },
        background: { default: '#f5f2ec', paper: '#fdfcf9' },
        divider: 'rgba(28, 25, 21, 0.10)',
        text: { primary: '#1c1915', secondary: '#5e574d' },
      },
    },
  },
  typography: {
    fontFamily: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    // Text, links and buttons come unstyled: Tailwind classes own their look.
    // `inherit` keeps Typography from applying a type scale; pass `component` for the tag.
    MuiTypography: { defaultProps: { variant: 'inherit' } },
    MuiLink: { defaultProps: { underline: 'none', color: 'inherit' } },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiAppBar: { defaultProps: { elevation: 0, color: 'inherit' } },
    MuiChip: { defaultProps: { size: 'small' } },
  },
})

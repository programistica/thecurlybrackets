"use client";

import { createTheme, responsiveFontSizes } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    brand: {
      offWhite: string;
      bone: string;
      taupe: string;
      charcoal: string;
      espresso: string;
    };
  }
  interface PaletteOptions {
    brand?: {
      offWhite?: string;
      bone?: string;
      taupe?: string;
      charcoal?: string;
      espresso?: string;
    };
  }
}

const COLORS = {
  offWhite: "#F2EEE6",
  bone: "#E4DDD0",
  taupe: "#B8ADA0",
  charcoal: "#2E2623",
  espresso: "#4A3D37",
};

let theme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: COLORS.offWhite,
      paper: COLORS.bone,
    },
    text: {
      primary: COLORS.charcoal,
      secondary: COLORS.espresso,
    },
    primary: {
      main: COLORS.charcoal,
      contrastText: COLORS.offWhite,
    },
    secondary: {
      main: COLORS.taupe,
      contrastText: COLORS.charcoal,
    },
    divider: COLORS.taupe,
    brand: { ...COLORS },
  },

  typography: {
    fontFamily: "'Barlow', 'Helvetica Neue', Arial, sans-serif",
    h1: {
      fontFamily: "'Bebas Neue', 'Barlow Condensed', Impact, sans-serif",
      fontWeight: 400,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
    },
    h2: {
      fontFamily: "'Bebas Neue', 'Barlow Condensed', Impact, sans-serif",
      fontWeight: 400,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
    },
    h3: {
      fontFamily: "'Bebas Neue', 'Barlow Condensed', Impact, sans-serif",
      fontWeight: 400,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
    },
    h4: {
      fontFamily: "'Barlow Condensed', 'Barlow', sans-serif",
      fontWeight: 700,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
    },
    h5: {
      fontFamily: "'Barlow Condensed', 'Barlow', sans-serif",
      fontWeight: 700,
      letterSpacing: "0.03em",
      textTransform: "uppercase",
    },
    h6: {
      fontFamily: "'Barlow Condensed', 'Barlow', sans-serif",
      fontWeight: 700,
      letterSpacing: "0.03em",
      textTransform: "uppercase",
    },
    body1: {
      fontFamily: "'Barlow', 'Helvetica Neue', Arial, sans-serif",
      fontSize: "1rem",
      lineHeight: 1.7,
      letterSpacing: "0.01em",
    },
    body2: {
      fontFamily: "'Barlow', 'Helvetica Neue', Arial, sans-serif",
      fontSize: "0.875rem",
      lineHeight: 1.6,
      letterSpacing: "0.01em",
    },
    overline: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 600,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      fontSize: "0.7rem",
    },
    caption: {
      fontFamily: "'Barlow', sans-serif",
      letterSpacing: "0.02em",
      color: COLORS.taupe,
    },
    button: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 700,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
    },
  },

  shape: { borderRadius: 0 },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "*, *::before, *::after": { boxSizing: "border-box" },
        html: { scrollBehavior: "smooth" },
        body: {
          backgroundColor: COLORS.offWhite,
          overflowX: "hidden",
        },
        "::selection": {
          backgroundColor: COLORS.espresso,
          color: COLORS.offWhite,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          paddingTop: "10px",
          paddingBottom: "10px",
          paddingLeft: "28px",
          paddingRight: "28px",
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            backgroundColor: COLORS.charcoal,
            color: COLORS.offWhite,
            "&:hover": {
              backgroundColor: COLORS.espresso,
            },
          },
        },
        {
          props: { variant: "outlined", color: "primary" },
          style: {
            borderColor: COLORS.charcoal,
            color: COLORS.charcoal,
            borderWidth: "2px",
            "&:hover": {
              borderWidth: "2px",
              backgroundColor: "rgba(46,38,35,0.06)",
            },
          },
        },
      ],
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: COLORS.taupe,
          opacity: 0.5,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: COLORS.bone,
          border: `1px solid ${COLORS.taupe}`,
          boxShadow: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: COLORS.charcoal,
          color: COLORS.offWhite,
          boxShadow: "none",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          color: COLORS.charcoal,
          "&:hover": { backgroundColor: "rgba(46,38,35,0.08)" },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          fontFamily: "'Barlow Condensed', sans-serif",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontWeight: 700,
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme, { factor: 2 });

export default theme;

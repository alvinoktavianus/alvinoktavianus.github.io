"use client";

import type { CSSProperties } from "react";
import { createTheme, responsiveFontSizes } from "@mui/material/styles";
import type { Shadows } from "@mui/material/styles";
import { motion } from "./motion";

// Extra design tokens: bg-100, line-100/200/300 and accent-500 from the design system.
declare module "@mui/material/styles" {
  interface TypographyVariants {
    display: CSSProperties;
    code: CSSProperties;
  }
  interface TypographyVariantsOptions {
    display?: CSSProperties;
    code?: CSSProperties;
  }
  interface Palette {
    bg100: string;
    line100: string;
    line200: string;
    line300: string;
    accent500: string;
  }
  interface PaletteOptions {
    bg100?: string;
    line100?: string;
    line200?: string;
    line300?: string;
    accent500?: string;
  }
}
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    display: true;
    code: true;
  }
}

const sans = '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif';
const mono = '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

export const theme = responsiveFontSizes(
  createTheme({
    cssVariables: { colorSchemeSelector: "data-theme" },
    colorSchemes: {
      light: {
        palette: {
          primary: { main: "#B8321C", dark: "#962614", light: "#E5482D", contrastText: "#FFFFFF" },
          secondary: { main: "#111113", contrastText: "#FAFAFA" },
          error: { main: "#9F1239" },
          warning: { main: "#8A5A00" },
          success: { main: "#157030" },
          info: { main: "#3F3F46" },
          background: { default: "#FAFAFA", paper: "#FAFAFA" },
          text: { primary: "#111113", secondary: "#3F3F46", disabled: "#62626B" },
          divider: "#E1E1E4",
          bg100: "#F2F2F3",
          line100: "#E1E1E4",
          line200: "#C9C9CE",
          line300: "#85858E",
          accent500: "#E5482D",
        },
      },
      dark: {
        palette: {
          primary: { main: "#FF6A4D", dark: "#F0583B", light: "#FF8A73", contrastText: "#0F1012" },
          secondary: { main: "#EDEDEF", contrastText: "#0F1012" },
          error: { main: "#FF8FA3" },
          warning: { main: "#F5B83D" },
          success: { main: "#4CC38A" },
          info: { main: "#B4B4BC" },
          background: { default: "#0F1012", paper: "#17181B" },
          text: { primary: "#EDEDEF", secondary: "#B4B4BC", disabled: "#8B8B94" },
          divider: "#2A2B30",
          bg100: "#17181B",
          line100: "#2A2B30",
          line200: "#3A3B41",
          line300: "#6E6E78",
          accent500: "#F0583B",
        },
      },
    },
    shape: { borderRadius: 4 },
    spacing: 8,
    typography: {
      fontFamily: sans,
      fontSize: 15,
      htmlFontSize: 16,
      fontWeightRegular: 400,
      fontWeightMedium: 500,
      fontWeightBold: 600,
      display: { fontSize: "4rem", lineHeight: 1, fontWeight: 600, letterSpacing: "-0.02em" },
      h1: { fontSize: "3.25rem", lineHeight: 56 / 52, fontWeight: 600, letterSpacing: "-0.02em" },
      h2: { fontSize: "2.625rem", lineHeight: 48 / 42, fontWeight: 600, letterSpacing: "-0.015em" },
      h3: { fontSize: "2.0625rem", lineHeight: 40 / 33, fontWeight: 600, letterSpacing: "-0.01em" },
      h4: { fontSize: "1.6875rem", lineHeight: 34 / 27, fontWeight: 600 },
      h5: { fontSize: "1.3125rem", lineHeight: 28 / 21, fontWeight: 600 },
      h6: { fontSize: "1.0625rem", lineHeight: 26 / 17, fontWeight: 600 },
      subtitle1: { fontSize: "1.1875rem", lineHeight: 28 / 19 },
      body1: { fontSize: "1.0625rem", lineHeight: 28 / 17 },
      body2: { fontSize: "0.9375rem", lineHeight: 24 / 15 },
      button: {
        fontSize: "0.9375rem",
        lineHeight: 20 / 15,
        fontWeight: 500,
        textTransform: "none",
        letterSpacing: "0.005em",
      },
      caption: {
        fontFamily: mono,
        fontSize: "0.75rem",
        lineHeight: 16 / 12,
        letterSpacing: "0.01em",
      },
      overline: {
        fontFamily: mono,
        fontSize: "0.75rem",
        lineHeight: 16 / 12,
        fontWeight: 500,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
      },
      code: { fontFamily: mono, fontSize: "0.9375rem", lineHeight: 24 / 15 },
    },
    // Flat by default; overlays set their own below.
    shadows: Array<string>(25).fill("none") as Shadows,
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            minHeight: 44,
            transition: `background-color ${motion}, border-color ${motion}`,
            "@media (prefers-reduced-motion: no-preference)": {
              "&:active": { transform: "translateY(1px)" },
            },
          },
        },
      },
      MuiCard: { defaultProps: { elevation: 0, variant: "outlined" } },
      MuiPaper: {
        styleOverrides: { outlined: ({ theme }) => ({ borderColor: theme.vars.palette.divider }) },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 8,
            boxShadow: "0 8px 24px rgba(17,17,19,0.12), 0 1px 2px rgba(17,17,19,0.08)",
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 8,
            boxShadow: "0 8px 24px rgba(17,17,19,0.12), 0 1px 2px rgba(17,17,19,0.08)",
          },
        },
      },
      MuiPopover: {
        styleOverrides: {
          paper: {
            borderRadius: 8,
            boxShadow: "0 8px 24px rgba(17,17,19,0.12), 0 1px 2px rgba(17,17,19,0.08)",
          },
        },
      },
      MuiChip: { styleOverrides: { root: { borderRadius: 2 } } },
      MuiContainer: {
        styleOverrides: { maxWidthLg: { "@media (min-width:1200px)": { maxWidth: 1120 } } },
      },
      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          body: { WebkitFontSmoothing: "antialiased" },
          ":focus-visible": {
            outline: `2px solid ${theme.vars.palette.primary.light}`,
            outlineOffset: 2,
          },
          // Decorative motion: opt in only without a reduced-motion preference, and only
          // on screen so print never catches content mid-reveal. Browsers without
          // scroll-driven animations show the final state.
          "@keyframes reveal": { from: { opacity: 0, translate: "0 16px" } },
          "@keyframes bar-grow": { from: { scale: "0 1" } },
          "@keyframes rise": { from: { opacity: 0, translate: "0 12px" } },
          "@keyframes icon-in": { from: { opacity: 0, rotate: "-45deg" } },
          "@media screen and (prefers-reduced-motion: no-preference)": {
            html: { scrollBehavior: "smooth" },
            // One-shot hero entrance, 400ms at most including the stagger delay.
            ".rise": {
              animation: "rise 280ms cubic-bezier(0.2, 0, 0, 1) backwards",
              animationDelay: "var(--rise-delay, 0ms)",
            },
            ".icon-swap": { animation: "icon-in 200ms cubic-bezier(0.2, 0, 0, 1)" },
            "@supports ((animation-timeline: view()) and (animation-range: entry))": {
              ".reveal": {
                animation: "reveal auto linear both",
                animationTimeline: "view()",
                animationRange: "entry 0% entry 60%",
              },
              ".bar-fill": {
                transformOrigin: "left",
                animation: "bar-grow auto linear both",
                animationTimeline: "view()",
                animationRange: "entry 0% cover 25%",
              },
            },
          },
          "@media (prefers-reduced-motion: reduce)": {
            "*, *::before, *::after": {
              transition: "none !important",
              animation: "none !important",
            },
          },
        }),
      },
    },
  }),
  { factor: 2 },
);

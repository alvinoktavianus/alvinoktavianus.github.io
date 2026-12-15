"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { useColorScheme } from "@mui/material/styles";
import DarkModeSharp from "@mui/icons-material/DarkModeSharp";
import LightModeSharp from "@mui/icons-material/LightModeSharp";
import { nav, site } from "@/content";
import { motion } from "@/motion";

function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();
  const resolved = mode === "system" ? systemMode : mode;
  const label =
    resolved === "dark"
      ? "Switch to light theme"
      : resolved === "light"
        ? "Switch to dark theme"
        : "Switch theme";

  return (
    <ButtonBase
      onClick={() => setMode(resolved === "dark" ? "light" : "dark")}
      aria-label={label}
      sx={(theme) => ({
        width: 44,
        height: 44,
        border: 1,
        borderColor: "line100",
        borderRadius: 1,
        color: "text.secondary",
        transition: `color ${motion}, border-color ${motion}`,
        "&:hover": { color: "text.primary", borderColor: "line300" },
        // Both icons are always rendered; CSS picks one, so there is no hydration mismatch.
        "& .icon-sun": { display: "none" },
        "& .icon-moon": { display: "block" },
        ...theme.applyStyles("dark", {
          "& .icon-sun": { display: "block" },
          "& .icon-moon": { display: "none" },
        }),
      })}
    >
      <LightModeSharp className="icon-sun icon-swap" aria-hidden="true" />
      <DarkModeSharp className="icon-moon icon-swap" aria-hidden="true" />
    </ButtonBase>
  );
}

const linkSx = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: 44,
  color: "text.secondary",
  fontSize: 15,
  // Underline grows from the left on hover and keyboard focus.
  backgroundImage: "linear-gradient(currentColor, currentColor)",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "0 calc(100% - 8px)",
  backgroundSize: "0 1px",
  transition: `color ${motion}, background-size ${motion}`,
  "&:hover, &:focus-visible": { color: "text.primary", backgroundSize: "100% 1px" },
} as const;

export function Header() {
  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px 32px",
        py: "18px",
        borderBottom: 1,
        borderColor: "line100",
      }}
    >
      <Link
        href="#top"
        underline="none"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          minHeight: 44,
          color: "text.primary",
        }}
      >
        <Typography
          component="span"
          variant="code"
          aria-hidden="true"
          sx={{
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "primary.main",
            color: "primary.contrastText",
            fontWeight: 500,
            fontSize: 13,
            lineHeight: 1,
          }}
        >
          {site.monogram}
        </Typography>
        <Typography
          component="span"
          sx={{ fontWeight: 600, fontSize: 17, letterSpacing: "-0.02em" }}
        >
          {site.name}
        </Typography>
      </Link>
      <Box
        component="nav"
        aria-label="Sections"
        sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 24px" }}
      >
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            underline="none"
            sx={{
              ...linkSx,
              // Phone layout: only Contact and the theme toggle.
              display: item.href === "#contact" ? "inline-flex" : { xs: "none", sm: "inline-flex" },
            }}
          >
            {item.label}
          </Link>
        ))}
        <ThemeToggle />
      </Box>
    </Box>
  );
}

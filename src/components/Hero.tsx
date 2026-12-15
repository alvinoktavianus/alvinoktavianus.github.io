import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { hero } from "@/content";
import { motion } from "@/motion";
import { NumbersPanel } from "./NumbersPanel";

export function Hero() {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: "48px 64px",
        alignItems: "flex-end",
        pt: "clamp(48px, 9vw, 112px)",
        pb: "clamp(48px, 7vw, 96px)",
      }}
    >
      <Box
        sx={{ flex: "1 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}
      >
        <Typography
          component="h1"
          variant="inherit"
          className="rise"
          sx={{
            fontSize: "clamp(36px, 5.2vw, 64px)",
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            fontWeight: 600,
            maxWidth: "17ch",
          }}
        >
          {hero.headline}
        </Typography>
        <Typography
          className="rise"
          sx={{ color: "text.secondary", maxWidth: "58ch", "--rise-delay": "60ms" }}
        >
          {hero.subline}
        </Typography>
        <Box
          className="rise"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "12px 28px",
            pt: 1,
            "--rise-delay": "120ms",
          }}
        >
          <Button
            href="#contact"
            variant="contained"
            sx={{
              px: "20px",
              bgcolor: "text.primary",
              color: "background.default",
              "&:hover": { bgcolor: "text.secondary" },
            }}
          >
            {hero.primaryCta}
          </Button>
          <Link
            href="#work"
            underline="always"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              color: "text.primary",
              fontSize: 15,
              fontWeight: 500,
              textUnderlineOffset: "4px",
              textDecorationColor: "var(--mui-palette-line300)",
              transition: `text-decoration-color ${motion}`,
              "&:hover": { textDecorationColor: "currentColor" },
            }}
          >
            {hero.secondaryCta}
          </Link>
        </Box>
      </Box>
      <NumbersPanel />
    </Box>
  );
}

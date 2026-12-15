import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { results } from "@/content";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { People } from "@/components/People";
import { ResultCase } from "@/components/ResultCase";
import { h2Sx, sectionPadding } from "@/components/shared";

export default function Home() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Link
        href="#main"
        underline="none"
        sx={{
          position: "absolute",
          left: -9999,
          zIndex: 1,
          display: "inline-flex",
          alignItems: "center",
          minHeight: 44,
          px: 2,
          bgcolor: "text.primary",
          color: "background.default",
          "&:focus": { left: 16, top: 16 },
        }}
      >
        Skip to content
      </Link>
      <JsonLd />
      <Box sx={{ maxWidth: 1120, mx: "auto", px: "clamp(20px, 5vw, 48px)" }}>
        <Header />
        <Box component="main" id="main">
          <Hero />
          <Box
            component="section"
            id="work"
            aria-labelledby="work-h"
            sx={{ py: sectionPadding, borderTop: 1, borderColor: "line100" }}
          >
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: "8px 32px",
                pb: 2,
              }}
            >
              <Typography id="work-h" component="h2" variant="inherit" sx={h2Sx}>
                {results.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.disabled" }}>
                {results.note}
              </Typography>
            </Box>
            {results.items.map((item) => (
              <ResultCase key={item.id} item={item} />
            ))}
          </Box>
          <People />
          <Experience />
          <Contact />
        </Box>
        <Footer />
      </Box>
    </Box>
  );
}

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { experience } from "@/content";
import { bodyColSx, colSx, h2Sx, sectionPadding } from "./shared";

const subheadSx = { fontSize: 17, lineHeight: "26px", letterSpacing: 0, fontWeight: 600 } as const;

export function Experience() {
  return (
    <Box
      component="section"
      id="experience"
      aria-labelledby="exp-h"
      sx={{
        py: sectionPadding,
        borderTop: 1,
        borderColor: "line100",
        display: "flex",
        flexWrap: "wrap",
        gap: "24px 48px",
      }}
    >
      <Box sx={colSx}>
        <Typography id="exp-h" component="h2" variant="inherit" sx={h2Sx}>
          {experience.title}
        </Typography>
      </Box>
      <Box
        className="reveal"
        sx={{ ...bodyColSx, display: "flex", flexDirection: "column", gap: 5 }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: "4px 24px",
              pb: "12px",
            }}
          >
            <Typography
              component="h3"
              variant="inherit"
              sx={{ fontSize: 21, lineHeight: "28px", letterSpacing: 0, fontWeight: 600 }}
            >
              {experience.company}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.disabled" }}>
              {experience.companyMeta}
            </Typography>
          </Box>
          <Box component="ol" sx={{ m: 0, p: 0, listStyle: "none" }}>
            {experience.roles.map((role) => (
              <Box
                component="li"
                key={role.period}
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px 24px",
                  py: 2,
                  borderTop: 1,
                  borderColor: "line100",
                  "&:last-child": { borderBottom: 1 },
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ flex: "0 0 160px", lineHeight: "28px", color: "text.disabled" }}
                >
                  {role.period}
                </Typography>
                <Box sx={{ flex: "1 1 320px", minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600 }}>{role.title}</Typography>
                  <Typography sx={{ color: "text.secondary" }}>{role.text}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
        <Typography variant="body2" sx={{ color: "text.disabled", maxWidth: "62ch" }}>
          {experience.before}
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "32px 40px" }}>
          <Box sx={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography component="h3" variant="inherit" sx={subheadSx}>
              {experience.recognitionTitle}
            </Typography>
            <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", color: "text.secondary" }}>
              {experience.recognition.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </Box>
          </Box>
          <Box sx={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography component="h3" variant="inherit" sx={subheadSx}>
              {experience.toolsTitle}
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>{experience.tools}</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

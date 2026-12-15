import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { people } from "@/content";
import { RowList, bodyColSx, colSx, h2Sx, sectionPadding } from "./shared";

export function People() {
  return (
    <Box
      component="section"
      id="people"
      aria-labelledby="people-h"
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
        <Typography id="people-h" component="h2" variant="inherit" sx={h2Sx}>
          {people.title}
        </Typography>
      </Box>
      <Box
        className="reveal"
        sx={{ ...bodyColSx, display: "flex", flexDirection: "column", gap: 4 }}
      >
        <Typography variant="inherit" sx={{ fontSize: 21, lineHeight: "32px", maxWidth: "34em" }}>
          {people.lead}
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "24px 40px" }}>
          {people.stories.map((story) => (
            <Box
              key={story.tag}
              sx={{
                flex: "1 1 260px",
                pt: 2,
                borderTop: 1,
                borderColor: "line200",
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Typography variant="caption" sx={{ color: "text.disabled" }}>
                {story.tag}
              </Typography>
              <Typography sx={{ color: "text.secondary" }}>{story.text}</Typography>
            </Box>
          ))}
        </Box>
        <Typography sx={{ color: "text.secondary", maxWidth: "62ch" }}>{people.closing}</Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1, pt: 1 }}>
          <Typography
            component="h3"
            variant="inherit"
            sx={{ fontSize: 17, lineHeight: "26px", letterSpacing: 0, fontWeight: 600 }}
          >
            {people.howTitle}
          </Typography>
          <RowList items={people.how} termWidth={120} termStyle="label" />
        </Box>
      </Box>
    </Box>
  );
}

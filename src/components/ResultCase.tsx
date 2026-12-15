import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ResultItem } from "@/content";
import { CompareBars } from "./CompareBars";
import { RowList, bodyColSx, colSx } from "./shared";

export function ResultCase({ item }: { item: ResultItem }) {
  const { compares } = item;
  return (
    <Box
      component="article"
      className="reveal"
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: "16px 48px",
        py: 5,
        borderTop: 1,
        borderColor: "line100",
      }}
    >
      <Box sx={{ ...colSx, display: "flex", flexDirection: "column", gap: "4px" }}>
        <Typography variant="caption" sx={{ color: "text.primary", fontWeight: 500 }}>
          {item.org}
        </Typography>
        {item.stack && (
          <Typography variant="caption" sx={{ color: "text.disabled" }}>
            {item.stack}
          </Typography>
        )}
      </Box>
      <Box sx={{ ...bodyColSx, display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography
          component="h3"
          variant="inherit"
          sx={{
            fontSize: 21,
            lineHeight: "28px",
            letterSpacing: 0,
            fontWeight: 600,
            maxWidth: "40ch",
          }}
        >
          {item.title}
        </Typography>
        {item.intro && (
          <Typography sx={{ color: "text.secondary", maxWidth: "62ch" }}>{item.intro}</Typography>
        )}
        {item.rows && <RowList items={item.rows} termWidth={140} termStyle="bold" />}
        {compares && (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px 40px",
              pt: 1,
              maxWidth: compares.length === 1 ? 560 : undefined,
            }}
          >
            {compares.map((compare) => (
              <Box key={compare.title} sx={{ flex: "1 1 260px" }}>
                <CompareBars {...compare} />
              </Box>
            ))}
          </Box>
        )}
        {item.extra && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, pt: 2 }}>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {item.extra.title}
            </Typography>
            <RowList items={item.extra.rows} termWidth={56} termStyle="label" />
          </Box>
        )}
        {item.timeline && <RowList items={item.timeline} termWidth={88} termStyle="date" ordered />}
      </Box>
    </Box>
  );
}

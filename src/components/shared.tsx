import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export const sectionPadding = "clamp(48px, 7vw, 96px)";

export const h2Sx = {
  fontSize: "clamp(28px, 3.4vw, 42px)",
  lineHeight: 1.15,
  letterSpacing: "-0.015em",
  fontWeight: 600,
} as const;

export const colSx = { flex: "1 1 200px", maxWidth: 240 } as const;
export const bodyColSx = { flex: "3 1 420px", minWidth: 0 } as const;

export type RowItem = { term: string; text: string; emphasis?: boolean };

type RowListProps = {
  items: readonly RowItem[];
  termWidth: number;
  termStyle: "bold" | "label" | "date";
  ordered?: boolean;
};

const termSx = {
  bold: { fontSize: 15, lineHeight: "28px", fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  label: { pt: "6px", color: "text.disabled" },
  date: { lineHeight: "28px", color: "text.disabled" },
} as const;

// Hairline-separated rows: a short term on the left, a sentence on the right.
export function RowList({ items, termWidth, termStyle, ordered }: RowListProps) {
  return (
    <Box component={ordered ? "ol" : "ul"} sx={{ m: 0, p: 0, listStyle: "none", maxWidth: "62ch" }}>
      {items.map((item) => (
        <Box
          component="li"
          key={item.term}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: "4px 24px",
            py: "12px",
            borderTop: 1,
            borderColor: "line100",
            "&:last-child": { borderBottom: 1 },
          }}
        >
          <Typography
            component="span"
            variant={termStyle === "bold" ? "inherit" : "caption"}
            sx={{ flex: `0 0 ${termWidth}px`, ...termSx[termStyle] }}
          >
            {item.term}
          </Typography>
          <Typography
            component="span"
            sx={{
              flex: "1 1 280px",
              minWidth: 0,
              color: item.emphasis ? "text.primary" : "text.secondary",
            }}
          >
            {item.text}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

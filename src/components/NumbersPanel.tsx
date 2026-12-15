import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { numbers } from "@/content";

export function NumbersPanel() {
  return (
    <Box
      className="rise"
      sx={{
        "--rise-delay": "120ms",
        flex: "1 1 300px",
        minWidth: 0,
        maxWidth: 420,
        boxSizing: "border-box",
        pt: "20px",
        px: 3,
        pb: 1,
        bgcolor: "bg100",
        border: 1,
        borderColor: "line100",
        borderRadius: 1,
      }}
    >
      <Typography variant="caption" component="p" sx={{ m: 0, mb: 1, color: "text.disabled" }}>
        {numbers.title}
      </Typography>
      <Box component="dl" sx={{ m: 0 }}>
        {numbers.rows.map((row) => (
          <Box
            key={row.label}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 2,
              py: "14px",
              borderTop: 1,
              borderColor: "line100",
            }}
          >
            <Typography component="dt" variant="body2" sx={{ color: "text.secondary" }}>
              {row.label}
            </Typography>
            <Typography
              component="dd"
              variant="inherit"
              sx={{
                m: 0,
                fontSize: 21,
                lineHeight: "28px",
                fontWeight: 600,
                fontVariantNumeric: "tabular-nums",
                textAlign: "right",
                whiteSpace: "noWrap" in row ? "nowrap" : undefined,
              }}
            >
              {row.value}
              {"note" in row && (
                <Typography
                  component="span"
                  variant="caption"
                  sx={{ display: "block", pt: "4px", fontWeight: 400, color: "text.disabled" }}
                >
                  {row.note}
                </Typography>
              )}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

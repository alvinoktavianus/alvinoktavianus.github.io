import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Compare } from "@/content";

type RowProps = { label: string; value: string; percent: number; now?: boolean };

function BarRow({ label, value, percent, now }: RowProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <Typography variant="caption" sx={{ flex: "0 0 44px", color: "text.disabled" }}>
        {label}
      </Typography>
      <Box aria-hidden="true" sx={{ flex: "1 1 auto", height: 10 }}>
        <Box
          className={now ? "bar-fill" : undefined}
          sx={{ width: `${percent}%`, height: 10, bgcolor: now ? "accent500" : "line200" }}
        />
      </Box>
      <Typography
        variant="caption"
        sx={{
          flex: "0 0 56px",
          textAlign: "right",
          color: now ? "text.primary" : "text.secondary",
          fontWeight: now ? 500 : 400,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

// Bar widths are scaled from the numbers: "Before" fills the track, "Now" is its share of it.
export function CompareBars({ title, before, now, beforeLabel, nowLabel }: Compare) {
  const nowPercent = Math.round((now / before) * 1000) / 10;
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {title}
      </Typography>
      <BarRow label="Before" value={beforeLabel} percent={100} />
      <BarRow label="Now" value={nowLabel} percent={nowPercent} now />
    </Box>
  );
}

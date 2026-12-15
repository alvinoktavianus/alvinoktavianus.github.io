import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { footer } from "@/content";

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: "8px 24px",
        pt: 3,
        pb: 4,
        borderTop: 1,
        borderColor: "line100",
      }}
    >
      <Typography variant="caption" sx={{ color: "text.disabled" }}>
        {footer.left}
      </Typography>
      <Typography variant="caption" sx={{ color: "text.disabled" }}>
        {footer.right}
      </Typography>
    </Box>
  );
}

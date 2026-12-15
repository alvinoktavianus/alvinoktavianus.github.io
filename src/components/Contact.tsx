"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { contact, site } from "@/content";
import { h2Sx } from "./shared";

type CopyState = "idle" | "copied" | "failed";

// The address is joined in the browser so it never appears in the HTML source.
const address = () => [site.emailUser, site.emailDomain].join("@");

const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
} as const;
const outlineSx = {
  px: "20px",
  color: "text.primary",
  borderColor: "line300",
  "&:hover": { borderColor: "text.primary", bgcolor: "transparent" },
} as const;

export function Contact() {
  const [copy, setCopy] = useState<CopyState>("idle");
  const [shown, setShown] = useState("");

  const emailMe = () => {
    window.location.href = `mailto:${address()}`;
  };

  const copyEmail = async () => {
    const value = address();
    try {
      await navigator.clipboard.writeText(value);
      setCopy("copied");
    } catch {
      // Clipboard is blocked or missing: show the address so it can be copied by hand.
      setShown(value);
      setCopy("failed");
    }
  };

  return (
    <Box
      component="section"
      id="contact"
      className="reveal"
      aria-labelledby="contact-h"
      sx={{
        mt: "clamp(24px, 4vw, 48px)",
        mb: "clamp(48px, 7vw, 96px)",
        p: "clamp(28px, 5vw, 56px)",
        bgcolor: "bg100",
        border: 1,
        borderColor: "line100",
        borderRadius: 1,
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      <Typography
        id="contact-h"
        component="h2"
        variant="inherit"
        sx={{
          ...h2Sx,
          fontSize: "clamp(32px, 4.4vw, 52px)",
          lineHeight: 1.08,
          letterSpacing: "-0.02em",
        }}
      >
        {contact.title}
      </Typography>
      <Typography sx={{ color: "text.secondary", maxWidth: "52ch" }}>{contact.text}</Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        <Button variant="contained" color="primary" onClick={emailMe} sx={{ px: "20px" }}>
          {contact.emailMe}
        </Button>
        <Button variant="outlined" onClick={copyEmail} sx={outlineSx}>
          {copy === "copied" ? contact.copied : contact.copy}
        </Button>
        <Button variant="outlined" href={site.linkedin} sx={outlineSx}>
          {contact.linkedin}
        </Button>
      </Box>
      <Box role="status" aria-live="polite">
        {copy === "copied" && (
          <Box component="span" sx={visuallyHidden}>
            {contact.copied}
          </Box>
        )}
        {copy === "failed" && (
          <Typography variant="code" component="p" sx={{ m: 0, color: "text.primary" }}>
            {shown}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface SectionHeadingProps {
  bracket?: string;
  label: string;
  light?: boolean;
}

export default function SectionHeading({
  bracket = "{",
  label,
  light = false,
}: SectionHeadingProps) {
  const textColor = light ? "#F2EEE6" : "#2E2623";
  const accentColor = light ? "rgba(184,173,160,0.6)" : "#B8ADA0";

  return (
    <Box>
      <Typography
        aria-hidden
        sx={{
          fontFamily: "var(--font-heading)",
          fontSize: "3rem",
          lineHeight: 1,
          color: accentColor,
          mb: -1,
        }}
      >
        {bracket}
      </Typography>
      <Typography
        variant="h2"
        component="h2"
        sx={{
          fontFamily: "var(--font-heading)",
          fontSize: { xs: "2.8rem", md: "3.6rem" },
          color: textColor,
          lineHeight: 1,
          mb: 1,
        }}
      >
        {label}
      </Typography>
      <Box
        aria-hidden
        sx={{
          width: 40,
          height: 3,
          backgroundColor: accentColor,
          mt: 1,
        }}
      />
    </Box>
  );
}

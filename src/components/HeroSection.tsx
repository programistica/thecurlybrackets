"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

const handleScroll = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function HeroSection() {
  return (
    <Box
      id="hero"
      className="grain-overlay"
      sx={{
        minHeight: "100vh",
        backgroundColor: "#2E2623",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background pattern — large faded curly brackets */}
      <Typography
        aria-hidden
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "var(--font-heading)",
          fontSize: { xs: "60vw", md: "38vw" },
          color: "rgba(242,238,230,0.03)",
          letterSpacing: 0,
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        {"{ }"}
      </Typography>

      <Container
        maxWidth="lg"
        sx={{ textAlign: "center", py: { xs: 14, md: 10 }, zIndex: 1 }}
      >
        {/* Overline */}
        <Typography
          variant="overline"
          sx={{
            color: "#B8ADA0",
            display: "block",
            mb: 2,
            letterSpacing: "0.25em",
          }}
        >
          Est. Present
        </Typography>

        {/* Band name */}
        <Typography
          component="h1"
          sx={{
            fontFamily: "var(--font-heading)",
            fontSize: { xs: "14vw", sm: "10vw", md: "8vw", lg: "7rem" },
            lineHeight: 0.9,
            color: "#F2EEE6",
            mb: 2,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          The Curly
          <br />
          Brackets
        </Typography>

        {/* Bracket accent divider */}
        <Typography
          aria-hidden
          sx={{
            fontFamily: "var(--font-heading)",
            fontSize: { xs: "2rem", md: "2.8rem" },
            color: "#B8ADA0",
            letterSpacing: "0.4em",
            mb: 3,
          }}
        >
          {"{ — }"}
        </Typography>

        {/* Subtitle placeholder */}
        <Typography
          variant="body1"
          sx={{
            color: "#B8ADA0",
            maxWidth: 480,
            mx: "auto",
            mb: 5,
            fontFamily: "var(--font-body)",
            fontSize: "0.95rem",
            letterSpacing: "0.03em",
          }}
        >
          Four developers who traded Pull Requests for power chords — and kept
          both.
        </Typography>

        {/* CTAs */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ justifyContent: "center", alignItems: "center" }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={() => handleScroll("#music")}
            sx={{
              backgroundColor: "#F2EEE6",
              color: "#2E2623",
              fontFamily: "var(--font-sub)",
              fontWeight: 700,
              fontSize: "0.78rem",
              letterSpacing: "0.16em",
              px: 5,
              py: 1.5,
              "&:hover": { backgroundColor: "#E4DDD0" },
              minWidth: 160,
            }}
          >
            Listen
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => handleScroll("#shows")}
            sx={{
              borderColor: "#F2EEE6",
              borderWidth: "2px",
              color: "#F2EEE6",
              fontFamily: "var(--font-sub)",
              fontWeight: 700,
              fontSize: "0.78rem",
              letterSpacing: "0.16em",
              px: 5,
              py: 1.5,
              "&:hover": {
                borderWidth: "2px",
                borderColor: "#E4DDD0",
                backgroundColor: "rgba(242,238,230,0.08)",
              },
              minWidth: 160,
            }}
          >
            Shows
          </Button>
        </Stack>
      </Container>

      {/* Bottom fade */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 120,
          background: "linear-gradient(to bottom, transparent, #2E2623)",
          pointerEvents: "none",
        }}
      />
    </Box>
  );
}

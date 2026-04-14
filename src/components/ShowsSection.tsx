"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import SectionHeading from "./SectionHeading";

export default function ShowsSection() {
  return (
    <Box
      id="shows"
      className="grain-overlay"
      sx={{
        backgroundColor: "#2E2623",
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 4, md: 8 }}
          sx={{ alignItems: "flex-start" }}
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <SectionHeading label="Shows" light />
            <Typography
              variant="body2"
              sx={{
                color: "rgba(184,173,160,0.7)",
                mt: 3,
                maxWidth: 280,
                lineHeight: 1.7,
              }}
            >
              Dates and venues coming soon.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            {/* Empty state */}
            <Box
              sx={{
                borderTop: "2px solid rgba(184,173,160,0.3)",
                pt: 4,
                pb: 5,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <CalendarTodayOutlinedIcon
                sx={{ fontSize: "2.5rem", color: "rgba(184,173,160,0.35)" }}
              />
              <Typography
                variant="overline"
                sx={{
                  color: "rgba(184,173,160,0.5)",
                  letterSpacing: "0.2em",
                  display: "block",
                }}
              >
                Coming soon
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(184,173,160,0.4)",
                  maxWidth: 360,
                  fontStyle: "italic",
                  lineHeight: 1.7,
                }}
              >
                Show dates will be announced here. For booking, get in touch
                below.
              </Typography>
            </Box>

            {/* Placeholder rows (visually suggest the list format) */}
            {[1, 2].map((i) => (
              <Box
                key={i}
                sx={{
                  borderBottom: "1px solid rgba(184,173,160,0.12)",
                  py: 2,
                  display: "flex",
                  gap: 3,
                  alignItems: "center",
                  opacity: 0.18,
                }}
              >
                <Box sx={{ width: 64 }}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.8rem",
                      color: "#F2EEE6",
                      lineHeight: 1,
                    }}
                  >
                    —
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-sub)",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      letterSpacing: "0.1em",
                      color: "#F2EEE6",
                      textTransform: "uppercase",
                    }}
                  >
                    Venue placeholder
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#B8ADA0" }}>
                    City, Country
                  </Typography>
                </Box>
              </Box>
            ))}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

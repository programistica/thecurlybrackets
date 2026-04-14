"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Link from "@mui/material/Link";
import AlbumOutlinedIcon from "@mui/icons-material/AlbumOutlined";
import MusicVideoOutlinedIcon from "@mui/icons-material/MusicVideoOutlined";
import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import YouTubeIcon from "@mui/icons-material/YouTube";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import SectionHeading from "./SectionHeading";

const STREAMING_LINKS = [
  { label: "Spotify", icon: <HeadphonesOutlinedIcon /> },
  { label: "Apple Music", icon: <AlbumOutlinedIcon /> },
  { label: "Bandcamp", icon: <MusicVideoOutlinedIcon /> },
];

const SOCIAL_LINKS = [
  { label: "Instagram", icon: <InstagramIcon /> },
  { label: "Facebook", icon: <FacebookOutlinedIcon /> },
  { label: "YouTube", icon: <YouTubeIcon /> },
];

export default function Footer() {
  return (
    <Box
      id="contact"
      className="grain-overlay"
      sx={{
        backgroundColor: "#2E2623",
        pt: { xs: 8, md: 12 },
        pb: { xs: 5, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        {/* Top: Streaming + Social + Booking */}
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ mb: 6 }}>
          {/* Streaming */}
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#B8ADA0",
                letterSpacing: "0.22em",
                display: "block",
                mb: 2,
              }}
            >
              {"{"} Listen
            </Typography>
            <Stack spacing={1.5}>
              {STREAMING_LINKS.map((link) => (
                <Box
                  key={link.label}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    opacity: 0.55,
                    cursor: "default",
                  }}
                >
                  <Box sx={{ color: "#B8ADA0", display: "flex" }}>
                    {link.icon}
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#F2EEE6",
                      fontFamily: "var(--font-sub)",
                      fontWeight: 600,
                      fontSize: "0.8rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {link.label}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#B8ADA0", fontStyle: "italic", ml: "auto" }}
                  >
                    Coming soon
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>

          {/* Social */}
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#B8ADA0",
                letterSpacing: "0.22em",
                display: "block",
                mb: 2,
              }}
            >
              {"{"} Follow
            </Typography>
            <Stack direction="row" spacing={0.5}>
              {SOCIAL_LINKS.map((s) => (
                <IconButton
                  key={s.label}
                  aria-label={`${s.label} — coming soon`}
                  size="small"
                  disabled
                  sx={{
                    color: "rgba(242,238,230,0.2) !important",
                    borderRadius: 0,
                    cursor: "default",
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Stack>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                mt: 1.5,
                color: "rgba(184,173,160,0.4)",
                fontStyle: "italic",
              }}
            >
              Coming soon.
            </Typography>
          </Grid>

          {/* Booking */}
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#B8ADA0",
                letterSpacing: "0.22em",
                display: "block",
                mb: 2,
              }}
            >
              {"{"} Booking
            </Typography>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
              <EmailOutlinedIcon
                sx={{ color: "#B8ADA0", mt: "2px", fontSize: "1.1rem" }}
              />
              <Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#F2EEE6",
                    fontFamily: "var(--font-sub)",
                    fontWeight: 600,
                    fontSize: "0.8rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  Booking & Contact
                </Typography>
                <Link
                  href="mailto:contato@thecurlybrackets.com"
                  sx={{
                    color: "rgba(184,173,160,0.7)",
                    fontStyle: "italic",
                    fontSize: "0.8rem",
                    display: "block",
                    mt: 0.25,
                    "&:hover": { color: "#F2EEE6" },
                  }}
                >
                  contato@thecurlybrackets.com
                </Link>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "rgba(184,173,160,0.15)", mb: 4 }} />

        {/* Bottom bar */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 1,
          }}
        >
          <Typography
            sx={{
              fontFamily: "var(--font-heading)",
              fontSize: "1.4rem",
              color: "rgba(242,238,230,0.6)",
              letterSpacing: "0.06em",
            }}
          >
            {"{"}&nbsp;The Curly Brackets&nbsp;{"}"}
          </Typography>

          <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
            <Typography
              variant="caption"
              sx={{
                color: "rgba(184,173,160,0.35)",
                letterSpacing: "0.06em",
                fontStyle: "italic",
                display: "block",
              }}
            >
              &copy; {new Date().getFullYear()} The Curly Brackets. All rights
              reserved.
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "rgba(184,173,160,0.22)",
                letterSpacing: "0.06em",
                fontStyle: "italic",
                display: "block",
                mt: 0.25,
              }}
            >
              Theme &amp; site by{" "}
              <Link
                href="https://programistica.com.br"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "rgba(184,173,160,0.38)",
                  textDecoration: "underline",
                  "&:hover": { color: "rgba(184,173,160,0.65)" },
                }}
              >
                Programistica
              </Link>
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

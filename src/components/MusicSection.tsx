"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import SectionHeading from "./SectionHeading";

interface Track {
  index: string;
  title: string;
  artist: string;
}

const SET_LIST: Track[] = [
  { index: "01", title: "Black Sheep", artist: "Metric / Brie Larson" },
  { index: "02", title: "Make Me Wanna Die", artist: "The Pretty Reckless" },
  { index: "03", title: "When I Wake Up", artist: "The Pretty Reckless" },
  { index: "04", title: "Sonic Heroes", artist: "Crush 40" },
  { index: "05", title: "Tainted Love", artist: "Scorpions" },
];

function TrackRow({ track }: { track: Track }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        borderBottom: "1px solid rgba(184,173,160,0.35)",
        py: 2,
        px: 1,
        transition: "background-color 0.2s",
        "&:hover": { backgroundColor: "rgba(46,38,35,0.04)" },
      }}
    >
      <Typography
        sx={{
          fontFamily: "var(--font-sub)",
          fontWeight: 700,
          fontSize: "0.7rem",
          letterSpacing: "0.1em",
          color: "#B8ADA0",
          minWidth: 28,
        }}
      >
        {track.index}
      </Typography>

      <MusicNoteIcon
        sx={{ fontSize: "1rem", color: "#B8ADA0", flexShrink: 0 }}
      />

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          variant="body2"
          sx={{
            color: "#2E2623",
            fontFamily: "var(--font-sub)",
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            fontSize: "0.82rem",
            lineHeight: 1.2,
          }}
        >
          {track.title}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: "#B8ADA0",
            fontStyle: "italic",
            fontSize: "0.72rem",
          }}
        >
          {track.artist}
        </Typography>
      </Box>
    </Box>
  );
}

export default function MusicSection() {
  return (
    <Box
      id="music"
      className="grain-overlay"
      sx={{
        backgroundColor: "#F2EEE6",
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
            <SectionHeading label="Music" />
            <Typography
              variant="body2"
              sx={{ color: "#B8ADA0", mt: 3, maxWidth: 280, lineHeight: 1.7 }}
            >
              Our current set list. Originals coming soon.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ borderTop: "2px solid #2E2623" }}>
              {SET_LIST.map((t) => (
                <TrackRow key={t.index} track={t} />
              ))}
            </Box>

            <Box sx={{ mt: 3, px: 1 }}>
              <Typography
                variant="caption"
                sx={{ color: "#B8ADA0", fontStyle: "italic" }}
              >
                Streaming links — coming soon.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

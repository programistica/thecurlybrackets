"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import SectionHeading from "./SectionHeading";

const GALLERY_SLOTS = [
  { span: { xs: 12, sm: 8 }, aspectRatio: "16/9" },
  { span: { xs: 12, sm: 4 }, aspectRatio: "4/5" },
  { span: { xs: 12, sm: 4 }, aspectRatio: "4/5" },
  { span: { xs: 12, sm: 4 }, aspectRatio: "1/1" },
  { span: { xs: 12, sm: 4 }, aspectRatio: "1/1" },
];

function GallerySlot({ aspectRatio }: { aspectRatio: string }) {
  return (
    <Box
      sx={{
        aspectRatio,
        backgroundColor: "#E4DDD0",
        border: "1px solid rgba(184,173,160,0.5)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        position: "relative",
        overflow: "hidden",
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "300px 300px",
          pointerEvents: "none",
        },
      }}
    >
      <ImageOutlinedIcon
        sx={{ fontSize: "1.8rem", color: "#B8ADA0", opacity: 0.35 }}
      />
      <Typography
        variant="caption"
        sx={{
          color: "#B8ADA0",
          fontFamily: "var(--font-sub)",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontSize: "0.6rem",
          opacity: 0.7,
        }}
      >
        Coming soon
      </Typography>
    </Box>
  );
}

export default function GallerySection() {
  return (
    <Box
      id="gallery"
      className="grain-overlay"
      sx={{
        backgroundColor: "#F2EEE6",
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 5, md: 7 } }}>
          <SectionHeading label="Gallery" />
        </Box>

        <Grid container spacing={1.5}>
          {GALLERY_SLOTS.map((slot, i) => (
            <Grid key={i} size={slot.span}>
              <GallerySlot aspectRatio={slot.aspectRatio} />
            </Grid>
          ))}
        </Grid>

        <Typography
          variant="caption"
          sx={{
            display: "block",
            mt: 2,
            color: "#B8ADA0",
            fontStyle: "italic",
          }}
        >
          Photos coming soon.
        </Typography>
      </Container>
    </Box>
  );
}

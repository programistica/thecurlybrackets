import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import SectionHeading from "./SectionHeading";

export default function AboutSection() {
  return (
    <Box
      id="about"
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
          {/* Heading column */}
          <Grid size={{ xs: 12, md: 4 }}>
            <SectionHeading bracket="{" label="About" />
          </Grid>

          {/* Text column */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography
              variant="body1"
              sx={{
                color: "#4A3D37",
                mb: 3,
                maxWidth: 560,
                lineHeight: 1.8,
              }}
            >
              We are four software developers who met at the same workplace
              seven years ago and never stopped making noise together. The name
              was inevitable — curly brackets are where the logic lives, and so
              are we. Eve, Will, and Renato started it; Lucas — Eve&apos;s
              brother — joined later and locked in the low end. The band is the
              off-hours version of the same obsession: building things that
              actually work.
            </Typography>

            <Divider
              sx={{
                borderColor: "#B8ADA0",
                mb: 3,
                borderStyle: "dashed",
                opacity: 0.6,
                width: 64,
              }}
            />

            <Typography
              variant="body2"
              sx={{
                color: "#B8ADA0",
                letterSpacing: "0.04em",
                fontStyle: "italic",
              }}
            >
              Eve &nbsp;&bull;&nbsp; Lucas &nbsp;&bull;&nbsp; Will
              &nbsp;&bull;&nbsp; Renato
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

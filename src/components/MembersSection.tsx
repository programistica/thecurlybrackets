import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import SectionHeading from "./SectionHeading";

interface Member {
  name: string;
  role: string;
}

const MEMBERS: Member[] = [
  { name: "Eve", role: "Vocals" },
  { name: "Will", role: "Electric Guitar" },
  { name: "Renato", role: "Drums" },
  { name: "Lucas", role: "Bass & Vocals" },
];

function MemberCard({ member }: { member: Member }) {
  return (
    <Box
      sx={{
        borderTop: "2px solid #2E2623",
        pt: 2,
        pb: 2,
        position: "relative",
      }}
    >
      {/* Bracket accent */}
      <Typography
        aria-hidden
        sx={{
          fontFamily: "var(--font-heading)",
          fontSize: "1rem",
          color: "#B8ADA0",
          lineHeight: 1,
          mb: 0.5,
        }}
      >
        {"{"}
      </Typography>

      <Typography
        variant="h3"
        component="h3"
        sx={{
          fontFamily: "var(--font-heading)",
          fontSize: { xs: "2.6rem", md: "3rem" },
          color: "#2E2623",
          lineHeight: 1,
          mb: 0.5,
        }}
      >
        {member.name}
      </Typography>

      <Typography
        variant="overline"
        sx={{
          color: "#4A3D37",
          letterSpacing: "0.18em",
          fontSize: "0.68rem",
        }}
      >
        {member.role}
      </Typography>
    </Box>
  );
}

export default function MembersSection() {
  return (
    <Box
      id="members"
      className="grain-overlay"
      sx={{
        backgroundColor: "#E4DDD0",
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 5, md: 7 } }}>
          <SectionHeading label="Members" />
        </Box>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {MEMBERS.map((member) => (
            <Grid key={member.name} size={{ xs: 6, sm: 3, md: 3 }}>
              <MemberCard member={member} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

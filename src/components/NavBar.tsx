"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import useScrollTrigger from "@mui/material/useScrollTrigger";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Members", href: "#members" },
  { label: "Music", href: "#music" },
  { label: "Shows", href: "#shows" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 60,
  });

  const handleNav = (href: string) => {
    setDrawerOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: scrolled ? "#2E2623" : "transparent",
          transition: "background-color 0.3s ease",
          borderBottom: scrolled ? "1px solid rgba(184,173,160,0.2)" : "none",
          backdropFilter: scrolled ? "none" : "none",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 4 } }}>
          {/* Logo / Brand */}
          <Typography
            variant="h5"
            component="a"
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNav("#hero");
            }}
            sx={{
              fontFamily: "var(--font-heading)",
              color: "#F2EEE6",
              letterSpacing: "0.08em",
              textDecoration: "none",
              fontSize: { xs: "1.3rem", md: "1.6rem" },
            }}
          >
            {"{"}&nbsp;The Curly Brackets&nbsp;{"}"}
          </Typography>

          {/* Desktop links */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
            {NAV_LINKS.map((link) => (
              <Button
                key={link.label}
                onClick={() => handleNav(link.href)}
                sx={{
                  color: "#F2EEE6",
                  fontFamily: "var(--font-sub)",
                  fontWeight: 600,
                  fontSize: "0.7rem",
                  letterSpacing: "0.14em",
                  opacity: 0.85,
                  "&:hover": {
                    opacity: 1,
                    backgroundColor: "rgba(242,238,230,0.08)",
                  },
                  minWidth: "unset",
                  px: 1.5,
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          {/* Mobile hamburger */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" }, color: "#F2EEE6" }}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              backgroundColor: "#2E2623",
              width: 240,
              padding: 2,
            },
          },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: "#F2EEE6",
            fontFamily: "var(--font-heading)",
            letterSpacing: "0.08em",
            mb: 1,
          }}
        >
          {"{"} TCB {"}"}
        </Typography>
        <Divider sx={{ borderColor: "rgba(184,173,160,0.25)", mb: 1 }} />
        <List disablePadding>
          {NAV_LINKS.map((link) => (
            <ListItemButton
              key={link.label}
              onClick={() => handleNav(link.href)}
              sx={{
                px: 1,
                py: 0.75,
                "&:hover": { backgroundColor: "rgba(242,238,230,0.08)" },
              }}
            >
              <ListItemText
                primary={link.label}
                slotProps={{
                  primary: {
                    sx: {
                      color: "#F2EEE6",
                      fontFamily: "var(--font-sub)",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                    },
                  },
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}

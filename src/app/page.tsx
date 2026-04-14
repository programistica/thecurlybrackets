import Box from "@mui/material/Box";
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MembersSection from "@/components/MembersSection";
import MusicSection from "@/components/MusicSection";
import ShowsSection from "@/components/ShowsSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <Box component="main">
      <NavBar />
      <HeroSection />
      <AboutSection />
      <MembersSection />
      <MusicSection />
      <ShowsSection />
      <GallerySection />
      <Footer />
    </Box>
  );
}

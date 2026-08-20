import Hero from "../components/Hero";
import About from "../components/About";
import TechStack from "../components/TechStack";
import Journey from "../components/Journey";
import ProjectsSection from "../components/ProjectsSection";
import Certificates from "../components/Certificates";
import GitHubSection from "../components/GitHubSection";
import CVSection from "../components/CVSection";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ScrollTop from "../components/ScrollTop";
import LimaBuddy from "../components/LimaBuddy";

function Home() {
  return (
    <main>
      <Hero />

      <About />

      <TechStack />

      <Journey />

      <ProjectsSection />

      <Certificates />

      <GitHubSection />

      {/* CV / RESUME */}
      <CVSection />

      <Contact />

      <Footer />

      <ScrollTop />

      {/* LimaBuddy */}
      <LimaBuddy />
    </main>
  );
}

export default Home;
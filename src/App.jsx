import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Stars from "./components/Stars";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import ProjectDetails from "./pages/ProjectDetails";
import NotFound from "./pages/NotFound";
import FeedbackWall from "./components/FeedbackWall";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>

        {/* background effect */}
        <Stars />

        <Navbar />

        {/* ✅ ACCESSIBILITY FIX: main content wrapper */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<FeedbackWall />} />

            {/* fallback 404 page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* footer semantic fix */}
        <footer>
          <Footer />
        </footer>

      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
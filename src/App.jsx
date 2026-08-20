import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Background from "./components/Background";

import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";
import NotFound from "./pages/NotFound";

import heroImage from "./assets/profile.jpg";

function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2800);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash-screen">
      {/* Blur overlay */}
      <div className="splash-backdrop" />

      {/* Background */}
      <div className="splash-grid" />

      <div className="splash-orbit orbit-one" />
      <div className="splash-orbit orbit-two" />
      <div className="splash-orbit orbit-three" />

      <div className="splash-glow" />

      {/* Profile */}
      <div className="splash-profile">
        <div className="splash-ring ring-one" />
        <div className="splash-ring ring-two" />
        <div className="splash-ring ring-three" />

        <div className="splash-image-wrapper">
          <img
            src={heroImage}
            alt="Lima"
            className="splash-image"
          />
        </div>

        {/* Floating icons */}
        <div className="splash-icon icon-one">
          {"</>"}
        </div>

        <div className="splash-icon icon-two">
          {"{}"}
        </div>

        <div className="splash-icon icon-three">
          AI
        </div>

        <div className="splash-icon icon-four">
          ✦
        </div>
      </div>

      {/* Text */}
      <div className="splash-content">
        <div className="splash-small">
          PORTFOLIO
        </div>

        <h1>
          LIMA<span>.DEV</span>
        </h1>

        <p>
          Web & AI Developer
        </p>

        <div className="splash-loader">
          <span />
        </div>

        <small>
          Initializing experience...
        </small>
      </div>

      {/* Corners */}
      <div className="splash-corner corner-top-left" />
      <div className="splash-corner corner-top-right" />
      <div className="splash-corner corner-bottom-left" />
      <div className="splash-corner corner-bottom-right" />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* NORMAL PORTFOLIO */}
      <BrowserRouter>
        <Background />

        <Navbar />

        <main>
          <Routes>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/project/:id"
              element={<ProjectDetails />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />
          </Routes>
        </main>
      </BrowserRouter>

      {/* SPLASH OVERLAY */}
      {loading && (
        <SplashScreen
          onFinish={() => setLoading(false)}
        />
      )}
    </>
  );
}

export default App;
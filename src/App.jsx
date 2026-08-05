import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Background from "./components/Background";

import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>

      <Background />

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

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
  );
}

export default App;
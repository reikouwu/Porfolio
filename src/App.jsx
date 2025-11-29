import { useState } from "react";
import "./App.css";

import Navbar from "./Navbar";
import Home from "./Home";
import Projects from "./Projects";
import About from "./About";
import Contact from "./Contact";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app-root">
      <Navbar page={page} setPage={setPage} />

      <main className="page-container">
        <section className="page">
          {page === "home" && <Home />}
          {page === "projects" && <Projects />}
          {page === "about" && <About />}
          {page === "contact" && <Contact />}
        </section>
      </main>
    </div>
  );
}

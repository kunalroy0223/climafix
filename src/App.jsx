import React from "react";
import Hero from "./components/hero"; 
import Navbar from "./components/navbar";
import About from "./components/about";
import Summit from "./components/summit";
import Stakeholders from "./components/stakeholder";
import Initiatives from "./components/initiatives";
import CTA from "./components/cta";
import Footer from "./components/footer";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Summit />
      <Stakeholders />
      <Initiatives />
      <CTA />
      <Footer />
    </>
  );
}

export default App;

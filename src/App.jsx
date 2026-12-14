
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Properties from "./components/Properties";
import About from "./components/About";
// import About from "./components/About";
import Services from "./components/Services";
import Stats from "./components/Stats";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{
      backgroundColor: "#faf7f0",
      color: "#183c29",
      fontFamily: "Georgia, serif"
    }}>
      <Navbar />
      <Hero />
      <SearchBar />
      <Properties />
      <About />
      <Services />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;


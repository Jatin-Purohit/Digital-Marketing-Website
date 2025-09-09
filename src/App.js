"use client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import LetsTalkSection from "./components/Layout/LetsTalkSection";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Works from "./pages/Works";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  return (
    <Router>
      <div
        className="App  text-white min-h-screen overflow-x-hidden"
        style={{
          backgroundImage: `url("/images/Background Images/1.png")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          // height: "00vh",
        }}
      >
        <Header />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/works" element={<Works />} />
            <Route path="/about" element={<About />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
        <LetsTalkSection />
        <Footer />
      </div>
    </Router>
  );
}

export default App;

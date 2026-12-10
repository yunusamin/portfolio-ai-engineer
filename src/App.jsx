import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import TrustBlock from './components/TrustBlock';
import Skills from './components/Skills';
import About from './components/About';
import CtaBand from './components/CtaBand';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-root">
      {/* Accessibility: Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Global Navigation */}
      <Navbar />

      {/* Main Content Landmark */}
      <main id="main-content">
        <Hero />
        <Services />
        <Projects />
        <TrustBlock />
        <Skills />
        <About />
        <CtaBand />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

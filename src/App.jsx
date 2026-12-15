import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Footer from './components/Footer';

export default function App() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#0B0B0D] text-[#F4F4F0]">
        {/* Persistent 40px x 40px Architectural Grid */}
        <div
          aria-hidden="true"
          className="architectural-grid pointer-events-none fixed inset-0 z-0"
        />

        {/* Faint SVG Film-Grain Overlay */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 h-full w-full opacity-[0.025] mix-blend-overlay"
        >
          <filter id="film-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#film-grain)" />
        </svg>

        {!bootComplete && (
          <Preloader onComplete={() => setBootComplete(true)} />
        )}

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Hero ready={bootComplete} />
            <About />
            <Projects />
            <Skills />
            <Timeline />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

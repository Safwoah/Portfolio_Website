import React from 'react';
import Hero from './components/Hero';
import Research from './components/Research';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Background from './components/Background';
import Contact from './components/Contact';

const App: React.FC = () => (
  <>
    <a className="skip" href="#main">Skip to content</a>
    <Hero />
    <main id="main">
      <Research />
      <Projects />
      <Experience />
      <Background />
    </main>
    <Contact />
  </>
);

export default App;

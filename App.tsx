import React from 'react';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Passion from './components/Passion';
import Publications from './components/Publications';
import Contact from './components/Contact';

const App: React.FC = () => (
  <>
    <a className="skip" href="#about">Skip to content</a>
    <main>
      <About />
      <Skills />
      <Experience />
      <Passion />
      <Publications />
      <Contact />
    </main>
  </>
);

export default App;

import React from 'react';
import { EDUCATION, LINKS, PERSON, RECOGNITION } from '../constants';
import LossSurface from './LossSurface';

const SECTIONS = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Publications', '#publications'],
  ['Contact', '#contact'],
];

const About: React.FC = () => (
  <section id="about" className="about">
    <nav className="nav wrap" aria-label="Sections">
      <a className="nav-name" href="#about">{PERSON.name}</a>
      <div className="nav-links">
        {SECTIONS.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </div>
    </nav>

    <div className="wrap about-grid">
      <div>
        <p className="label">About me</p>
        <h1>{PERSON.title}</h1>
        {PERSON.about.map((text) => <p key={text}>{text}</p>)}
        <div className="actions">
          <a className="button" href="#contact">Send me a message</a>
          {LINKS.map((link) => (
            <a key={link.url} className="text-link" href={link.url}>{link.label}</a>
          ))}
        </div>
      </div>
      <LossSurface />
    </div>

    <div className="wrap facts">
      {EDUCATION.map((e) => (
        <div key={e.institution}>
          <h2>{e.institution}</h2>
          <p>{e.degree}</p>
          <p className="quiet">{e.period}<br />{e.details}</p>
        </div>
      ))}
      <div>
        <h2>Recognition</h2>
        {RECOGNITION.map((r) => <p key={r}>{r}</p>)}
      </div>
    </div>
  </section>
);

export default About;

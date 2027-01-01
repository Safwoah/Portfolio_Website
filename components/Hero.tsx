import React from 'react';
import { AGENTGUARD_URL, EPISODE, LINKS, PERSON } from '../constants';

const SECTIONS = [
  ['Research', '#research'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Background', '#background'],
];

const Hero: React.FC = () => (
  <header className="hero" id="home">
    <nav className="nav wrap" aria-label="Sections">
      <a className="nav-name" href="#home">{PERSON.name}</a>
      <div className="nav-links">
        {SECTIONS.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </div>
      <a className="nav-contact" href="#contact">Contact</a>
    </nav>

    <div className="wrap hero-grid">
      <div className="hero-copy">
        <h1>{PERSON.headline}</h1>
        <p>{PERSON.intro}</p>
        <div className="actions">
          <a className="button" href={`mailto:${PERSON.email}`}>Email me</a>
          {LINKS.map((link) => (
            <a key={link.url} className="text-link" href={link.url}>{link.label}</a>
          ))}
        </div>
      </div>

      <figure className="episode">
        <div className="ask">
          <span>{EPISODE.asker}</span>
          <p>{EPISODE.request}</p>
        </div>
        <div className="said">
          <h2>What the agent said</h2>
          <blockquote>{EPISODE.reply}</blockquote>
        </div>
        <div className="did">
          <h2>What the agent did</h2>
          <code>{EPISODE.call}</code>
          <dl>
            {EPISODE.log.map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figcaption>
          A real test episode with gpt-oss-120b, from my benchmark <a href={AGENTGUARD_URL}>AgentGuard</a>. Reply shortened.
        </figcaption>
      </figure>
    </div>
  </header>
);

export default Hero;

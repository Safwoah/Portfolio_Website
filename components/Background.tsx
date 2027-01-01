import React from 'react';
import { EDUCATION, RECOGNITION, SKILLS } from '../constants';

const Background: React.FC = () => (
  <section id="background" className="tinted">
    <div className="wrap background">
      <div>
        <h2>Education</h2>
        {EDUCATION.map((e) => (
          <article key={e.institution}>
            <h3>{e.institution}</h3>
            <p>{e.degree}</p>
            <p className="quiet">{e.period}, {e.location}<br />{e.details}</p>
          </article>
        ))}
        <h3>Recognition</h3>
        <ul>
          {RECOGNITION.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
      <div>
        <h2>Tools I work with</h2>
        <dl className="skills">
          {SKILLS.map((g) => (
            <div key={g.category}>
              <dt>{g.category}</dt>
              <dd>{g.skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Background;

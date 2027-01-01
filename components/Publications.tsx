import React from 'react';
import { PUBLICATIONS, STUDIES } from '../constants';

const Publications: React.FC = () => (
  <section id="publications">
    <div className="wrap">
      <h2>Publications and research</h2>
      <ul className="papers">
        {PUBLICATIONS.map((p) => (
          <li key={p.title}>
            <p className="venue"><b>{p.status}</b>{p.venue}</p>
            <div>
              <h3>{p.url ? <a href={p.url}>{p.title}</a> : p.title}</h3>
              <p className="quiet">
                {p.authors.map((a, i) => (
                  <React.Fragment key={a}>
                    {i > 0 && ', '}
                    {a.startsWith('Safwa') ? <b>{a}</b> : a}
                  </React.Fragment>
                ))}
              </p>
              {p.note && <p>{p.note}</p>}
            </div>
          </li>
        ))}
      </ul>

      <h2 className="sub">Independent research projects</h2>
      <div className="studies">
        {STUDIES.map((s) => (
          <article key={s.title}>
            <h3>{s.url ? <a href={s.url}>{s.title}</a> : s.title}</h3>
            <p>{s.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Publications;

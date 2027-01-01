import React from 'react';
import { EARLIER_ROLES, EXPERIENCE } from '../constants';

const Experience: React.FC = () => (
  <section id="experience">
    <div className="wrap">
      <h2>Experience</h2>
      {EXPERIENCE.map((job) => (
        <article className="job" key={job.company}>
          <div>
            <h3>{job.company}</h3>
            <p>{job.role}</p>
            <p className="quiet">{job.period}<br />{job.location}</p>
          </div>
          <ul>
            {job.description.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}
      <p className="quiet earlier">{EARLIER_ROLES}</p>
    </div>
  </section>
);

export default Experience;

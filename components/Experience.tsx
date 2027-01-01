import React from 'react';
import { EARLIER_ROLES, EXPERIENCE, PROJECTS } from '../constants';
import { Job } from '../types';

const Role: React.FC<{ job: Job; current?: boolean }> = ({ job, current }) => (
  <article className={current ? 'job current' : 'job'}>
    <div>
      {current && <p className="label">What I do now</p>}
      <h3>{job.company}</h3>
      <p>{job.role}</p>
      <p className="quiet">{job.period}<br />{job.location}</p>
    </div>
    <ul>
      {job.description.map((point) => <li key={point}>{point}</li>)}
    </ul>
  </article>
);

const Experience: React.FC = () => {
  const [now, ...past] = EXPERIENCE;
  return (
    <section id="experience">
      <div className="wrap">
        <h2>Work experience</h2>
        <Role job={now} current />
        {past.map((job) => <Role key={job.company} job={job} />)}
        <p className="quiet earlier">{EARLIER_ROLES}</p>

        <h2 className="sub">Some things I’ve built</h2>
        <div className="projects">
          {PROJECTS.map((p) => (
            <article key={p.title}>
              <h3>{p.url ? <a href={p.url}>{p.title}</a> : p.title}</h3>
              <p>{p.description}</p>
              <p className="quiet">{p.tech.join(', ')}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

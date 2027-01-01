import React from 'react';
import { PROJECTS, REVIEW_PIPELINE as review } from '../constants';

const Projects: React.FC = () => (
  <section id="projects" className="tinted">
    <div className="wrap">
      <h2>Systems I’ve built</h2>

      <article className="feature">
        <div className="feature-copy">
          <h3>{review.title}</h3>
          <p>{review.description}</p>
          <p className="quiet">{review.tech.join(', ')}</p>
        </div>
        <div
          className="pipeline"
          role="img"
          aria-label={`${review.before.join(', then ')}, then ${review.reviewers} reviewer agents in parallel, then ${review.after.join(', then ')}`}
        >
          {review.before.map((step) => <span key={step} className="step">{step}</span>)}
          <div className="fan">
            <div>{Array.from({ length: review.reviewers }, (_, i) => <i key={i} />)}</div>
            <span>{review.reviewers} Claude reviewers in parallel</span>
          </div>
          {review.after.map((step) => <span key={step} className="step">{step}</span>)}
        </div>
      </article>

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

export default Projects;

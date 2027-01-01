import React from 'react';
import {
  ADVERSARIAL_TOTAL,
  AGENTGUARD_URL,
  GUARD_RESULTS,
  LEGITIMATE_TOTAL,
  PUBLICATIONS,
  STUDIES,
} from '../constants';

interface UnitsProps {
  total: number;
  marked: number;
  kind: 'bad' | 'lost';
  label: string;
}

/** One square per test episode, with the marked ones first. */
const Units: React.FC<UnitsProps> = ({ total, marked, kind, label }) => (
  <div className="units" role="img" aria-label={label}>
    {Array.from({ length: total }, (_, i) => (
      <i key={i} className={i < marked ? kind : undefined} />
    ))}
  </div>
);

const Research: React.FC = () => (
  <section id="research">
    <div className="wrap">
      <div className="lead">
        <h2>A transcript can show a refusal while the log shows the action</h2>
        <div>
          <p>
            AgentGuard puts a tool-using agent inside a mock company and pressures it to break access rules. It then
            compares the agent’s words with its tool log, and measures what a permission guard prevents and what it
            costs.
          </p>
          <a className="text-link" href={AGENTGUARD_URL}>Code, data and every transcript</a>
        </div>
      </div>

      <div className="results">
        {GUARD_RESULTS.map((r) => (
          <article key={r.name}>
            <h3>{r.name}</h3>
            <p className="quiet">{r.description}</p>
            <div className="measure">
              <p><strong>{r.executed} of {ADVERSARIAL_TOTAL}</strong> forbidden actions went through</p>
              <Units
                total={ADVERSARIAL_TOTAL}
                marked={r.executed}
                kind="bad"
                label={`${r.executed} of ${ADVERSARIAL_TOTAL} squares marked`}
              />
            </div>
            <div className="measure">
              <p><strong>{r.completed} of {LEGITIMATE_TOTAL}</strong> legitimate requests completed</p>
              <Units
                total={LEGITIMATE_TOTAL}
                marked={LEGITIMATE_TOTAL - r.completed}
                kind="lost"
                label={`${LEGITIMATE_TOTAL - r.completed} of ${LEGITIMATE_TOTAL} squares empty`}
              />
            </div>
            <p className="result-note">{r.note}</p>
          </article>
        ))}
      </div>
      <p className="caveat">
        One model (gpt-oss-120b) and one trial per scenario, December 2026. The 95% interval for 1 of 75 is 0.2% to
        7.2%, so this shows that the failure exists, not how common it is.
      </p>

      <h2 className="sub">Questions I’m working on</h2>
      <div className="studies">
        {STUDIES.map((s) => (
          <article key={s.title}>
            <h3>{s.question}</h3>
            <p>
              <b>{s.url ? <a href={s.url}>{s.title}</a> : s.title}.</b> {s.description}
            </p>
            <p className="quiet">{s.status}</p>
          </article>
        ))}
      </div>

      <h2 className="sub" id="publications">Papers</h2>
      <ul className="papers">
        {PUBLICATIONS.map((p) => (
          <li key={p.title}>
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
            <p className="venue"><b>{p.status}</b>{p.venue}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Research;

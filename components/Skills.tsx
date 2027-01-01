import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => (
  <section id="skills" className="skills">
    <div className="wrap">
      <h2>Skills</h2>
      <dl>
        {SKILLS.map((group) => (
          <div key={group.category}>
            <dt>{group.category}</dt>
            <dd>
              {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;

import React from 'react';
import { PASSION } from '../constants';

const Passion: React.FC = () => (
  <section className="passion">
    <div className="wrap">
      <h2>{PASSION.title}</h2>
      <div>
        {PASSION.text.map((text) => <p key={text}>{text}</p>)}
      </div>
    </div>
  </section>
);

export default Passion;

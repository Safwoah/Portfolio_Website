import React from 'react';
import { LINKS, PERSON } from '../constants';

const Contact: React.FC = () => (
  <footer id="contact" className="contact">
    <div className="wrap">
      <h2>Working on trustworthy AI? I’d like to hear about it.</h2>
      <p>I’m open to research and machine learning engineering opportunities.</p>
      <a className="email" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
      <div className="contact-foot">
        <span>{PERSON.fullName}, {PERSON.location}</span>
        <span>
          {LINKS.map((link) => <a key={link.url} href={link.url}>{link.label}</a>)}
        </span>
      </div>
    </div>
  </footer>
);

export default Contact;

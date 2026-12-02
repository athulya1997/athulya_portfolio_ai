import React from 'react';

export default function Experience({ experiences }) {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <h2 className="section-heading">Experience</h2>
        <div className="experience-spacer" aria-hidden="true" />
        <div className="experience-list">
          {experiences.map((exp) => (
            <div className="experience-row" key={exp.id}>
              <h6 className="exp-period">{exp.period}</h6>
              <h4 className="exp-title">{exp.title}</h4>
              <h6 className="exp-org">{exp.organization}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

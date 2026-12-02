import React from 'react';
import AnimatedCounter from './AnimatedCounter';

export default function Skills({ skills, backgroundImage }) {
  return (
    <section
      className="skills-section"
      id="skills"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      <div className="container">
        <h2 className="section-heading">Skills</h2>
        <div className="skills-spacer" aria-hidden="true" />
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-pill-card" key={skill.id}>
              <div className="skill-icon-wrap">
                <img src={skill.icon} alt={skill.name} />
              </div>
              <div className="skill-percent">
                <AnimatedCounter value={`${skill.percentage}%`} />
              </div>
              <div className="skill-name">{skill.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

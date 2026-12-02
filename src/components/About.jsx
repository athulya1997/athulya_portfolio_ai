import React from 'react';
import AnimatedCounter from './AnimatedCounter';

export default function About({ profile, onOpenCv }) {
  return (
    <section
      className="about-section"
      id="about"
      style={{ backgroundImage: `url('${profile.aboutBg}')` }}
    >
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <div className="tagline-row">
              <span className="short-line" />
              <p className="ui-label tagline-text">{profile.aboutTagline}</p>
            </div>

            <h1 className="about-heading">{profile.aboutTitle}</h1>

            <h4 className="about-desc">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <br />}
                  {paragraph}
                </React.Fragment>
              ))}
            </h4>

            <div className="about-actions">
              <a
                href={profile.whatsappUrl || '#contact'}
                target="_blank"
                rel="noopener noreferrer"
                className="wp-btn wp-btn-primary btn-hire"
              >
                Hire Me!
              </a>
              <button type="button" onClick={onOpenCv} className="wp-btn btn-cv">
                <span>Download CV</span>
                <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: 13 }} />
              </button>
            </div>

            <div className="about-spacer" aria-hidden="true" />

            <div className="about-zigzag-wrap" aria-hidden="true">
              <svg viewBox="0 0 220 12" preserveAspectRatio="none">
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  points="0,10 10,2 20,10 30,2 40,10 50,2 60,10 70,2 80,10 90,2 100,10 110,2 120,10 130,2 140,10 150,2 160,10 170,2 180,10 190,2 200,10 210,2 220,10"
                />
              </svg>
            </div>

            <div className="about-stats">
              <div className="about-stat">
                <h1>
                  <AnimatedCounter value={profile.yearsExperience} />
                </h1>
                <h6>
                  YEARS OF
                  <br />
                  EXPERIENCE
                </h6>
              </div>
              <div className="about-stat">
                <h1>
                  <AnimatedCounter value={profile.clientsCountValue} />
                </h1>
                <h6>{profile.clientsCountLabel}</h6>
              </div>
              <div className="about-stat">
                <h1>
                  <AnimatedCounter value={profile.customBuildValue} />
                </h1>
                <h6>{profile.customBuildLabel}</h6>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="about-right-inner">
              <span className="about-code-badge" aria-hidden="true">
                <i className="fa-solid fa-code" />
              </span>
              <div className="about-portrait">
                <img
                  src={profile.aboutPortrait}
                  alt={profile.heroName}
                  className="mask-circle"
                />
              </div>
            </div>

            <div className="about-right-spacer" aria-hidden="true" />

            <div className="follow-bar">
              <p className="ui-label">CHECK &amp; FOLLOW ME</p>
              <div className="follow-line-wrap" aria-hidden="true">
                <div className="follow-line" />
              </div>
              <div className="social-circles end">
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle"
                    aria-label="LinkedIn"
                  >
                    <i className="fa-brands fa-linkedin" />
                  </a>
                )}
                {profile.whatsappUrl && (
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle"
                    aria-label="WhatsApp"
                  >
                    <i className="fa-brands fa-whatsapp" />
                  </a>
                )}
                <a
                  href={profile.behanceUrl || undefined}
                  target={profile.behanceUrl ? '_blank' : undefined}
                  rel={profile.behanceUrl ? 'noopener noreferrer' : undefined}
                  className="social-circle"
                  aria-label="Behance"
                >
                  <i className="fa-brands fa-behance" />
                </a>
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle"
                    aria-label="GitHub"
                  >
                    <i className="fa-brands fa-github" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import AnimatedCounter from './AnimatedCounter';

export default function Hero({ profile, serviceTags }) {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <h1>{profile.heroTitle}</h1>

            <div className="zigzag-divider" aria-hidden="true">
              <svg
                className="zigzag-divider-line"
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
              >
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  points="0,10 10,2 20,10 30,2 40,10 50,2 60,10 70,2 80,10 90,2 100,10 110,2 120,10 130,2 140,10 150,2 160,10 170,2 180,10 190,2 200,10 210,2 220,10"
                />
              </svg>
            </div>

            <div className="hero-counters">
              <div className="counter-block">
                <div className="counter-num">
                  <AnimatedCounter value={profile.yearsExperience} />
                </div>
                <div className="counter-label">YEARS OF EXPERIENCE</div>
              </div>
              <div className="counter-block">
                <div className="counter-num">
                  <AnimatedCounter value={profile.projectsDoneValue} />
                </div>
                <div className="counter-label">{profile.projectsDoneLabel}</div>
              </div>
            </div>
          </div>

          <div className="hero-center">
            <div className="hero-avatar-wrap mask-circle-cover">
              <img src={profile.heroAvatar} alt={profile.heroName} />
            </div>
          </div>

          <div className="hero-right">
            <span className="hero-react-icon" aria-hidden="true">
              <i className="fa-brands fa-react" />
            </span>
            <h4 className="hero-name">{profile.heroName}</h4>
            <h4 className="hero-bio">{profile.heroBio}</h4>
            <div className="social-circles center">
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
                  aria-label="Link"
                >
                  <i className="fa-solid fa-link" />
                </a>
              )}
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

        <div className="hero-spacer" aria-hidden="true" />

        <div
          className="hero-banner-card"
          style={{ backgroundImage: `url('${profile.bannerBg}')` }}
        >
          <div className="hero-banner-inner">
            <div className="service-pills">
              <span className="service-star-wrap">
                <span className="service-star-badge" aria-hidden="true">
                  <i className="fa-solid fa-star-of-life" />
                </span>
              </span>
              {serviceTags.map((tag) => (
                <span className="service-pill-wrap" key={tag.label}>
                  <a href="#projects" className={`service-pill pill-${tag.variant}`}>
                    {tag.label}
                  </a>
                </span>
              ))}
            </div>

            <div className="hire-contact-center">
              <p className="ui-label">*HIRE ME!</p>
              <ul className="hire-contact-list">
                <li>{profile.location}</li>
                <li>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
                </li>
              </ul>
            </div>

            <div className="hire-badge-col">
              <img
                src={profile.bannerFlowerImage}
                alt="Featured Project"
                className="mask-flower"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

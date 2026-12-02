import React from 'react';

export default function Contact({ profile }) {
  return (
    <section
      className="contact-section"
      id="contact"
      style={{ backgroundImage: `url('${profile.contactBg}')` }}
    >
      <div className="container">
        <div className="contact-grid">
          <div className="contact-left">
            <h5>{profile.contactTagline}</h5>
            <div className="connect-title-row">
              <div className="connect-line-wrap" aria-hidden="true">
                <div className="connect-line" />
              </div>
              <h1 className="connect-heading">{profile.contactHeading}</h1>
            </div>
            <div className="contact-spacer" aria-hidden="true" />
            <a
              href={profile.whatsappUrl || '#contact'}
              target="_blank"
              rel="noopener noreferrer"
              className="wp-btn wp-btn-light"
            >
              <span>Let&apos;s Talk</span>
              <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: 13 }} />
            </a>
          </div>

          <div className="contact-workspace-img">
            <img
              src={profile.contactWorkspaceImage}
              alt="Web Development Workspace"
              className="mask-circle"
            />
          </div>

          <div className="contact-right">
            <ul className="contact-info-list">
              <li>{profile.locationWithDash}</li>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

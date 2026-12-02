import React from 'react';

export default function Footer({ profile, footerLinks }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner-border">
          <div className="footer-grid">
            <div className="footer-logo">
              <a href="#top">
                <img src={profile.footerLogo} alt={profile.heroName} />
              </a>
            </div>

            <ul className="footer-links">
              {footerLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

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

            <p className="footer-copy">{profile.footerCopyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

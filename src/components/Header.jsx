import React from 'react';

export default function Header({ profile, navLinks, drawerOpen, onOpenDrawer, onCloseDrawer }) {
  const ctaUrl = profile.whatsappUrl || '#contact';

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="header-logo-col">
            <a href="#top" className="header-logo" aria-label={profile.heroName}>
              <img src={profile.headerLogo} alt={profile.heroName} />
            </a>
          </div>

          <div className="header-nav-col">
            <nav className="header-nav" aria-label="Primary Navigation">
              <ul>
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className="hamburger-btn"
              onClick={onOpenDrawer}
              aria-label="open-menu"
            >
              <i className="fa-solid fa-bars" />
            </button>
          </div>

          <div className="header-cta-col">
            <a href={ctaUrl} target="_blank" rel="noopener noreferrer" className="wp-btn">
              <span>Hire Me!</span>
              <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: 13 }} />
            </a>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer-backdrop ${drawerOpen ? 'open' : ''}`}
        onClick={onCloseDrawer}
      />

      <aside className={`mobile-drawer ${drawerOpen ? 'open' : ''}`} aria-label="Mobile Menu">
        <div className="mobile-drawer-top">
          <a href="#top" onClick={onCloseDrawer} aria-label="Home Link">
            <img src={profile.mobileMenuLogo} alt={profile.heroName} />
          </a>
          <button
            type="button"
            className="drawer-close"
            onClick={onCloseDrawer}
            aria-label="close-menu"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <nav aria-label="Mobile Navigation">
          <ul>
            {navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={onCloseDrawer}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

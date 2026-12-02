import React, { useEffect } from 'react';

export function LightboxModal({ work, onClose }) {
  useEffect(() => {
    if (!work) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <i className="fa-solid fa-xmark" />
        </button>
        <img className="lightbox-img" src={work.img} alt={work.title} />
        <h3 style={{ marginBottom: 0 }}>{work.title}</h3>
      </div>
    </div>
  );
}

export function CvModal({ open, profile, skills, experiences, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
          <i className="fa-solid fa-xmark" />
        </button>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            borderBottom: '1px solid #e5e5e5',
            paddingBottom: 16,
            marginBottom: 20,
          }}
        >
          <div>
            <h2 style={{ marginBottom: 4 }}>{profile.heroName}</h2>
            <div className="ui-label" style={{ color: 'var(--color-primary)' }}>
              {profile.heroTitle}
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="wp-btn"
            style={{ padding: '12px 22px' }}
          >
            <i className="fa-solid fa-print" />
            <span>Print / Save PDF</span>
          </button>
        </div>

        <div style={{ marginBottom: 16 }}>
          {profile.aboutParagraphs.map((p, i) => (
            <p key={i} style={{ margin: '0 0 10px' }}>
              {p}
            </p>
          ))}
        </div>

        <p style={{ fontSize: 14, marginBottom: 20 }}>
          <strong>Location:</strong> {profile.location} &nbsp;|&nbsp;{' '}
          <strong>Email:</strong> {profile.email} &nbsp;|&nbsp;{' '}
          <strong>Phone:</strong> {profile.phone}
        </p>

        <h4 style={{ marginBottom: 10 }}>Skills</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {skills.map((s) => (
            <span
              key={s.id}
              style={{
                background: 'var(--color-muted)',
                padding: '6px 14px',
                borderRadius: 100,
                fontFamily: 'var(--font-ui)',
                fontSize: 12,
              }}
            >
              {s.name} ({s.percentage}%)
            </span>
          ))}
        </div>

        <h4 style={{ marginBottom: 10 }}>Experience &amp; Education</h4>
        {experiences.map((exp) => (
          <div
            key={exp.id}
            style={{
              padding: '10px 0',
              borderBottom: '1px solid #eee',
              display: 'flex',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <span>
              <strong>{exp.title}</strong> — {exp.organization}
            </span>
            <span style={{ fontSize: 13, color: '#666' }}>{exp.period}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

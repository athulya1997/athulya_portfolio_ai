import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import TiltCard from './TiltCard';

export default function IntroStrip({ profile, serviceTags }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="intro-strip-section" id="intro-strip">
      <div className="container">
        <motion.div
          className="intro-bento-grid"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Bento Card 1: Availability + Service Pills */}
          <TiltCard className="intro-bento-card intro-services-card" maxTilt={4}>
            <div className="intro-availability-row">
              <span className="availability-badge">
                <span className="pulse-dot" aria-hidden="true" />
                <span>*HIRE ME!</span>
              </span>
              <span className="intro-micro-label">CORE SERVICES</span>
            </div>

            <div className="intro-service-pills">
              {serviceTags.map((tag) => (
                <a
                  key={tag.label}
                  href="#projects"
                  className={`bento-service-pill pill-${tag.variant}`}
                >
                  <span className="pill-spark" aria-hidden="true" />
                  <span>{tag.label}</span>
                </a>
              ))}
            </div>
          </TiltCard>

          {/* Bento Card 2: Personal Contact Information */}
          <TiltCard className="intro-bento-card intro-contact-card" maxTilt={4}>
            <span className="intro-micro-label">DIRECT CONTACT</span>
            <ul className="intro-contact-list">
              <li>
                <i className="fa-solid fa-user-astronaut" aria-hidden="true" />
                <span>{profile.location}</span>
              </li>
              <li>
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <i className="fa-solid fa-phone" aria-hidden="true" />
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
              </li>
            </ul>
          </TiltCard>

          {/* Bento Card 3: Featured Project Illustration */}
          <TiltCard className="intro-bento-card intro-visual-card" maxTilt={5}>
            <div className="intro-visual-frame">
              <img src={profile.bannerFlowerImage} alt="Featured Project" />
            </div>
            <a href="#projects" className="intro-visual-caption">
              <span>Featured Build</span>
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
            </a>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}

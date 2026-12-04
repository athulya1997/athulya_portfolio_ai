import React from 'react';

/**
 * Futuristic ambient mesh, electric aurora orbs, and subtle grid canvas.
 */
export default function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-orb orb-blue" />
      <div className="ambient-orb orb-purple" />
      <div className="ambient-orb orb-cyan" />
    </div>
  );
}

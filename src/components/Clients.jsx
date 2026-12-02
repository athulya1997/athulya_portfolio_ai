import React from 'react';

export default function Clients({ clients }) {
  return (
    <section className="clients-section" id="clients">
      <div className="container">
        <h2 className="section-heading">Clients</h2>
        <div className="clients-spacer" aria-hidden="true" />
        <div className="clients-matrix">
          {clients.map((client) => (
            <div className="client-cell" key={client.id} title={client.name}>
              <img src={client.logo} alt={client.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

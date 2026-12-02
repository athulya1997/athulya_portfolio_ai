import React, { useState } from 'react';

export default function LatestWorks({ works, onSelectWork }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const visibleWorks = works.slice(0, visibleCount);
  const hasMore = visibleWorks.length < works.length;

  return (
    <section className="works-section" id="projects">
      <div className="container">
        <h2 className="section-heading">Latest Works</h2>

        <div className="works-gallery-wrap">
          <div className="works-masonry">
            {visibleWorks.map((work) => (
              <article
                key={work.id}
                className="work-item"
                onClick={() =>
                  onSelectWork({
                    img: work.image,
                    title: work.title,
                  })
                }
              >
                <img src={work.image} alt={work.title} loading="lazy" />
                <div className="work-overlay">
                  <h5>{work.title}</h5>
                </div>
              </article>
            ))}
          </div>

          {hasMore && (
            <div className="works-loadmore-wrap">
              <button
                type="button"
                className="btn-loadmore"
                onClick={() => setVisibleCount((prev) => prev + 6)}
              >
                <span>Load More</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="7" x2="17" y2="17" />
                  <polyline points="17 7 17 17 7 17" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

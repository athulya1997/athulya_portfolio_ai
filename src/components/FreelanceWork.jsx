import React, { useRef } from 'react';

export default function FreelanceWork({ carouselItems, showcaseItems, onSelectWork }) {
  const carouselRef = useRef(null);

  const scrollCarousel = (dir) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: 'smooth' });
  };

  return (
    <>
      <section className="freelance-section" id="freelance">
        <div className="container">
          <h2 className="section-heading">Freelance Work</h2>

          <div className="freelance-carousel-outer">
            <button
              type="button"
              className="carousel-arrow prev"
              onClick={() => scrollCarousel(-1)}
              aria-label="Previous"
            >
              <i className="fa-solid fa-chevron-left" />
            </button>

            <div className="freelance-carousel" ref={carouselRef}>
              {carouselItems.map((item) => (
                <div
                  key={item.id}
                  className="freelance-slide"
                  onClick={() =>
                    onSelectWork({
                      img: item.image,
                      title: item.title,
                    })
                  }
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
              ))}
            </div>

            <button
              type="button"
              className="carousel-arrow next"
              onClick={() => scrollCarousel(1)}
              aria-label="Next"
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        </div>
      </section>

      <section className="freelance-showcase-section">
        <div className="container">
          <div className="freelance-showcase-grid">
            {showcaseItems.map((sc) => (
              <div
                className="showcase-card"
                key={sc.id}
                onClick={() =>
                  onSelectWork({
                    img: sc.image,
                    title: sc.title,
                  })
                }
              >
                <img src={sc.image} alt={sc.title} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

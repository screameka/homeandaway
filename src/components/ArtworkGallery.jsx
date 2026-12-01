import React, { useState, useEffect } from 'react';
import { EXHIBITIONS } from '../constants/artworks';
import ArtworkModal from './ArtworkModal';
import './ArtworkGallery.css';

export function ArtworkGallery() {
  const [openExhibitions, setOpenExhibitions] = useState(() =>
    EXHIBITIONS.reduce((acc, ex) => {
      acc[ex.id] = ex.defaultOpen !== false;
      return acc;
    }, {})
  );
  const [selectedEntry, setSelectedEntry] = useState(null); // { artwork, exhibition }

  // Auto-expand if URL contains #gallery hash
  useEffect(() => {
    const handleHashCheck = () => {
      if (
        (window.location.hash === '#gallery' || window.location.hash === '#works') &&
        EXHIBITIONS.length > 0
      ) {
        setOpenExhibitions((prev) => ({
          ...prev,
          [EXHIBITIONS[0].id]: true,
        }));
      }
    };

    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    return () => window.removeEventListener('hashchange', handleHashCheck);
  }, []);

  const toggleExhibition = (exhibitionId) => {
    setOpenExhibitions((prev) => ({
      ...prev,
      [exhibitionId]: !prev[exhibitionId],
    }));
  };

  const handleCardKeyDown = (e, artwork, exhibition) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedEntry({ artwork, exhibition });
    }
  };

  return (
    <section id="gallery" className="artwork-gallery-section site-container">
      <div className="exhibitions-stack">
        {EXHIBITIONS.map((exhibition) => {
          const isExpanded = !!openExhibitions[exhibition.id];

          return (
            <div
              key={exhibition.id}
              className={`exhibition-gallery-block ${isExpanded ? 'is-expanded' : 'is-collapsed'}`}
            >
              {/* Exhibition Header under Home & Away */}
              <div className="exhibition-header">
                <div className="exhibition-header-top">
                  <div className="exhibition-title-group">
                    <div className="exhibition-umbrella-row">
                      <span className="exhibition-umbrella-badge">{exhibition.umbrella}</span>
                      {exhibition.editionLabel && (
                        <span className="exhibition-edition-label">• {exhibition.editionLabel}</span>
                      )}
                    </div>
                    <h2 className="exhibition-gallery-title">{exhibition.title}</h2>
                  </div>

                  <button
                    type="button"
                    className="gallery-toggle-btn"
                    onClick={() => toggleExhibition(exhibition.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`exhibition-panel-${exhibition.id}`}
                  >
                    <span>{isExpanded ? 'HIDE GALLERY' : 'VIEW GALLERY'}</span>
                    <span className="toggle-indicator" aria-hidden="true">
                      {isExpanded ? '−' : '+'}
                    </span>
                  </button>
                </div>

                {exhibition.subtitle && (
                  <p className="exhibition-gallery-subtitle">{exhibition.subtitle}</p>
                )}
              </div>

              {/* Exhibition Paintings Grid */}
              {isExpanded && (
                <div
                  id={`exhibition-panel-${exhibition.id}`}
                  className="gallery-expanded-content"
                >
                  <div className="gallery-grid">
                    {exhibition.artworks.map((artwork, index) => {
                      const displayIndex = artwork.number || String(index + 1).padStart(2, '0');
                      const metaParts = [artwork.medium, artwork.dimensions, artwork.year].filter(Boolean);

                      return (
                        <article
                          key={artwork.id}
                          className="artwork-card"
                          onClick={() => setSelectedEntry({ artwork, exhibition })}
                          onKeyDown={(e) => handleCardKeyDown(e, artwork, exhibition)}
                          tabIndex={0}
                          role="button"
                          aria-label={`View ${artwork.title} from ${exhibition.title}`}
                        >
                          <div className="artwork-image-frame">
                            {artwork.image ? (
                              <img
                                src={artwork.image}
                                alt={
                                  artwork.artist
                                    ? `${artwork.title} by ${artwork.artist}`
                                    : artwork.title
                                }
                                className="artwork-card-img"
                                loading="lazy"
                              />
                            ) : (
                              <div className="artwork-placeholder-canvas">
                                <div className="placeholder-content">
                                  <span className="placeholder-watermark">{exhibition.umbrella}</span>
                                  <span className="placeholder-exhibition-name">{exhibition.title}</span>
                                  <span className="placeholder-plate-number">PLATE {displayIndex}</span>
                                </div>
                              </div>
                            )}

                            <div className="artwork-hover-overlay">
                              <span className="overlay-text">VIEW PAINTING →</span>
                            </div>
                          </div>

                          <div className="artwork-card-info">
                            {artwork.artist && (
                              <span className="card-artist">{artwork.artist}</span>
                            )}
                            <h3 className="card-title">{artwork.title}</h3>
                            {metaParts.length > 0 && (
                              <p className="card-medium">{metaParts.join(' • ')}</p>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal for Viewing Painting */}
      <ArtworkModal
        artwork={selectedEntry?.artwork || null}
        exhibition={selectedEntry?.exhibition || null}
        onClose={() => setSelectedEntry(null)}
      />
    </section>
  );
}

export default ArtworkGallery;

import React, { useEffect } from 'react';
import { ENQUIRY_EMAIL } from '../constants/artworks';
import './ArtworkModal.css';

export function ArtworkModal({ artwork, exhibition, onClose }) {
  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [artwork, onClose]);

  if (!artwork) return null;

  const umbrellaTitle = exhibition?.umbrella || 'HOME & AWAY';
  const exhibitionTitle = exhibition?.title || 'EDGE OF BECOMING';
  const artistName = artwork.artist || '';
  const enquiryEmail = artwork.enquiryEmail || exhibition?.enquiryEmail || ENQUIRY_EMAIL;
  const mailtoSubject = encodeURIComponent(
    `Artwork Enquiry: ${artwork.title} — ${exhibitionTitle} (${umbrellaTitle})`
  );
  const mailtoHref = `mailto:${enquiryEmail}?subject=${mailtoSubject}`;

  return (
    <div
      className="artwork-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-artwork-title"
    >
      <div
        className="artwork-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header / Close Bar */}
        <div className="modal-header-bar">
          <div className="modal-exhibition-crumb">
            <span className="crumb-umbrella">{umbrellaTitle}</span>
            <span className="crumb-exhibition">• {exhibitionTitle}</span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close painting view"
          >
            <span>CLOSE</span>
            <span className="close-icon" aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Modal Main Content */}
        <div className="modal-body-grid">
          {/* Full Painting Viewport */}
          <div className="modal-image-wrapper">
            {artwork.image ? (
              <img
                src={artwork.image}
                alt={artistName ? `${artwork.title} by ${artistName}` : artwork.title}
                className="modal-artwork-img"
              />
            ) : (
              <div className="modal-placeholder-canvas">
                <div className="placeholder-content">
                  <span className="placeholder-watermark">{umbrellaTitle}</span>
                  <span className="placeholder-exhibition-name">{exhibitionTitle}</span>
                </div>
              </div>
            )}
          </div>

          {/* Artist & Artwork Details Panel */}
          <div className="modal-details-panel">
            <div className="modal-exhibition-tag">
              <span className="exhibition-tag-label">EXHIBITION</span>
              <span className="exhibition-tag-value">{exhibitionTitle}</span>
            </div>

            {artistName && (
              <div className="modal-artist-block">
                <span className="artist-block-label">ARTIST</span>
                <span className="artist-block-name">{artistName}</span>
              </div>
            )}

            <h3 id="modal-artwork-title" className="modal-artwork-title">
              {artwork.title}
            </h3>

            <dl className="modal-spec-list">
              {artistName && (
                <div className="spec-row">
                  <dt className="spec-label">ARTIST</dt>
                  <dd className="spec-value">{artistName}</dd>
                </div>
              )}
              {artwork.year && (
                <div className="spec-row">
                  <dt className="spec-label">YEAR</dt>
                  <dd className="spec-value">{artwork.year}</dd>
                </div>
              )}
              {artwork.dimensions && (
                <div className="spec-row">
                  <dt className="spec-label">SIZE</dt>
                  <dd className="spec-value">{artwork.dimensions}</dd>
                </div>
              )}
              {artwork.medium && (
                <div className="spec-row">
                  <dt className="spec-label">MEDIUM</dt>
                  <dd className="spec-value">{artwork.medium}</dd>
                </div>
              )}
            </dl>

            {artwork.curatorialNote && (
              <div className="modal-curatorial">
                <span className="curatorial-label">CURATORIAL NOTE</span>
                <p className="curatorial-text">{artwork.curatorialNote}</p>
              </div>
            )}

            {/* Enquiries Section */}
            <div className="modal-enquiry-box">
              <span className="enquiry-label">FOR MORE ENQUIRIES</span>
              <p className="enquiry-text">
                Mail{' '}
                <a href={mailtoHref} className="enquiry-email-inline">
                  {enquiryEmail}
                </a>
              </p>
              <a href={mailtoHref} className="modal-inquire-btn">
                ENQUIRE VIA EMAIL →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArtworkModal;

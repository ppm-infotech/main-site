import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';


export default function WebProjectCard({ image, title, btnName, url }) {
    const [open, setOpen] = useState(false);

    // Close on Escape + lock page scroll while the lightbox is open
    useEffect(() => {
        if (!open) return;

        const onKeyDown = (e) => {
            if (e.key === 'Escape') setOpen(false);
        };
        const previousOverflow = document.body.style.overflow;

        document.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) setOpen(false);
    };

    return (
        <>
            <div className="ProjectCard-holder">
                {/* Image: zooms on hover, opens lightbox on click */}
                <button
                    type="button"
                    className="ProjectCard-media"
                    onClick={() => setOpen(true)}
                    aria-label={`View ${title} preview`}
                >
                    <img
                        src={image}
                        alt={title}
                        className="ProjectCard-thumbnail"
                        loading="lazy"
                    />
                    <span className="ProjectCard-zoom-icon" aria-hidden="true">
                        <i className="fas fa-search-plus"></i>
                    </span>
                </button>

                <div className="ProjectCard-content">
                    <h5 className="title">{title}</h5>
                    <Link
                        to={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ProjectCard-btn"
                    >
                        <span>{btnName}</span>
                        <span className="ProjectCard-btn-arrow" aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>

            {/* Lightbox (rendered on <body> so card hover/overflow can't affect it) */}
            {open &&
                createPortal(
                    <div
                        className="ProjectCard-lightbox"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${title} preview`}
                        onClick={handleBackdropClick}
                    >
                        <button
                            type="button"
                            className="ProjectCard-lightbox-close"
                            onClick={() => setOpen(false)}
                            aria-label="Close preview"
                            autoFocus
                        >
                            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                                <path
                                    d="M6 6l12 12M18 6L6 18"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    fill="none"
                                />
                            </svg>
                        </button>

                        <div className="ProjectCard-lightbox-scroll">
                            <img src={image} alt={title} className="ProjectCard-lightbox-img" />
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}
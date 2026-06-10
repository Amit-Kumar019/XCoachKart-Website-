"use client";

import React, { useState, useEffect, useRef } from "react";

interface Testimonial {
  quote: string;
  name: string;
  info: string;
}

const testimonialsData: Testimonial[] = [
  {
    quote: "The convenience and structure XcoachKart brings is unmatched. I've been doing their Tailored Working Professional Fitness sessions with colleagues at home. Having Certified Elite Fitness Coaches show up right at our doorstep makes staying consistent effortless, helping us maintain high energy throughout our busy workdays.",
    name: "Amit Malhotra",
    info: "Delhi | Small Group society Training",
  },
  {
    quote: "Finding time for the gym was impossible with my corporate schedule. XcoachKart's Luxury Home Training Experience changed everything. My trainer Priyanka arrives exactly at 6:30 AM in Noida, and the 1-on-1 focus on Fat Loss & Muscle Toning has helped me lose 8 kgs, double my energy, and transform my daily lifestyle.",
    name: "Priya Kapoor",
    info: "Noida | Personal Training",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToSlide = (index: number) => {
    let nextIndex = index;
    if (index < 0) nextIndex = testimonialsData.length - 1;
    if (index >= testimonialsData.length) nextIndex = 0;

    setActiveIndex(nextIndex);

    const scroller = scrollerRef.current;
    if (scroller) {
      const slideWidth = scroller.clientWidth;
      scroller.scrollTo({
        left: nextIndex * slideWidth,
        behavior: "smooth",
      });
    }
  };

  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimerRef.current = setInterval(() => {
      scrollToSlide(activeIndex + 1);
    }, 5000);
  };

  const stopAutoplay = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [activeIndex]);

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (scroller) {
      const slideWidth = scroller.clientWidth;
      const scrollPosition = scroller.scrollLeft;
      const index = Math.round(scrollPosition / slideWidth);
      if (index !== activeIndex && index >= 0 && index < testimonialsData.length) {
        setActiveIndex(index);
      }
    }
  };

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header reveal-item">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="section-divider">
            <div className="divider-line teal"></div>
            <div className="divider-line orange"></div>
          </div>
          <p className="section-subtitle">
            Real results and stories from working professionals and families in Delhi NCR.
          </p>
        </div>

        <div className="testimonials-slider-container reveal-item">
          <div
            className="testimonials-scroller"
            ref={scrollerRef}
            onScroll={handleScroll}
            onMouseEnter={stopAutoplay}
            onMouseLeave={startAutoplay}
          >
            {testimonialsData.map((t, idx) => (
              <div className="testimonial-slide" key={idx}>
                <div className="testimonial-card">
                  <div className="quote-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                    </svg>
                  </div>
                  <div className="testimonial-stars">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <svg
                        key={sIdx}
                        viewBox="0 0 20 20"
                        width="18"
                        height="18"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="testimonial-text">"{t.quote}"</p>
                  <div className="testimonial-author">
                    <span className="author-name">{t.name}</span>
                    <span className="author-info">{t.info}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="slider-controls">
            <button
              className="slider-btn prev"
              aria-label="Previous Testimonial"
              onClick={() => scrollToSlide(activeIndex - 1)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>

            <div className="slider-dots">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  className={`slider-dot ${activeIndex === idx ? "active" : ""}`}
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                ></button>
              ))}
            </div>

            <button
              className="slider-btn next"
              aria-label="Next Testimonial"
              onClick={() => scrollToSlide(activeIndex + 1)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useState } from "react";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const submitBtn = document.getElementById("formSubmitBtn");
    if (!submitBtn) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "0px 0px 80px 0px", // Hide slightly before it hits the button
      }
    );

    observer.observe(submitBtn);

    return () => observer.disconnect();
  }, []);

  return (
    <a
      href="https://wa.me/918595596066?text=Hi%20XcoachKart!%20I%20am%20interested%20in%20your%20fitness%20coaching%27s%20programs%20and%20sessions."
      className={`whatsapp-floating ${!isVisible ? "whatsapp-hidden" : ""}`}
      id="whatsappFloatingWidget"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with XcoachKart on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.01 11.5 1.012c-5.443 0-9.87 4.374-9.874 9.8.001 1.748.478 3.454 1.385 4.962L1.93 21.037l5.064-1.31-.347-.573zm9.245-5.32c-.287-.143-1.696-.827-1.959-.921-.261-.096-.451-.143-.64.143-.19.286-.734.921-.899 1.11-.166.19-.33.213-.618.069-.287-.143-1.213-.441-2.311-1.408-.853-.751-1.43-1.678-1.597-1.964-.167-.287-.018-.441.125-.584.13-.127.287-.333.43-.5.143-.166.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.639-1.521-.877-2.09-.23-.553-.464-.479-.64-.488-.166-.008-.356-.01-.546-.01-.19 0-.5.071-.76.356-.262.287-1 .976-1 2.38 0 1.404 1.022 2.761 1.164 2.951.143.19 2.012 3.033 4.875 4.258.681.291 1.213.466 1.626.595.684.215 1.307.185 1.8.113.55-.082 1.696-.684 1.934-1.344.237-.66.237-1.226.166-1.344-.07-.117-.261-.19-.548-.333z" />
      </svg>
    </a>
  );
}

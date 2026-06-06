"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsShrunk(window.scrollY > 80);

      const sections = [
        "home",
        "about",
        "services",
        "standards",
        "careers",
        "contact",
      ];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Our Standards", id: "standards" },
    { label: "For Trainers (Careers)", id: "careers" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header className={`header ${isShrunk ? "shrunk" : ""}`} id="siteHeader">
      <div className="container">
        <a href="#home" className="logo" id="logoLink">
          <div className="logo-icon">
            <svg
              viewBox="0 0 100 100"
              width="36"
              height="36"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="headerBodyGrad"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#0E8A9A" />
                  <stop offset="40%" stopColor="#0D9488" />
                  <stop offset="100%" stopColor="#0A2239" />
                </linearGradient>
                <linearGradient
                  id="headerHeadGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#0E8A9A" />
                  <stop offset="100%" stopColor="#0D9488" />
                </linearGradient>
                <clipPath id="headerHeadClip">
                  <circle cx="50" cy="18" r="10" />
                </clipPath>
              </defs>
              <line
                x1="28"
                y1="30"
                x2="72"
                y2="80"
                stroke="url(#headerBodyGrad)"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <line
                x1="72"
                y1="30"
                x2="28"
                y2="80"
                stroke="url(#headerBodyGrad)"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <g clipPath="url(#headerHeadClip)">
                <circle cx="50" cy="18" r="10" fill="#FF5500" />
                <circle
                  cx="52.5"
                  cy="20.5"
                  r="10"
                  fill="url(#headerHeadGrad)"
                />
              </g>
            </svg>
          </div>
          <span className="logo-text">
            Coach<span>Kart</span>
          </span>
        </a>

        <button
          className={`nav-toggle ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation Menu"
          aria-expanded={isOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-menu ${isOpen ? "open" : ""}`} id="navMenu">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? "active" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="auth-links">
          <Link
            href="/login"
            className="btn btn-primary auth-btn"
            onClick={() => setIsOpen(false)}
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}

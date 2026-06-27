"use client";

import React, { useState, useEffect } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [user, setUser] = useState<{ id: string; email: string; fullName: string } | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setUser(data.user);
          }
        }
      } catch (err) {
        console.error("Auth check error in header:", err);
      } finally {
        setAuthChecked(true);
      }
    };
    checkAuth();
  }, []);

  const handleSignOut = async () => {
    try {
      const res = await fetch("/api/auth/signout", { method: "POST" });
      if (res.ok) {
        setUser(null);
        window.location.href = "/";
      }
    } catch (err) {
      console.error("Signout error:", err);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsShrunk(window.scrollY > 80);

      const sections = ["home", "about", "services", "standards", "bmi", "careers", "contact"];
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
    { label: "BMI Calculator", id: "bmi" },
    { label: "For Trainers (Careers)", id: "careers" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <>
      <header className={`header backdrop-blur-md bg-white/80 border-b border-gray-100 sticky top-0 z-50 transition-all duration-300 ${isShrunk ? "shrunk" : ""}`} id="siteHeader">
        <div className="flex items-center justify-between w-full px-6 py-4">
          <a href="/#home" className="logo" id="logoLink">
            <div className="flex items-center space-x-0 whitespace-nowrap">
              <div className="w-[76px] h-[76px] flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 100 100" width="76" height="76" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="headerBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#0E8A9A" />
                      <stop offset="40%" stopColor="#0D9488" />
                      <stop offset="100%" stopColor="#0A2239" />
                    </linearGradient>
                    <linearGradient id="headerHeadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0E8A9A" />
                      <stop offset="100%" stopColor="#0D9488" />
                    </linearGradient>
                    <clipPath id="headerHeadClip">
                      <circle cx="50" cy="18" r="10" />
                    </clipPath>
                  </defs>
                  <line x1="28" y1="30" x2="72" y2="80" stroke="url(#headerBodyGrad)" strokeWidth="13" strokeLinecap="round" />
                  <line x1="72" y1="30" x2="28" y2="80" stroke="url(#headerBodyGrad)" strokeWidth="13" strokeLinecap="round" />
                  <g clipPath="url(#headerHeadClip)">
                    <circle cx="50" cy="18" r="10" fill="#FF5500" />
                    <circle cx="52.5" cy="20.5" r="10" fill="url(#headerHeadGrad)" />
                  </g>
                </svg>
              </div>
              <span className="logo-text text-[#0c2e4e] font-extrabold whitespace-nowrap leading-none text-3xl sm:text-[2.5rem] tracking-tight">
                Coach<span>Kart</span>
              </span>
            </div>
          </a>

          {/* Mobile Actions: WhatsApp Icon + Burger Toggle */}
          <div className="header-actions-mobile">
            <a
              href="https://wa.me/918595596066?text=Hi%20XCoachKart!%20I%20would%20like%20to%20know%20more%20about%20your%20doorstep%20fitness%20sessions."
              className="btn-header-mobile"
              id="headerCtaBtnMobile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.01 11.5 1.012c-5.443 0-9.87 4.374-9.874 9.8.001 1.748.478 3.454 1.385 4.962L1.93 21.037l5.064-1.31-.347-.573zm9.245-5.32c-.287-.143-1.696-.827-1.959-.921-.261-.096-.451-.143-.64.143-.19.286-.734.921-.899 1.11-.166.19-.33.213-.618.069-.287-.143-1.213-.441-2.311-1.408-.853-.751-1.43-1.678-1.597-1.964-.167-.287-.018-.441.125-.584.13-.127.287-.333.43-.5.143-.166.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.639-1.521-.877-2.09-.23-.553-.464-.479-.64-.488-.166-.008-.356-.01-.546-.01-.19 0-.5.071-.76.356-.262.287-1 .976-1 2.38 0 1.404 1.022 2.761 1.164 2.951.143.19 2.012 3.033 4.875 4.258.681.291 1.213.466 1.626.595.684.215 1.307.185 1.8.113.55-.082 1.696-.684 1.934-1.344.237-.66.237-1.226.166-1.344-.07-.117-.261-.19-.548-.333z" />
              </svg>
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
          </div>

          <button
            className={`nav-toggle ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isOpen}
            style={{ display: "none" }} /* Hidden in favor of header-actions-mobile toggle */
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav-menu flex flex-col md:flex-row items-start md:items-center gap-8 ${isOpen ? "open" : ""}`} id="navMenu">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.id === "bmi" ? "/bmi" : `/#${item.id}`}
                className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            
            {authChecked && (
              user ? (
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 border-t border-gray-100 md:border-t-0 pt-4 md:pt-0 w-full md:w-auto">
                  <span className="text-[#0c2e4e] font-semibold text-sm">
                    Hi, {user.fullName.split(" ")[0]}
                  </span>
                  <button
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                    className="text-red-500 hover:text-red-700 font-bold text-sm cursor-pointer transition text-left"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <a
                  href="/signin"
                  className="nav-link font-bold text-[#0D9488] hover:text-[#0F766E] border border-[#0D9488]/30 px-4 py-1.5 rounded-full transition-all duration-200 text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </a>
              )
            )}
          </nav>

          <a
            href="https://wa.me/918595596066?text=Hi%20XCoachKart!%20I%20would%20like%20to%20know%20more%20about%20your%20doorstep%20fitness%20sessions."
            className="btn-header"
            id="headerCtaBtn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="hidden xl:inline">WhatsApp Us: +91 85955 96066</span>
            <span className="inline xl:hidden">WhatsApp Us</span>
          </a>
        </div>
      </header>
      {isOpen && (
        <div
          className="menu-overlay"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

"use client";
 
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Testimonials from "@/components/Testimonials";
import BookingForm from "@/components/BookingForm";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import VideoShowcase from "@/components/VideoShowcase";

const programs = [
  {
    id: "personal-training",
    title: "1-on-1 Personal Training",
    image: "/images/program_personal_training.png",
    isSpecial: false,
    bulletColor: "bullet-teal",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M7.5 5h9c.8 0 1.5.7 1.5 1.5v11c0 .8-.7 1.5-1.5 1.5h-9C6.7 19 6 18.3 6 17.5v-11C6 5.7 6.7 5 7.5 5z M4 7h2v10H4z M18 7h2v10h-2z" />
      </svg>
    ),
    bullets: [
      "Dedicated focus with customized attention",
      <span key="fat-loss">Specialized <strong>Fat Loss & Muscle Toning</strong></span>,
      "Weekly checks & performance tracking"
    ]
  },
  {
    id: "group-training",
    title: "Small Group / Society Training",
    image: "/images/program_group_training.png",
    isSpecial: false,
    bulletColor: "bullet-teal",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.83 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
    bullets: [
      "5-10 members per society group",
      "Fun, high-energy community environment",
      "Cost-effective lifestyle scaling models"
    ]
  },
  {
    id: "family-fitness",
    title: "Family & Kids Fitness",
    image: "/images/program_family_fitness.png",
    isSpecial: false,
    bulletColor: "bullet-teal",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12 6c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-4 7c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm8 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-4 4c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
      </svg>
    ),
    bullets: [
      "Healthy, active family bonding sessions",
      "Engaging, kids-friendly workout plans",
      "Building healthy, sustainable movement habits"
    ]
  },
  {
    id: "doorstep-coaching",
    title: "Versatile Doorstep Coaching",
    image: "/images/program_doorstep_coaching.png",
    isSpecial: true,
    bulletColor: "bullet-orange",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
    bullets: [
      "Yoga sessions for balance & flexibility",
      "Cardio-intensive Zumba & Dance workouts",
      "Strength coaching & bodyweight calisthenics",
      "Athletic sports training for active lifestyles"
    ]
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy & Injury Rehab",
    image: "/images/program_physiotherapy.png",
    isSpecial: false,
    bulletColor: "bullet-teal",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
      </svg>
    ),
    bullets: [
      "Certified sports physiotherapists at your home",
      "Personalized pain management & mobility recovery",
      "Post-injury rehabilitation & posture correction"
    ]
  },
  {
    id: "senior-wellness",
    title: "Senior Citizen Wellness",
    image: "/images/program_senior_wellness.png",
    isSpecial: false,
    bulletColor: "bullet-teal",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
    bullets: [
      "Safe, low-impact strength & balance exercises",
      "Improving joint mobility and daily functional fitness",
      "Patient, specialized trainers focused on longevity"
    ]
  }
];

const extendedPrograms = [
  ...programs.slice(-3),
  ...programs,
  ...programs.slice(0, 3)
];
 
export default function Home() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeDot, setActiveDot] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  
  const carouselImages = [
    "/images/hero_fitness.png",
    "/images/hero_carousel_1.png",
    "/images/hero_carousel_2.png",
  ];

  const scrollPrograms = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const card = sliderRef.current.firstElementChild as HTMLElement;
      if (card) {
        const computedStyle = window.getComputedStyle(sliderRef.current);
        const gap = parseFloat(computedStyle.columnGap || computedStyle.gap) || 24;
        const cardWidth = card.offsetWidth;
        const scrollAmount = direction === "left" ? -(cardWidth + gap) : (cardWidth + gap);
        sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  const handleProgramsScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft } = sliderRef.current;
      const card = sliderRef.current.firstElementChild as HTMLElement;
      if (card) {
        const computedStyle = window.getComputedStyle(sliderRef.current);
        const gap = parseFloat(computedStyle.columnGap || computedStyle.gap) || 24;
        const step = card.offsetWidth + gap;
        const index = Math.round(scrollLeft / step);
        const mappedIndex = (index - 3 + programs.length) % programs.length;
        setActiveDot(mappedIndex);
      }
    }
  };

  const scrollToProgramCard = (index: number) => {
    if (sliderRef.current) {
      const card = sliderRef.current.firstElementChild as HTMLElement;
      if (card) {
        const computedStyle = window.getComputedStyle(sliderRef.current);
        const gap = parseFloat(computedStyle.columnGap || computedStyle.gap) || 24;
        const step = card.offsetWidth + gap;
        const targetScroll = step * (index + 3);
        sliderRef.current.scrollTo({ left: targetScroll, behavior: "smooth" });
        setActiveDot(index);
      }
    }
  };

  const handleInfiniteWrap = () => {
    if (sliderRef.current) {
      const { scrollLeft } = sliderRef.current;
      const card = sliderRef.current.firstElementChild as HTMLElement;
      if (card) {
        const computedStyle = window.getComputedStyle(sliderRef.current);
        const gap = parseFloat(computedStyle.columnGap || computedStyle.gap) || 24;
        const step = card.offsetWidth + gap;
        const index = Math.round(scrollLeft / step);

        if (index <= 2) {
          sliderRef.current.scrollLeft = (index + 6) * step;
        } else if (index >= 9) {
          sliderRef.current.scrollLeft = (index - 6) * step;
        }
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [carouselImages.length]);

  // Autoplay for the "Our Programs" slider
  useEffect(() => {
    const timer = setInterval(() => {
      scrollPrograms("right");
    }, 4500); // 4.5 seconds autoplay interval
    return () => clearInterval(timer);
  }, [activeDot]);

  // Initial scroll position (start at first real card: index 3)
  useEffect(() => {
    const initSlider = () => {
      if (sliderRef.current) {
        const card = sliderRef.current.firstElementChild as HTMLElement;
        if (card) {
          const computedStyle = window.getComputedStyle(sliderRef.current);
          const gap = parseFloat(computedStyle.columnGap || computedStyle.gap) || 24;
          const step = card.offsetWidth + gap;
          sliderRef.current.scrollLeft = step * 3;
        }
      }
    };
    const timer = setTimeout(initSlider, 100);
    return () => clearTimeout(timer);
  }, []);

  // Sync scroll position on resize
  useEffect(() => {
    const handleResize = () => {
      if (sliderRef.current) {
        const card = sliderRef.current.firstElementChild as HTMLElement;
        if (card) {
          const computedStyle = window.getComputedStyle(sliderRef.current);
          const gap = parseFloat(computedStyle.columnGap || computedStyle.gap) || 24;
          const step = card.offsetWidth + gap;
          sliderRef.current.scrollLeft = step * (activeDot + 3);
        }
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeDot]);

  // Infinite scroll event listeners
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const onScrollEnd = () => {
      handleInfiniteWrap();
    };

    let debounceTimer: NodeJS.Timeout;
    const onScroll = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        handleInfiniteWrap();
      }, 150);
    };

    slider.addEventListener("scrollend", onScrollEnd);
    slider.addEventListener("scroll", onScroll);

    return () => {
      slider.removeEventListener("scrollend", onScrollEnd);
      slider.removeEventListener("scroll", onScroll);
      clearTimeout(debounceTimer);
    };
  }, []);


  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      !CSS.supports("(animation-timeline: view()) and (animation-range: entry)")
    ) {
      const revealItems = document.querySelectorAll(".reveal-item");
      const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      revealItems.forEach((item) => observer.observe(item));
      return () => observer.disconnect();
    }
  }, []);

  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="glow-blur glow-blur-1"></div>
          <div className="glow-blur glow-blur-2"></div>
          <div className="container">
            <div className="hero-grid">
              
              <div className="hero-content reveal-item">
                <div className="hero-tagline mx-auto md:mx-0 flex md:inline-flex justify-center md:justify-start">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Doorstep Fitness Coaching
                </div>
                
                {/* Mobile Title (visible on mobile, hidden on desktop) */}
                <h1 className="hero-title block md:hidden text-center text-3xl sm:text-4xl font-extrabold tracking-tight px-4 leading-tight mb-4" id="heroTitleMobile">
                  Delhi NCR’s Premium Doorstep Fitness Network
                </h1>
                {/* Desktop Title (hidden on mobile, visible on desktop) */}
                <h1 className="hero-title hidden md:block text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight" id="heroTitle">
                  Transform Your Body, Elevate Your Health—
                  <span className="title-split">Delivered To Your Doorstep</span>
                </h1>

                {/* Mobile Sub-headline (visible on mobile, hidden on desktop) */}
                <p className="hero-text block md:hidden text-center px-4 text-base leading-relaxed mb-6 text-slate-600" id="heroSubtitleMobile">
                  We bring luxury personal training, yoga, and custom wellness protocols directly to your living room. No gym crowds, no commuting—just elite certified coaches dedicated to your transformation.
                </p>
                {/* Desktop Sub-headline (hidden on mobile, visible on desktop) */}
                <p className="hero-text hidden md:block text-slate-600" id="heroSubtitle">
                  Skip the crowded gym. Achieve your dream physique with certified personal trainers, customized weight-loss protocols, and premium 1-hour home workout sessions tailored entirely to your busy lifestyle. Now serving Delhi NCR.
                </p>

                {/* Mobile Feature Badges (visible on mobile, hidden on desktop) */}
                <div className="flex flex-col gap-3 my-6 px-4 md:hidden">
                  <div className="flex items-start gap-3.5 bg-slate-50/80 backdrop-blur-sm p-3.5 rounded-2xl border border-slate-100 shadow-[0_2px_8px_rgba(10,34,57,0.02)] text-left transition-all duration-300 hover:border-[#0D9488]/30">
                    <span className="text-2xl leading-none select-none mt-0.5">⚡</span>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-[#0A2239] leading-snug">Luxury Home Sessions</h4>
                      <p className="text-xs text-slate-500/95 font-normal leading-relaxed mt-0.5">Tailored 1-hour workouts at your home, on your time.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3.5 bg-slate-50/80 backdrop-blur-sm p-3.5 rounded-2xl border border-slate-100 shadow-[0_2px_8px_rgba(10,34,57,0.02)] text-left transition-all duration-300 hover:border-[#0D9488]/30">
                    <span className="text-2xl leading-none select-none mt-0.5">🥇</span>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-[#0A2239] leading-snug">Elite Certified Coaches</h4>
                      <p className="text-xs text-slate-500/95 font-normal leading-relaxed mt-0.5">Fully vetted, professional trainers for fat loss, muscle gain, and sports.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3.5 bg-slate-50/80 backdrop-blur-sm p-3.5 rounded-2xl border border-slate-100 shadow-[0_2px_8px_rgba(10,34,57,0.02)] text-left transition-all duration-300 hover:border-[#0D9488]/30">
                    <span className="text-2xl leading-none select-none mt-0.5">💼</span>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-[#0A2239] leading-snug">Built for Busy Lifestyles</h4>
                      <p className="text-xs text-slate-500/95 font-normal leading-relaxed mt-0.5">Perfect for working professionals, senior citizens, and active families.</p>
                    </div>
                  </div>
                </div>

                {/* Mobile Hero CTAs (visible on mobile, hidden on desktop) */}
                <div className="flex flex-col gap-3 w-full px-4 mt-2 mb-6 md:hidden">
                  <a href="#contact" className="btn btn-primary pulse-btn w-full min-h-[48px]" id="heroBookBtnMobile">
                    Book ₹299 Demo Session
                  </a>
                  <a
                    href="https://wa.me/918595596066?text=Hi%20XCoachKart!%20I%20want%20to%20chat%20about%20booking%20a%20fitness%20trainer."
                    className="btn btn-secondary w-full min-h-[48px]"
                    id="heroWaBtnMobile"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.01 11.5 1.012c-5.443 0-9.87 4.374-9.874 9.8.001 1.748.478 3.454 1.385 4.962L1.93 21.037l5.064-1.31-.347-.573zm9.245-5.32c-.287-.143-1.696-.827-1.959-.921-.261-.096-.451-.143-.64.143-.19.286-.734.921-.899 1.11-.166.19-.33.213-.618.069-.287-.143-1.213-.441-2.311-1.408-.853-.751-1.43-1.678-1.597-1.964-.167-.287-.018-.441.125-.584.13-.127.287-.333.43-.5.143-.166.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.639-1.521-.877-2.09-.23-.553-.464-.479-.64-.488-.166-.008-.356-.01-.546-.01-.19 0-.5.071-.76.356-.262.287-1 .976-1 2.38 0 1.404 1.022 2.761 1.164 2.951.143.19 2.012 3.033 4.875 4.258.681.291 1.213.466 1.626.595.684.215 1.307.185 1.8.113.55-.082 1.696-.684 1.934-1.344.237-.66.237-1.226.166-1.344-.07-.117-.261-.19-.548-.333z" />
                    </svg>
                    WhatsApp Now
                  </a>
                </div>

                {/* Desktop Hero CTAs (hidden on mobile, visible on desktop) */}
                <div className="hero-ctas hidden md:flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <a href="#contact" className="btn btn-primary pulse-btn w-full sm:w-auto min-h-[48px]" id="heroBookBtn">
                    Book ₹299 Demo Session
                  </a>
                  <a
                    href="https://wa.me/918595596066?text=Hi%20XCoachKart!%20I%20want%20to%20chat%20about%20booking%20a%20fitness%20trainer."
                    className="btn btn-secondary w-full sm:w-auto min-h-[48px]"
                    id="heroWaBtn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.01 11.5 1.012c-5.443 0-9.87 4.374-9.874 9.8.001 1.748.478 3.454 1.385 4.962L1.93 21.037l5.064-1.31-.347-.573zm9.245-5.32c-.287-.143-1.696-.827-1.959-.921-.261-.096-.451-.143-.64.143-.19.286-.734.921-.899 1.11-.166.19-.33.213-.618.069-.287-.143-1.213-.441-2.311-1.408-.853-.751-1.43-1.678-1.597-1.964-.167-.287-.018-.441.125-.584.13-.127.287-.333.43-.5.143-.166.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.639-1.521-.877-2.09-.23-.553-.464-.479-.64-.488-.166-.008-.356-.01-.546-.01-.19 0-.5.071-.76.356-.262.287-1 .976-1 2.38 0 1.404 1.022 2.761 1.164 2.951.143.19 2.012 3.033 4.875 4.258.681.291 1.213.466 1.626.595.684.215 1.307.185 1.8.113.55-.082 1.696-.684 1.934-1.344.237-.66.237-1.226.166-1.344-.07-.117-.261-.19-.548-.333z" />
                    </svg>
                    WhatsApp Now
                  </a>
                </div>
              </div>
              
              <div className="hero-image-wrapper reveal-item delay-200">
                <div className="hero-blob"></div>
                <div className="hero-img-card relative w-full aspect-[4/5] rounded-[32px] overflow-hidden border-4 border-white shadow-2xl">
                  {carouselImages.map((src, index) => (
                    <div
                      key={src}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        activeImageIndex === index ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Image
                        src={src}
                        alt="XCoachKart doorstep personal fitness coaching session"
                        fill
                        priority={index === 0}
                        className="object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
                <div className="hero-badge hero-badge-1">
                  <div className="hero-badge-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M7 5v14c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h1c1.1 0 2 .9 2 2zm13-2h-1c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h1c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM15 11h-6v2h6v-2z" />
                    </svg>
                  </div>
                  <div className="hero-badge-text">
                    <h4>1-on-1 Focus</h4>
                    <p>Tailored Workout Plans</p>
                  </div>
                </div>
                <div className="hero-badge hero-badge-2">
                  <div className="hero-badge-icon teal">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                  <div className="hero-badge-text">
                    <h4>Luxury Home Training Experience</h4>
                    <p>Punctual & Consistent</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        <VideoShowcase />

        {/* Philosophy Section */}
        <section className="philosophy" id="about">
          <div className="glow-blur glow-blur-3"></div>
          <div className="container">
            <div className="philosophy-grid grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-24">
              
              <div className="philosophy-content reveal-item">
                <h2 className="philosophy-heading" id="philosophyTitle">
                  Your Fitness Goals, <span>Reimagined at Home</span>
                </h2>
                <p className="philosophy-desc" id="philosophyText1">
                  At XCoachKart, we eliminate the friction of staying healthy. No intimidating gym environments, no wasted commuting time—just custom-tailored, results-driven coaching delivered directly to your living room. We build sustainable daily habits through elite motivation, expert form correction, and personalized nutrition guidance that fits your calendar seamlessly.
                </p>
                <div className="philosophy-highlight-card">
                  <p id="philosophyQuote">
                    "True fitness is not just about temporary intensity; it's about the consistency, proper form, and transformational habits you build in your everyday space."
                  </p>
                </div>
                <p className="philosophy-desc" id="philosophyText2">
                  We match you with a certified coach who shows up at your door, maps your targets, and brings the equipment. Your home, your terms, your transformation.
                </p>
              </div>

              <div className="philosophy-cards-stack reveal-item delay-200">
                <div className="philosophy-card">
                  <div className="checkmark-wrapper">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                  <div className="philosophy-card-content">
                    <h3>Certified Elite Fitness Coaches</h3>
                    <p>All coaches undergo rigorous vetting, background checks, and continuous client-success mapping.</p>
                  </div>
                </div>

                <div className="philosophy-card">
                  <div className="checkmark-wrapper">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                  <div className="philosophy-card-content">
                    <h3>Luxury Home Training Experience</h3>
                    <p>A high-end wellness club experience in your living room, complete with custom workout routines.</p>
                  </div>
                </div>

                <div className="philosophy-card">
                  <div className="checkmark-wrapper">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                  <div className="philosophy-card-content">
                    <h3>Tailored Working Professional Fitness</h3>
                    <p>Flexible scheduling options designed to align perfectly with high-intensity corporate calendars.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Our Programs Section */}
        <section className="programs" id="services">
          <div className="container">
            <div className="section-header reveal-item">
              <h2 className="section-title">Our Programs</h2>
              <div className="section-divider">
                <div className="divider-line teal"></div>
                <div className="divider-line orange"></div>
              </div>
              <p className="section-subtitle">
                Flexible fitness solutions designed for your lifestyle, delivered right to your doorstep.
              </p>
              
              {/* Slider Navigation Buttons */}
              <div className="flex justify-center gap-3 mt-6">
                <button
                  onClick={() => scrollPrograms("left")}
                  className="programs-nav-btn"
                  aria-label="Scroll left"
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                  </svg>
                </button>
                <button
                  onClick={() => scrollPrograms("right")}
                  className="programs-nav-btn"
                  aria-label="Scroll right"
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Slider scroll container */}
            <div
              ref={sliderRef}
              onScroll={handleProgramsScroll}
              className="programs-slider-container reveal-item"
            >
              {extendedPrograms.map((program, idx) => (
                <div
                  key={`${program.id}-${idx}`}
                  className={`program-card !p-0 overflow-hidden snap-start shrink-0 w-[80vw] sm:w-[320px] md:w-[calc((100%-24px)/2.25)] lg:w-[calc((100%-48px)/3.25)] flex flex-col ${
                    program.isSpecial ? "special-card" : ""
                  }`}
                >
                  {/* Top image integration */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden rounded-t-[11px] border-b border-slate-100">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 30vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  
                  {/* Content container */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="program-icon-box">
                      {program.icon}
                    </div>
                    <h3 className="mb-4 text-[#0A2239] text-xl font-bold tracking-tight">{program.title}</h3>
                    <ul className="program-bullets mt-auto flex flex-col gap-3">
                      {program.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-500">
                          <svg viewBox="0 0 24 24" className={`${program.bulletColor} w-4 h-4 mt-0.5 shrink-0`} fill="currentColor">
                            {program.bulletColor === "bullet-teal" ? (
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            ) : (
                              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                            )}
                          </svg>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="programs-dots reveal-item">
              {Array.from({ length: programs.length }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToProgramCard(idx)}
                  className={`programs-dot ${activeDot === idx ? "active" : ""}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="section-footer-link reveal-item mt-10">
              <a href="#contact" className="cta-link-orange">
                Book ₹299 Demo Now
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 4l-1.41 1.41L15.17 10H4v2h11.17l-4.58 4.59L12 18l6-6-6-6z" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Quality Standards Section */}
        <section className="standards" id="standards">
          <div className="glow-blur glow-blur-4"></div>
          <div className="container">
            <div className="section-header reveal-item">
              <h2 className="section-title">Our Quality Standards</h2>
              <div className="section-divider">
                <div className="divider-line teal"></div>
                <div className="divider-line orange"></div>
              </div>
              <p className="section-subtitle">
                Elite health protocols engineered for fast, safe, and measurable results.
              </p>
            </div>

            <div className="stats-grid">
              <div className="stat-item reveal-item">
                <div className="stat-number">60</div>
                <div className="stat-label">Minutes Per Session</div>
              </div>
              <div className="stat-item reveal-item delay-100">
                <div className="stat-number">100</div>
                <div className="stat-label">Certified Trainers</div>
              </div>
              <div className="stat-item reveal-item delay-200">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support Available</div>
              </div>
            </div>

            <div className="standards-grid">
              {/* Results-Driven Progression Card */}
              <div className="standards-card reveal-item">
                <div className="standards-card-header">
                  <div className="standards-card-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                  </div>
                  <h3>Results-Driven Progression</h3>
                </div>
                <ul className="standards-list">
                  <li>
                    <div className="standards-list-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="standards-list-text">
                      <h4>Personalized Fitness Assessments</h4>
                      <p>Full biological intake, joint range check, and heart rate tracking on day one.</p>
                    </div>
                  </li>
                  <li>
                    <div className="standards-list-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="standards-list-text">
                      <h4>Fat-Loss Tracking & Safe Form</h4>
                      <p>Weekly metrics assessment targeting safe muscle conditioning and structural alignment.</p>
                    </div>
                  </li>
                  <li>
                    <div className="standards-list-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="standards-list-text">
                      <h4>Customized Metabolic Scaling</h4>
                      <p>Exercises dynamically configured to match daily energy levels and recovery indicators.</p>
                    </div>
                  </li>
                  <li>
                    <div className="standards-list-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="standards-list-text">
                      <h4>Biometric Progress Audits</h4>
                      <p>Frequent physical performance updates to adjust nutrition guidelines and workload metrics.</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Premium Concierge Service Card */}
              <div className="standards-card reveal-item delay-100">
                <div className="standards-card-header">
                  <div className="standards-card-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-2 14.5L6 13l1.41-1.41L10 14.17l6.59-6.59L18 9l-8 7.5z" />
                    </svg>
                  </div>
                  <h3>Premium Concierge Service</h3>
                </div>
                <ul className="standards-list">
                  <li>
                    <div className="standards-list-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="standards-list-text">
                      <h4>Elite Trainer Punctuality</h4>
                      <p>Strict prompt arrival rules—we value your busy calendar above everything.</p>
                    </div>
                  </li>
                  <li>
                    <div className="standards-list-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="standards-list-text">
                      <h4>Zero-Equipment Hassle</h4>
                      <p>We supply all essential gear (mats, bands, blocks) for a complete workout.</p>
                    </div>
                  </li>
                  <li>
                    <div className="standards-list-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="standards-list-text">
                      <h4>Custom Space Optimization</h4>
                      <p>No large workout spaces needed. We optimize our coaching to fit your specific room sizes.</p>
                    </div>
                  </li>
                  <li>
                    <div className="standards-list-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <div className="standards-list-text">
                      <h4>Continuous Skill Vetting</h4>
                      <p>Ongoing trainer upgrades in kinesiology, posture, and rehabilitation protocols.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="section-footer-link reveal-item">
              <a href="#contact" className="cta-link-orange">
                Book ₹299 Demo Now
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 4l-1.41 1.41L15.17 10H4v2h11.17l-4.58 4.59L12 18l6-6-6-6z" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Trainer Network */}
        <section className="careers" id="careers">
          <div className="container">
            <div className="section-header reveal-item">
              <h2 className="section-title">Join Our Trainer Network</h2>
              <div className="section-divider">
                <div className="divider-line teal"></div>
                <div className="divider-line orange"></div>
              </div>
              <p className="section-subtitle">
                Are you a certified fitness trainer looking to make a real impact? Join XCoachKart's professional coaching team.
              </p>
            </div>

            <div className="careers-grid">
              
              <div className="careers-card reveal-item">
                <h3>Why Join XCoachKart?</h3>
                <ul className="careers-list">
                  <li>
                    <svg viewBox="0 0 24 24" className="bullet-teal" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <span>
                      <strong>Competitive Compensation:</strong> Competitive rates and rewards for punctuality and client retention.
                    </span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" className="bullet-teal" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <span>
                      <strong>Professional Development:</strong> Continuous coaching upgrades in kinesiology and client biomechanics.
                    </span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" className="bullet-teal" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <span>
                      <strong>Hassle-Free Scheduling:</strong> We handle marketing, bookings, and scheduling. You focus strictly on training.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="careers-card reveal-item delay-100">
                <h3>Requirements</h3>
                <ul className="careers-list">
                  <li>
                    <svg viewBox="0 0 24 24" className="bullet-orange" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <span>Valid Fitness Certification (ACE, Gold's Gym, K11, B.P.Ed, or equivalent).</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" className="bullet-orange" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <span>Minimum 1-2 years of client handling or fitness center experience.</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" className="bullet-orange" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <span>Own transport vehicle (Two-wheeler preferred) for travel across Delhi NCR.</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/918595596066?text=Hi%20XCoachKart!%20I%20am%20a%20certified%20trainer%20and%20I%27d%20like%20to%20apply%20to%20join%20your%20network."
                  className="btn btn-primary w-full sm:w-auto min-h-[48px]"
                  id="careersApplyBtn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply Now via WhatsApp
                </a>
              </div>

            </div>
          </div>
        </section>

        <Testimonials />

        <BookingForm />
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            
            <div className="footer-brand">
              <a href="#home" className="logo">
                <div className="flex items-center space-x-0 whitespace-nowrap">
                  <div className="w-[76px] h-[76px] flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 100 100" width="76" height="76" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="footerBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#0E8A9A" />
                          <stop offset="40%" stopColor="#0D9488" />
                          <stop offset="100%" stopColor="#FFFFFF" />
                        </linearGradient>
                        <linearGradient id="footerHeadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0E8A9A" />
                          <stop offset="100%" stopColor="#0D9488" />
                        </linearGradient>
                        <clipPath id="footerHeadClip">
                          <circle cx="50" cy="18" r="10" />
                        </clipPath>
                      </defs>
                      <line x1="28" y1="30" x2="72" y2="80" stroke="url(#footerBodyGrad)" strokeWidth="13" strokeLinecap="round" />
                      <line x1="72" y1="30" x2="28" y2="80" stroke="url(#footerBodyGrad)" strokeWidth="13" strokeLinecap="round" />
                      <g clipPath="url(#footerHeadClip)">
                        <circle cx="50" cy="18" r="10" fill="#FF5500" />
                        <circle cx="52.5" cy="20.5" r="10" fill="url(#footerHeadGrad)" />
                      </g>
                    </svg>
                  </div>
                  <span className="logo-text text-white font-extrabold whitespace-nowrap leading-none text-3xl sm:text-[2.5rem] tracking-tight">
                    Coach<span>Kart</span>
                  </span>
                </div>
              </a>
              <p className="footer-desc">
                Premium professional fitness coaching delivered directly to your doorstep.
              </p>
              <div className="footer-socials">
                <a
                  href="https://www.facebook.com/share/1EL7MtDFJY/"
                  className="social-link"
                  aria-label="Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h2V1H13c-2.8 0-5 2.2-5 5v2z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/xcoachkart?igsh=MTE1cjFqcGVza2xjYg=="
                  className="social-link"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/xcoachkart/"
                  className="social-link"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a
                  href="https://in.pinterest.com/xcoachkart/"
                  className="social-link"
                  aria-label="Pinterest"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.946-.199-2.399.041-3.434.218-.944 1.407-5.906 1.407-5.906s-.359-.714-.359-1.77c0-1.657.959-2.895 2.153-2.895 1.015 0 1.506.76 1.506 1.674 0 1.02-.65 2.547-.983 3.963-.28.1.184.821.579.821 1.91 0 3.379-2.008 3.379-4.908 0-2.565-1.845-4.359-4.739-4.359-3.23 0-5.122 2.417-5.122 4.915 0 .973.375 2.017.843 2.583.093.113.106.212.078.324-.085.353-.276 1.121-.314 1.278-.05.21-.166.255-.383.155-1.428-.66-2.321-2.73-2.321-4.399 0-3.585 2.607-6.877 7.513-6.877 3.944 0 7.009 2.81 7.009 6.567 0 3.918-2.469 7.072-5.898 7.072-1.152 0-2.234-.597-2.605-1.304l-.71 2.709c-.257.986-.952 2.221-1.417 2.973 1.127.348 2.322.538 3.563.538 6.621 0 11.988-5.367 11.988-11.987C23.98 5.367 18.613 0 12.017 0z"/>
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@XcoachKart"
                  className="social-link"
                  aria-label="YouTube"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M23.498 6.163c-.272-.98-1.09-1.755-2.115-2.013C19.516 3.5 12 3.5 12 3.5s-7.516 0-9.383.65c-1.025.258-1.843 1.033-2.115 2.013C0 7.973 0 12 0 12s0 4.028.502 5.837c.272.98.109 1.755 2.115 2.013C4.484 20.5 12 20.5 12 20.5s7.516 0 9.383-.65c1.025-.258 1.843-1.033 2.115-2.013C24 16.028 24 12 24 12s0-4.027-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-nav">
              <h4>Quick Links</h4>
              <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#about">About Us</a>
                <a href="#services">Our Programs</a>
                <a href="#standards">Quality Standards</a>
                <a href="#careers">Careers (Trainers)</a>
                <a href="#contact">Contact Us</a>
              </div>
            </div>

            <div className="footer-nav">
              <h4>Our Programs</h4>
              <div className="footer-links">
                <a href="#services">Personal Training</a>
                <a href="#services">Society Group Training</a>
                <a href="#services">Family Fitness</a>
                <a href="#services">Kids Fit Club</a>
                <a href="#services">Yoga & Zumba</a>
                <a href="#services">Sports Coaching</a>
              </div>
            </div>

          </div>

          <div className="footer-bottom">
            <p>
              © 2026 XCoachKart. All rights reserved. | Professional Fitness Coaching Delivered To Your Doorstep
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />

      {/* Mobile Sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/80 p-4 shadow-[0_-8px_24px_rgba(10,34,57,0.08)] flex flex-col items-center gap-1 md:hidden">
        <a 
          href="#contact" 
          className="btn btn-primary pulse-btn w-full py-3.5 text-center text-sm font-bold uppercase tracking-wide min-h-[48px] rounded-full"
          id="heroBookBtnSticky"
        >
          Book ₹299 Demo Session
        </a>
        <span className="text-[10px] text-slate-500/90 font-medium tracking-wide">
          ✨ Verified Setup — Instant Trainer Assignment via WhatsApp
        </span>
      </div>
    </>
  );
}

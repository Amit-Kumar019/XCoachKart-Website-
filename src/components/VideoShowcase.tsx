"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface VideoItem {
  title: string;
  youtubeId: string;
}

const VIDEOS: VideoItem[] = [
  {
    title: "Acupuncture Therapy for Stress Relief",
    youtubeId: "-4DvwQwU2DY",
  },
  {
    title: "Make Fitness as Normal as Brushing Your Teeth",
    youtubeId: "vZY5DvPCzkg",
  },
  {
    title: "Your Health Is Your Real Biological Capital",
    youtubeId: "dqv6jnUd86s",
  },
  {
    title: "3 Signs You Need the Office Recovery Plan",
    youtubeId: "HPdjwR0RSeo",
  },
  {
    title: "One to One Personal Training Without Gym Equipment",
    youtubeId: "Gh1nGyHKBjE",
  },
  {
    title: "Book a Personal Training Demo at Home for Just ₹299",
    youtubeId: "wgVXEdgZGa4",
  },
  {
    title: "Sujok Acupuncture/Acupressure Therapy at Home",
    youtubeId: "52xpeUfazIg",
  },
  {
    title: "Try a Demo Personal Training Session at Home",
    youtubeId: "_5Vdc9jpg0Q",
  },
];

function VideoCard({ video, onClick }: { video: VideoItem; onClick: () => void }) {
  const [imgSrc, setImgSrc] = useState(
    `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`
  );

  return (
    <div
      className="group relative h-full cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-[0_4px_20px_rgba(10,34,57,0.03)] hover:shadow-[0_12px_32px_rgba(10,34,57,0.08)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
      onClick={onClick}
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        <Image
          src={imgSrc}
          alt={`${video.title} thumbnail`}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          onError={() => {
            setImgSrc(`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`);
          }}
        />

        {/* Glassmorphic Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors duration-300">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg group-hover:scale-110 group-hover:bg-white/40 group-hover:border-white/50 transition-all duration-300">
            <svg
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="currentColor"
              className="ml-1"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Video Title Details */}
      <div className="p-5 border-t border-slate-50 flex-grow flex items-center">
        <h3 className="text-[#0A2239] font-extrabold text-sm tracking-tight leading-snug group-hover:text-[#0D9488] transition-colors duration-300">
          {video.title}
        </h3>
      </div>
    </div>
  );
}

export default function VideoShowcase() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  // Close modal when Escape key is pressed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedVideo(null);
      }
    };

    if (selectedVideo) {
      window.addEventListener("keydown", handleKeyDown);
      // Prevent scrolling when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedVideo]);

  return (
    <section className="video-showcase py-20 bg-white overflow-hidden" id="videos">
      {/* Self-contained CSS Marquee Injection */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover,
        .animate-marquee.paused {
          animation-play-state: paused;
        }
      ` }} />

      <div className="container mx-auto px-6 mb-12">
        {/* Section Header */}
        <div className="section-header text-center max-w-3xl mx-auto reveal-item">
          <h2 className="section-title text-4xl font-extrabold text-[#0A2239] mb-4 tracking-tight">
            Learn Through Videos
          </h2>
          <div className="section-divider flex justify-center items-center gap-1.5 mb-6">
            <div className="divider-line w-8 h-[3px] rounded-full bg-[#0D9488]"></div>
            <div className="divider-line w-8 h-[3px] rounded-full bg-[#FF5500]"></div>
          </div>
          <p className="section-subtitle text-lg text-slate-500 leading-relaxed font-medium">
            Explore our home fitness sessions, personal training demos, and custom workout routines led by certified elite trainers.
          </p>
        </div>
      </div>

      {/* Infinite Auto-scrolling Carousel Container */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left & Right Soft Fade Gradients */}
        <div className="absolute inset-y-0 left-0 w-12 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-12 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling flex row */}
        <div className={`flex animate-marquee gap-6 hover:[animation-play-state:paused] ${selectedVideo ? 'paused [animation-play-state:paused]' : ''}`}>
          {/* Duplicate the mapped array inside the row container for seamless infinite loops */}
          {[...VIDEOS, ...VIDEOS].map((video, idx) => (
            <div
              key={`video-${video.youtubeId}-${idx}`}
              className="w-[280px] md:w-[320px] flex-shrink-0 select-none"
            >
              <VideoCard video={video} onClick={() => setSelectedVideo(video)} />
            </div>
          ))}
        </div>
      </div>

      {/* Modal Iframe Player */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.5)] border border-white/10"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking video itself
          >
            {/* Top Close Button bar */}
            <button
              className="absolute -top-10 right-0 flex items-center gap-1.5 text-white/80 hover:text-white transition-colors text-sm font-bold tracking-wider cursor-pointer"
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video player"
            >
              Close
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Dynamic Iframe Embed */}
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&modestbranding=1&rel=0`}
              title={selectedVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

type UnitSystem = "metric" | "imperial";

interface BmiCategoryInfo {
  name: string;
  badgeClass: string;
  description: string;
}

export default function BmiPage() {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("metric");

  // Metric values
  const [heightCm, setHeightCm] = useState<number>(170);
  const [weightKg, setWeightKg] = useState<number>(70);

  // Imperial values
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(7);
  const [weightLbs, setWeightLbs] = useState<number>(150);

  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<BmiCategoryInfo | null>(null);
  const [healthyRangeMsg, setHealthyRangeMsg] = useState<string>("");

  const handleUnitSystemChange = (system: UnitSystem) => {
    if (system === unitSystem) return;

    if (system === "imperial") {
      const totalInches = heightCm / 2.54;
      const ft = Math.floor(totalInches / 12);
      const inch = Math.round(totalInches % 12);
      const lbs = Math.round(weightKg * 2.20462);

      setHeightFt(Math.max(3, Math.min(8, ft)));
      setHeightIn(Math.max(0, Math.min(11, inch)));
      setWeightLbs(Math.max(50, Math.min(400, lbs)));
    } else {
      const totalInches = heightFt * 12 + heightIn;
      const cm = Math.round(totalInches * 2.54);
      const kg = Math.round(weightLbs / 2.20462);

      setHeightCm(Math.max(100, Math.min(220, cm)));
      setWeightKg(Math.max(30, Math.min(180, kg)));
    }

    setUnitSystem(system);
  };

  useEffect(() => {
    let calculatedBmi = 0;

    if (unitSystem === "metric") {
      if (heightCm > 0) {
        const heightM = heightCm / 100;
        calculatedBmi = weightKg / (heightM * heightM);
      }
    } else {
      const totalInches = heightFt * 12 + heightIn;
      if (totalInches > 0) {
        calculatedBmi = (weightLbs / (totalInches * totalInches)) * 703;
      }
    }

    if (calculatedBmi > 0 && isFinite(calculatedBmi)) {
      const formattedBmi = Math.round(calculatedBmi * 10) / 10;
      setBmi(formattedBmi);
      setCategory(getBmiCategory(formattedBmi));
      setHealthyRangeMsg(calculateHealthyRange());
    } else {
      setBmi(null);
      setCategory(null);
      setHealthyRangeMsg("");
    }
  }, [unitSystem, heightCm, weightKg, heightFt, heightIn, weightLbs]);

  const getBmiCategory = (score: number): BmiCategoryInfo => {
    if (score < 18.5) {
      return {
        name: "Underweight",
        badgeClass: "bg-blue-50/80 text-blue-600 border-blue-200",
        description: "Your BMI is slightly below the recommended range. Our certified doorstep coaches can customize a muscle-toning and nutrition guide for healthy weight conditioning.",
      };
    } else if (score >= 18.5 && score <= 24.9) {
      return {
        name: "Normal Weight",
        badgeClass: "bg-teal-50/80 text-[#0D9488] border-teal-200/50",
        description: "Fantastic job! You are in the ideal weight range. Let's keep that momentum going with a custom strength, stamina, or flexibility plan.",
      };
    } else if (score >= 25.0 && score <= 29.9) {
      return {
        name: "Overweight",
        badgeClass: "bg-amber-50/80 text-amber-600 border-amber-200",
        description: "Your BMI is slightly elevated. Structural fitness adjustments happen one day at a time. Our Delhi NCR doorstep coaches specialize in customized fat-loss protocols.",
      };
    } else {
      return {
        name: "Obese",
        badgeClass: "bg-red-50/80 text-red-600 border-red-200",
        description: "Your BMI is within the higher range. Let's work together to bring it back to a comfortable level with safe, low-impact conditioning exercises in your own living room.",
      };
    }
  };

  const calculateHealthyRange = (): string => {
    if (unitSystem === "metric") {
      const heightM = heightCm / 100;
      const minKg = Math.round(18.5 * heightM * heightM * 10) / 10;
      const maxKg = Math.round(24.9 * heightM * heightM * 10) / 10;
      return `${minKg} kg - ${maxKg} kg`;
    } else {
      const totalInches = heightFt * 12 + heightIn;
      const minLbs = Math.round(((18.5 * totalInches * totalInches) / 703) * 10) / 10;
      const maxLbs = Math.round(((24.9 * totalInches * totalInches) / 703) * 10) / 10;
      return `${minLbs} lbs - ${maxLbs} lbs`;
    }
  };

  const getNeedleRotation = (): number => {
    if (!bmi) return -90;
    const minBmi = 12;
    const maxBmi = 40;
    const clampedBmi = Math.max(minBmi, Math.min(maxBmi, bmi));
    const percentage = (clampedBmi - minBmi) / (maxBmi - minBmi);
    return -90 + percentage * 180;
  };

  const needleRotation = getNeedleRotation();

  // Dynamic percentages for slider backgrounds
  const heightCmPercent = ((heightCm - 100) / 120) * 100;
  const weightKgPercent = ((weightKg - 30) / 150) * 100;
  const heightFtPercent = ((heightFt - 3) / 5) * 100;
  const heightInPercent = (heightIn / 11) * 100;
  const weightLbsPercent = ((weightLbs - 50) / 350) * 100;

  return (
    <>
      <Header />

      <main className="min-h-screen pt-20 bg-gradient-to-tr from-slate-50 to-white flex flex-col justify-between">
        
        {/* Main 50/50 Desktop Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 flex-grow min-h-[calc(100vh-80px)]">
          
          {/* Left Column (The Calculator Dashboard) */}
          <div className="p-8 sm:p-12 lg:p-16 bg-slate-50/50 flex flex-col justify-center max-w-2xl mx-auto w-full space-y-8">
            
            {/* Header Titles */}
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#FF5500] tracking-widest uppercase block mb-1">
                Health Intelligence
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2239] tracking-tight">
                Calculate Your BMI
              </h1>
              <div className="flex items-center gap-1.5 pt-1">
                <div className="h-[3px] w-8 rounded-full bg-[#0D9488]"></div>
                <div className="h-[3px] w-8 rounded-full bg-[#FF5500]"></div>
              </div>
            </div>

            {/* Pill-Shaped Switch Unit Selector */}
            <div className="relative flex p-1 bg-slate-100 rounded-full w-full max-w-[280px] border border-slate-200/30">
              <div 
                className="absolute top-1 bottom-1 bg-white rounded-full shadow-sm transition-all duration-300 ease-out"
                style={{
                  left: unitSystem === "metric" ? "4px" : "calc(50% + 2px)",
                  width: "calc(50% - 6px)"
                }}
              />
              <button
                onClick={() => handleUnitSystemChange("metric")}
                className="relative z-10 flex-1 py-2 text-xs font-bold rounded-full text-center transition-colors duration-200 outline-none"
                style={{ color: unitSystem === "metric" ? "#0A2239" : "#64748B" }}
              >
                Metric
              </button>
              <button
                onClick={() => handleUnitSystemChange("imperial")}
                className="relative z-10 flex-1 py-2 text-xs font-bold rounded-full text-center transition-colors duration-200 outline-none"
                style={{ color: unitSystem === "imperial" ? "#0A2239" : "#64748B" }}
              >
                Imperial
              </button>
            </div>

            {/* Form Controls - Stretched-Fix Input Cards */}
            <div className="space-y-5">
              {unitSystem === "metric" ? (
                <>
                  {/* Height Card Container */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/50 space-y-4">
                    <div className="flex justify-between items-center">
                      <label htmlFor="heightCmInput" className="text-xs font-black uppercase tracking-wider text-slate-400">
                        Height
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          id="heightCmInput"
                          min="100"
                          max="220"
                          value={heightCm}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setHeightCm(isNaN(val) ? 100 : Math.max(100, Math.min(220, val)));
                          }}
                          className="w-20 px-3 py-1.5 text-center font-extrabold text-[#0A2239] bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 outline-none transition-all text-sm"
                        />
                        <span className="text-xs font-bold text-slate-400">cm</span>
                      </div>
                    </div>
                    
                    <input
                      type="range"
                      min="100"
                      max="220"
                      value={heightCm}
                      onChange={(e) => setHeightCm(parseInt(e.target.value))}
                      className="appearance-none h-2 w-full rounded-lg outline-none cursor-pointer
                        [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#0D9488] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-110
                        [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#0D9488] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:transition-all [&::-moz-range-thumb]:hover:scale-110"
                      style={{
                        background: `linear-gradient(to right, #0D9488 0%, #0D9488 ${heightCmPercent}%, #E2E8F0 ${heightCmPercent}%, #E2E8F0 100%)`
                      }}
                    />
                  </div>

                  {/* Weight Card Container */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/50 space-y-4">
                    <div className="flex justify-between items-center">
                      <label htmlFor="weightKgInput" className="text-xs font-black uppercase tracking-wider text-slate-400">
                        Weight
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          id="weightKgInput"
                          min="30"
                          max="180"
                          value={weightKg}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setWeightKg(isNaN(val) ? 30 : Math.max(30, Math.min(180, val)));
                          }}
                          className="w-20 px-3 py-1.5 text-center font-extrabold text-[#0A2239] bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 outline-none transition-all text-sm"
                        />
                        <span className="text-xs font-bold text-slate-400">kg</span>
                      </div>
                    </div>
                    
                    <input
                      type="range"
                      min="30"
                      max="180"
                      value={weightKg}
                      onChange={(e) => setWeightKg(parseInt(e.target.value))}
                      className="appearance-none h-2 w-full rounded-lg outline-none cursor-pointer
                        [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#0D9488] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-110
                        [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#0D9488] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:transition-all [&::-moz-range-thumb]:hover:scale-110"
                      style={{
                        background: `linear-gradient(to right, #0D9488 0%, #0D9488 ${weightKgPercent}%, #E2E8F0 ${weightKgPercent}%, #E2E8F0 100%)`
                      }}
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Imperial Height Dual Sliders Card */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/50 space-y-6">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                        Height
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          id="heightFtInput"
                          min="3"
                          max="8"
                          value={heightFt}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setHeightFt(isNaN(val) ? 3 : Math.max(3, Math.min(8, val)));
                          }}
                          className="w-14 px-2 py-1.5 text-center font-extrabold text-[#0A2239] bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0D9488] outline-none text-sm"
                        />
                        <span className="text-xs font-bold text-slate-400 mr-2">ft</span>
                        <input
                          type="number"
                          id="heightInInput"
                          min="0"
                          max="11"
                          value={heightIn}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setHeightIn(isNaN(val) ? 0 : Math.max(0, Math.min(11, val)));
                          }}
                          className="w-14 px-2 py-1.5 text-center font-extrabold text-[#0A2239] bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0D9488] outline-none text-sm"
                        />
                        <span className="text-xs font-bold text-slate-400">in</span>
                      </div>
                    </div>

                    {/* Feet Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-bold text-slate-400">
                        <span>FEET</span>
                        <span>{heightFt} ft</span>
                      </div>
                      <input
                        type="range"
                        min="3"
                        max="8"
                        value={heightFt}
                        onChange={(e) => setHeightFt(parseInt(e.target.value))}
                        className="appearance-none h-2 w-full rounded-lg outline-none cursor-pointer
                          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#0D9488] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md
                          [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#0D9488] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-md"
                        style={{
                          background: `linear-gradient(to right, #0D9488 0%, #0D9488 ${heightFtPercent}%, #E2E8F0 ${heightFtPercent}%, #E2E8F0 100%)`
                        }}
                      />
                    </div>

                    {/* Inches Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-bold text-slate-400">
                        <span>INCHES</span>
                        <span>{heightIn} in</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="11"
                        value={heightIn}
                        onChange={(e) => setHeightIn(parseInt(e.target.value))}
                        className="appearance-none h-2 w-full rounded-lg outline-none cursor-pointer
                          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#0D9488] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md
                          [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#0D9488] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-md"
                        style={{
                          background: `linear-gradient(to right, #0D9488 0%, #0D9488 ${heightInPercent}%, #E2E8F0 ${heightInPercent}%, #E2E8F0 100%)`
                        }}
                      />
                    </div>
                  </div>

                  {/* Weight Card Container */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-200/50 space-y-4">
                    <div className="flex justify-between items-center">
                      <label htmlFor="weightLbsInput" className="text-xs font-black uppercase tracking-wider text-slate-400">
                        Weight
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          id="weightLbsInput"
                          min="50"
                          max="400"
                          value={weightLbs}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setWeightLbs(isNaN(val) ? 50 : Math.max(50, Math.min(400, val)));
                          }}
                          className="w-20 px-3 py-1.5 text-center font-extrabold text-[#0A2239] bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10 outline-none transition-all text-sm"
                        />
                        <span className="text-xs font-bold text-slate-400">lbs</span>
                      </div>
                    </div>
                    
                    <input
                      type="range"
                      min="50"
                      max="400"
                      value={weightLbs}
                      onChange={(e) => setWeightLbs(parseInt(e.target.value))}
                      className="appearance-none h-2 w-full rounded-lg outline-none cursor-pointer
                        [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#0D9488] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-110
                        [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#0D9488] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:transition-all [&::-moz-range-thumb]:hover:scale-110"
                      style={{
                        background: `linear-gradient(to right, #0D9488 0%, #0D9488 ${weightLbsPercent}%, #E2E8F0 ${weightLbsPercent}%, #E2E8F0 100%)`
                      }}
                    />
                  </div>
                </>
              )}
            </div>

            {/* Isolate Result Gauge & Eliminate Overlap */}
            {bmi && category ? (
              <div className="space-y-6 pt-6 border-t border-slate-200/60 w-full flex flex-col items-center">
                
                {/* Result Title */}
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Your Calculation Result
                </span>

                {/* SVG Gauge block centered */}
                <div className="flex flex-col items-center justify-center space-y-4 w-full">
                  <div className="w-full max-w-[240px] flex justify-center">
                    <svg viewBox="0 0 200 110" className="overflow-visible w-full max-w-[210px]">
                      <defs>
                        <linearGradient id="bmiGradientFinalRedesign" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="23.2%" stopColor="#3B82F6" />
                          <stop offset="23.2%" stopColor="#0D9488" />
                          <stop offset="46.4%" stopColor="#0D9488" />
                          <stop offset="46.4%" stopColor="#F59E0B" />
                          <stop offset="64.3%" stopColor="#F59E0B" />
                          <stop offset="64.3%" stopColor="#EF4444" />
                          <stop offset="100%" stopColor="#EF4444" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 20 100 A 80 80 0 0 1 180 100"
                        fill="none"
                        stroke="#F1F5F9"
                        strokeWidth="14"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 20 100 A 80 80 0 0 1 180 100"
                        fill="none"
                        stroke="url(#bmiGradientFinalRedesign)"
                        strokeWidth="14"
                        strokeLinecap="round"
                      />
                      {/* Bouncy Speedometer Needle */}
                      <g
                        className="transition-transform duration-[1200ms] cubic-bezier(0.34, 1.56, 0.64, 1)"
                        style={{
                          transform: `rotate(${needleRotation}deg)`,
                          transformOrigin: "100px 100px"
                        }}
                      >
                        <polygon points="97,100 103,100 100,20" fill="#0A2239" />
                        <circle cx="100" cy="100" r="9" fill="#0A2239" />
                        <circle cx="100" cy="100" r="3.5" fill="#FFFFFF" />
                      </g>
                    </svg>
                  </div>

                  {/* Large BMI Score text block sits cleanly below the SVG arc */}
                  <div className="text-center space-y-1 pt-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Your BMI Score</span>
                    <span className="text-5xl font-black text-[#0A2239] tracking-tight block">
                      {bmi}
                    </span>
                  </div>

                  {/* Status Pill Badge */}
                  <div className="flex justify-center">
                    <span className={`inline-flex px-4 py-1 text-xs font-black rounded-full border shadow-sm ${category.badgeClass}`}>
                      {category.name}
                    </span>
                  </div>
                </div>

                {/* High-Converting CTA Box Container Card */}
                <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4 text-center w-full max-w-md">
                  <p className="text-slate-600 text-xs leading-relaxed max-w-sm mx-auto">
                    {category.description}
                  </p>

                  {healthyRangeMsg && (
                    <div className="text-[11px] text-slate-400 font-bold pt-3 border-t border-slate-100">
                      Healthy weight for your height: <strong className="text-[#0D9488] font-black">{healthyRangeMsg}</strong>
                    </div>
                  )}

                  <div className="pt-2">
                    <a
                      href="/#contact"
                      className="block w-full py-4 bg-[#FF5500] hover:bg-[#D84800] text-white font-extrabold text-sm rounded-xl text-center shadow-[0_8px_20px_-4px_rgba(255,85,0,0.3)] hover:shadow-[0_12px_24px_-4px_rgba(255,85,0,0.4)] active:translate-y-0.5 transition-all duration-200 outline-none animate-[pulse-ring_2.5s_infinite]"
                    >
                      Book ₹299 Doorstep Session
                    </a>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mt-3">
                      ⚡ Vetted Certified Personal Coaches Delhi NCR
                    </span>
                  </div>
                </div>

              </div>
            ) : null}

          </div>

          {/* Right Column (Premium Visual Split) */}
          <div className="relative min-h-[500px] lg:min-h-0 bg-slate-950 overflow-hidden flex items-end">
            
            {/* Background Trainer Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/hero_fitness.png"
                alt="CoachKart custom home wellness personal training sessions"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent"></div>
            </div>

            {/* Positional Frosted Glass Card Hook */}
            <div className="relative z-10 m-8 sm:m-12 w-full max-w-md backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl text-white space-y-4">
              <span className="text-[9px] uppercase font-black tracking-widest text-[#FF5500] bg-white/15 px-3 py-1 rounded-full inline-block">
                CoachKart Protocol
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                Your Health Journey Starts with Data
              </h2>
              <p className="text-xs text-slate-100/90 leading-relaxed font-normal">
                Baseline biological indicators are the foundation. Our certified doorstep coaches in Delhi NCR will translate your metrics into customized physical conditioning and metabolic scaling protocols in your own space.
              </p>
              <div className="flex items-center gap-2.5 pt-2 text-xs font-bold text-[#0D9488]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488] shadow-sm animate-ping"></span>
                <span className="text-white">Home Assessed. Goal Focused. Personal Experience.</span>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Footer Block */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            
            <div className="footer-brand">
              <a href="/#home" className="logo">
                <div className="flex items-center space-x-0 whitespace-nowrap">
                  <div className="w-[76px] h-[76px] flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 100 100" width="76" height="76" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="footerBodyGradFinal" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#0E8A9A" />
                          <stop offset="40%" stopColor="#0D9488" />
                          <stop offset="100%" stopColor="#FFFFFF" />
                        </linearGradient>
                        <linearGradient id="footerHeadGradFinal" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0E8A9A" />
                          <stop offset="100%" stopColor="#0D9488" />
                        </linearGradient>
                        <clipPath id="footerHeadClipFinal">
                          <circle cx="50" cy="18" r="10" />
                        </clipPath>
                      </defs>
                      <line x1="28" y1="30" x2="72" y2="80" stroke="url(#footerBodyGradFinal)" strokeWidth="13" strokeLinecap="round" />
                      <line x1="72" y1="30" x2="28" y2="80" stroke="url(#footerBodyGradFinal)" strokeWidth="13" strokeLinecap="round" />
                      <g clipPath="url(#footerHeadClipFinal)">
                        <circle cx="50" cy="18" r="10" fill="#FF5500" />
                        <circle cx="52.5" cy="20.5" r="10" fill="url(#footerHeadGradFinal)" />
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
                <a href="/#home">Home</a>
                <a href="/#about">About Us</a>
                <a href="/#services">Our Programs</a>
                <a href="/#standards">Quality Standards</a>
                <a href="/#careers">Careers (Trainers)</a>
                <a href="/#contact">Contact Us</a>
              </div>
            </div>

            <div className="footer-nav">
              <h4>Our Programs</h4>
              <div className="footer-links">
                <a href="/#services">Personal Training</a>
                <a href="/#services">Society Group Training</a>
                <a href="/#services">Family Fitness</a>
                <a href="/#services">Kids Fit Club</a>
                <a href="/#services">Yoga & Zumba</a>
                <a href="/#services">Sports Coaching</a>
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
          href="/#contact" 
          className="btn btn-primary w-full py-3.5 text-center text-sm font-bold uppercase tracking-wide min-h-[48px] rounded-full"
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

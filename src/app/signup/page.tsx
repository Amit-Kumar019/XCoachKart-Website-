"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUpSchema } from "@/lib/zod-schemas";
import "./signup.css";

export default function SignUpPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const password = formData.password;
  const criteria = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setServerError(null);
    setErrors({});

    const result = signUpSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: { [key: string]: string } = {};
      result.error.issues.forEach((err) => {
        if (err.path && err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      setIsLoading(false);

      const firstErrorField = Object.keys(fieldErrors)[0];
      const element = document.getElementById(firstErrorField);
      if (element) {
        element.focus();
      }
      return;
    }

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(data.error || "Failed to register. Please try again.");
      } else {
        router.push("/signin?registered=true");
      }
    } catch (err) {
      setServerError("An error occurred. Please check your network connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#F8FAFC] via-[#F0FDF4] to-[#E0F2FE] py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-10 bg-white/80 backdrop-blur-md p-10 sm:p-12 rounded-2xl shadow-xl border border-gray-100/50">

        {/* Header/Branding */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center space-x-1 justify-center group mb-6">
            <div className="w-[50px] h-[50px] flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 duration-300">
              <svg viewBox="0 0 100 100" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="signupLogoBody" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0E8A9A" />
                    <stop offset="40%" stopColor="#0D9488" />
                    <stop offset="100%" stopColor="#0A2239" />
                  </linearGradient>
                  <linearGradient id="signupLogoHead" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0E8A9A" />
                    <stop offset="100%" stopColor="#0D9488" />
                  </linearGradient>
                  <clipPath id="signupLogoClip">
                    <circle cx="50" cy="18" r="10" />
                  </clipPath>
                </defs>
                <line x1="28" y1="30" x2="72" y2="80" stroke="url(#signupLogoBody)" strokeWidth="13" strokeLinecap="round" />
                <line x1="72" y1="30" x2="28" y2="80" stroke="url(#signupLogoBody)" strokeWidth="13" strokeLinecap="round" />
                <g clipPath="url(#signupLogoClip)">
                  <circle cx="50" cy="18" r="10" fill="#FF5500" />
                  <circle cx="52.5" cy="20.5" r="10" fill="url(#signupLogoHead)" />
                </g>
              </svg>
            </div>
            <span className="text-[#0c2e4e] font-extrabold text-2xl tracking-tight">
              Coach<span className="text-[#0D9488]">Kart</span>
            </span>
          </Link>
          <h2 className="text-3xl font-extrabold text-[#0A2239] tracking-tight">
            Create Your Account
          </h2>
          <p className="mt-3 text-sm text-[#64748B]">
            Sign up to get personalized tracking & dashboard tools
          </p>
        </div>

        {/* Server Alert Message */}
        {serverError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{serverError}</span>
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-[#0A2239] uppercase tracking-wider mb-2">
              Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleInputChange}
              className={`w-full px-5 py-3.5 rounded-xl border bg-[#F8FAFC] text-[#1E293B] text-sm transition focus:outline-none focus:ring-2 focus:bg-white ${errors.fullName
                ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                : "border-gray-200 focus:ring-teal-200 focus:border-[#0D9488]"
                }`}
              placeholder="e.g. Rahul Sharma"
              autoComplete="name"
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.fullName}</p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-[#0A2239] uppercase tracking-wider mb-2">
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-5 py-3.5 rounded-xl border bg-[#F8FAFC] text-[#1E293B] text-sm transition focus:outline-none focus:ring-2 focus:bg-white ${errors.email
                ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                : "border-gray-200 focus:ring-teal-200 focus:border-[#0D9488]"
                }`}
              placeholder="name@example.com"
              autoComplete="email"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.email}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phoneNumber" className="block text-xs font-semibold text-[#0A2239] uppercase tracking-wider mb-2">
              Phone Number *
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              required
              value={formData.phoneNumber}
              onChange={handleInputChange}
              maxLength={10}
              className={`w-full px-5 py-3.5 rounded-xl border bg-[#F8FAFC] text-[#1E293B] text-sm transition focus:outline-none focus:ring-2 focus:bg-white ${errors.phoneNumber
                ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                : "border-gray-200 focus:ring-teal-200 focus:border-[#0D9488]"
                }`}
              placeholder="10-digit Indian Number"
              autoComplete="tel"
            />
            {errors.phoneNumber && (
              <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.phoneNumber}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-[#0A2239] uppercase tracking-wider mb-2">
              Password *
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={handleInputChange}
                className={`w-full pl-5 pr-12 py-3.5 rounded-xl border bg-[#F8FAFC] text-[#1E293B] text-sm transition focus:outline-none focus:ring-2 focus:bg-white ${errors.password
                  ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                  : "border-gray-200 focus:ring-teal-200 focus:border-[#0D9488]"
                  }`}
                placeholder="Choose a strong password"
                autoComplete="new-password"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.password}</p>
            )}

            {/* Real-time Zod checklist visual display */}
            <div className="mt-4 p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
              <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider mb-1">Password Strength Checklist</p>

              <div className="flex items-center text-xs">
                <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-[10px] ${criteria.length ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-400"}`}>
                  ✓
                </span>
                <span className={criteria.length ? "text-emerald-700 font-medium" : "text-gray-500"}>At least 8 characters</span>
              </div>

              <div className="flex items-center text-xs">
                <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-[10px] ${criteria.uppercase ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-400"}`}>
                  ✓
                </span>
                <span className={criteria.uppercase ? "text-emerald-700 font-medium" : "text-gray-500"}>One uppercase letter (A-Z)</span>
              </div>

              <div className="flex items-center text-xs">
                <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-[10px] ${criteria.lowercase ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-400"}`}>
                  ✓
                </span>
                <span className={criteria.lowercase ? "text-emerald-700 font-medium" : "text-gray-500"}>One lowercase letter (a-z)</span>
              </div>

              <div className="flex items-center text-xs">
                <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-[10px] ${criteria.number ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-400"}`}>
                  ✓
                </span>
                <span className={criteria.number ? "text-emerald-700 font-medium" : "text-gray-500"}>One number (0-9)</span>
              </div>

              <div className="flex items-center text-xs">
                <span className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 text-[10px] ${criteria.special ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-400"}`}>
                  ✓
                </span>
                <span className={criteria.special ? "text-emerald-700 font-medium" : "text-gray-500"}>One special character (e.g. @, #, $, %)</span>
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-xs font-semibold text-[#0A2239] uppercase tracking-wider mb-2">
              Confirm Password *
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className={`w-full pl-5 pr-12 py-3.5 rounded-xl border bg-[#F8FAFC] text-[#1E293B] text-sm transition focus:outline-none focus:ring-2 focus:bg-white ${errors.confirmPassword
                  ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                  : "border-gray-200 focus:ring-teal-200 focus:border-[#0D9488]"
                  }`}
                placeholder="Retype your password"
                autoComplete="new-password"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-4 px-5 border border-transparent rounded-xl text-sm font-bold text-white bg-[#0D9488] hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 shadow-md transition-all duration-200 transform active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed mt-6"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Creating Account...
              </span>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        {/* Navigation link to Sign In */}
        <div className="text-center mt-8 text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/signin" className="font-bold text-[#FF5500] hover:text-[#D84800] transition">
            Sign In
          </Link>
        </div>

      </div>
    </main>
  );
}

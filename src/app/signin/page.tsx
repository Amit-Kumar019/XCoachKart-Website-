"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signInSchema } from "@/lib/zod-schemas";
import "./signin.css";

export default function SignInPage() {
  const router = useRouter();
  const [registered, setRegistered] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    // Read query parameters safely on the client
    const params = new URLSearchParams(window.location.search);
    if (params.get("registered") === "true") {
      setRegistered(true);
    }
  }, []);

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

    const result = signInSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: { [key: string]: string } = {};
      result.error.issues.forEach((err) => {
        if (err.path && err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setServerError(data.error || "Invalid email or password.");
      } else {
        // Securely redirect to homepage and trigger full-refresh to load auth cookies
        window.location.href = "/";
      }
    } catch (err) {
      setServerError("An error occurred. Please check your network connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#F8FAFC] via-[#F0FDF4] to-[#E0F2FE] py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md m-10 w-full space-y-10 bg-white/80 backdrop-blur-md p-10 sm:p-12 rounded-2xl shadow-xl border border-gray-100/50">

        {/* Header/Branding */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center space-x-1 justify-center group mb-6">
            <div className="w-[50px] h-[50px] flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 duration-300">
              <svg viewBox="0 0 100 100" width="50" height="50" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="signinLogoBody" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0E8A9A" />
                    <stop offset="40%" stopColor="#0D9488" />
                    <stop offset="100%" stopColor="#0A2239" />
                  </linearGradient>
                  <linearGradient id="signinLogoHead" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0E8A9A" />
                    <stop offset="100%" stopColor="#0D9488" />
                  </linearGradient>
                  <clipPath id="signinLogoClip">
                    <circle cx="50" cy="18" r="10" />
                  </clipPath>
                </defs>
                <line x1="28" y1="30" x2="72" y2="80" stroke="url(#signinLogoBody)" strokeWidth="13" strokeLinecap="round" />
                <line x1="72" y1="30" x2="28" y2="80" stroke="url(#signinLogoBody)" strokeWidth="13" strokeLinecap="round" />
                <g clipPath="url(#signinLogoClip)">
                  <circle cx="50" cy="18" r="10" fill="#FF5500" />
                  <circle cx="52.5" cy="20.5" r="10" fill="url(#signinLogoHead)" />
                </g>
              </svg>
            </div>
            <span className="text-[#0c2e4e] font-extrabold text-2xl tracking-tight">
              Coach<span className="text-[#0D9488]">Kart</span>
            </span>
          </Link>
          <h2 className="text-3xl font-extrabold text-[#0A2239] tracking-tight">
            Welcome Back
          </h2>
          <p className="mt-3 text-sm text-[#64748B]">
            Sign in to access your luxury fitness workspace
          </p>
        </div>

        {/* Success Alert (after registering) */}
        {registered && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-sm flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 flex-shrink-0 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Account created successfully! Please sign in.</span>
          </div>
        )}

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

          {/* Password */}
          <div>
            <div className="flex justify-between items-center m-5 p-5">
              <label htmlFor="password" className="block text-xs font-semibold text-[#0A2239] uppercase tracking-wider">
                Password *
              </label>
            </div>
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
                placeholder="Enter your password"
                autoComplete="current-password"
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
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-4 px-5 border border-transparent rounded-xl text-sm font-bold text-white bg-[#0D9488] hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 shadow-md transition-all duration-200 transform active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed mt-8"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Signing In...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Toggle to register (Only here, not in navbar) */}
        <div className="text-center mt-8 text-sm text-gray-500">
          Don't have an account?{" "}
          <Link href="/signup" className="font-bold text-[#FF5500] hover:text-[#D84800] transition">
            Sign Up
          </Link>
        </div>

      </div>
    </main>
  );
}

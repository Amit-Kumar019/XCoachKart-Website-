"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";

interface SignupFormFields {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export default function SignupPage() {
  const [formData, setFormData] = useState<SignupFormFields>({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Signup failed. Please try again.");
      }

      setMessage(
        result.message || "Account created successfully. You can now login.",
      );
      setFormData({ fullName: "", email: "", phoneNumber: "", password: "" });
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="auth-page">
        <section className="auth-card-wrapper reveal-item">
          <div className="auth-side">
            <span className="auth-badge">CoachKart Member Access</span>
            <h1>Start your fitness journey with CoachKart</h1>
            <p>
              Create your account to book doorstep training, manage sessions,
              and get personalized coaching updates.
            </p>

            <div className="auth-features">
              <div className="auth-feature">
                <div className="auth-feature-icon">🚀</div>
                <div>
                  <h4>Fast Booking Setup</h4>
                  <p>
                    Register quickly and lock in your first demo coaching
                    session in minutes.
                  </p>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">💼</div>
                <div>
                  <h4>Professional Coaching</h4>
                  <p>
                    Connect with certified trainers who come to your home and
                    build your custom plan.
                  </p>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">🌟</div>
                <div>
                  <h4>Exclusive Member Offers</h4>
                  <p>
                    Unlock priority scheduling and special training bundles for
                    members only.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-form-card reveal-item delay-100">
            <div className="auth-panel-header">
              <h1>Create your account</h1>
              <p>
                Register now to access home fitness coaching, personal training,
                and fast booking.
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {error && <p className="form-error-msg">{error}</p>}
              {message && <p className="form-success-msg">{message}</p>}

              <div className="form-group">
                <label htmlFor="fullName" className="form-label">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber" className="form-label">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Optional, but helpful for faster support"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Choose a secure password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? "Creating account…" : "Sign Up"}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account? <Link href="/login">Sign in</Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

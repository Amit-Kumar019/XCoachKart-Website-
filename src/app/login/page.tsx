"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";

interface LoginFormFields {
  email: string;
  password: string;
}

export default function LoginPage() {
  const [formData, setFormData] = useState<LoginFormFields>({
    email: "",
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

    if (!formData.email.trim() || !formData.password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Login failed. Please try again.");
      }

      setMessage(result.message || "Login successful. Welcome back!");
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
            <h1>Sign in to manage your doorstep fitness bookings</h1>
            <p>
              Enter your account to track bookings, upcoming sessions, and
              exclusive home training offers. Stay in control of your fitness
              routine with a single tap.
            </p>

            <div className="auth-features">
              <div className="auth-feature">
                <div className="auth-feature-icon">✓</div>
                <div>
                  <h4>Quick Booking Dashboard</h4>
                  <p>
                    Open your dashboard instantly and review upcoming session
                    details.
                  </p>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">⚡</div>
                <div>
                  <h4>Priority Trainer Support</h4>
                  <p>
                    Get faster help from our team and receive schedule updates
                    immediately.
                  </p>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">💪</div>
                <div>
                  <h4>Personalized Home Training</h4>
                  <p>
                    Access tailored plans and session summaries from your
                    personal coach.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-form-card reveal-item delay-100">
            <div className="auth-panel-header">
              <h1>Welcome back</h1>
              <p>Sign in to continue your fitness journey with CoachKart.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {error && <p className="form-error-msg">{error}</p>}
              {message && <p className="form-success-msg">{message}</p>}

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
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? "Signing in…" : "Sign In"}
              </button>
            </form>

            <p className="auth-switch">
              Don&apos;t have an account? <Link href="/signup">Sign Up</Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

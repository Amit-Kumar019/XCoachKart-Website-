"use client";

import React, { useState } from "react";

interface FormFields {
  fullName: string;
  phoneNumber: string;
  locationArea: string;
  fitnessGoal: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  locationArea?: string;
  fitnessGoal?: string;
}

export default function BookingForm() {
  const [formData, setFormData] = useState<FormFields>({
    fullName: "",
    phoneNumber: "",
    locationArea: "",
    fitnessGoal: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateField = (name: keyof FormFields, value: string): string => {
    const trimmedValue = value.trim();
    if (trimmedValue === "") {
      return "This field is required.";
    }

    if (name === "phoneNumber") {
      const cleanPhone = trimmedValue.replace(/\s+/g, "");
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(cleanPhone)) {
        return "Please enter a valid 10-digit mobile number starting with 6-9.";
      }
    }
    return "";
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormFields;
    const errorMsg = validateField(fieldName, value);

    setErrors((prev) => ({
      ...prev,
      [fieldName]: errorMsg || undefined,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormFields;

    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    if (errors[fieldName]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const newErrors: FormErrors = {};
    let isFormValid = true;

    (Object.keys(formData) as Array<keyof FormFields>).forEach((field) => {
      const errorMsg = validateField(field, formData[field]);
      if (errorMsg) {
        newErrors[field] = errorMsg;
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      setErrors(newErrors);
      const firstErrorField = Object.keys(newErrors)[0];
      const element = document.getElementsByName(firstErrorField)[0];
      if (element) {
        element.focus();
      }
      return;
    }

    setIsLoading(true);

    try {
      // 1. Submit to server-side Zoho Bigin CRM integration route
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to submit booking details to CRM.");
      }

      // 2. Submit directly to Bigin Form URL as a fallback if configured
      const biginFormUrl = process.env.NEXT_PUBLIC_BIGIN_FORM_URL;
      if (biginFormUrl) {
        fetch(biginFormUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            "Contact Name": formData.fullName || "",
            "Phone": formData.phoneNumber || "",
            "City": formData.locationArea || "",
            "Address": formData.locationArea || "",
            "Fitness Goal": formData.fitnessGoal || "",
          }),
        }).catch((err) => console.error("Bigin Form action submission error:", err));
      }

      // Show success modal on frontend
      setShowSuccess(true);

      // WhatsApp redirection
      const waNumber = "918595596066";
      const messageText =
        `Hi XCoachKart! I would like to book a *₹299 Demo Session*.\n\n` +
        `*Name:* ${formData.fullName.trim()}\n` +
        `*Phone:* ${formData.phoneNumber.trim()}\n` +
        `*Location:* ${formData.locationArea.trim()}\n` +
        `*Fitness Goal:* ${formData.fitnessGoal}`;

      const encodedText = encodeURIComponent(messageText);
      const waLink = `https://wa.me/${waNumber}?text=${encodedText}`;

      setTimeout(() => {
        window.location.href = waLink;
      }, 3500);

    } catch (err: any) {
      console.error("CRM Contact submission failed:", err);
      setSubmitError(err.message || "Something went wrong. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="booking-contact" id="contact">
      <div className="container">
        <div className="booking-grid">
          <div className="booking-form-wrapper reveal-item">
            <div className="booking-form-header">
              <h3>Send Us Your Details</h3>
              <p>
                Book Your <span>Luxury Home Training Experience</span> at Just <span>₹299</span>
              </p>
            </div>
            
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.fullName ? "invalid" : ""}`}
                  placeholder="Full Name"
                  required
                  autoComplete="name"
                />
                {errors.fullName && (
                  <span className="form-error-msg">{errors.fullName}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber" className="form-label">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.phoneNumber ? "invalid" : ""}`}
                  placeholder="10-digit Phone Number"
                  required
                  autoComplete="tel"
                />
                {errors.phoneNumber && (
                  <span className="form-error-msg">{errors.phoneNumber}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="locationArea" className="form-label">
                  Location / Area in Delhi NCR *
                </label>
                <input
                  type="text"
                  id="locationArea"
                  name="locationArea"
                  value={formData.locationArea}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors.locationArea ? "invalid" : ""}`}
                  placeholder="e.g. Dwarka Sec 12, DLF Phase 1, Indirapuram"
                  required
                  autoComplete="street-address"
                />
                {errors.locationArea && (
                  <span className="form-error-msg">{errors.locationArea}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="fitnessGoal" className="form-label">
                  Fitness Goal *
                </label>
                <select
                  id="fitnessGoal"
                  name="fitnessGoal"
                  value={formData.fitnessGoal}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-select ${errors.fitnessGoal ? "invalid" : ""}`}
                  required
                >
                  <option value="" disabled>
                    Select your Fitness Goal
                  </option>
                  <option value="Fat Loss & Muscle Toning">Fat Loss & Muscle Toning</option>
                  <option value="Strength Training & Conditioning">Strength Training & Conditioning</option>
                  <option value="Endurance & Stamina">Endurance & Stamina</option>
                  <option value="Flexibility & Yoga">Flexibility & Yoga</option>
                  <option value="General Fitness & Health">General Fitness & Health</option>
                  <option value="Kids Fitness">Kids Fitness (Active Play)</option>
                </select>
                {errors.fitnessGoal && (
                  <span className="form-error-msg">{errors.fitnessGoal}</span>
                )}
              </div>

              {submitError && (
                <div className="submit-error-msg" style={{ 
                  color: "#ef4444", 
                  backgroundColor: "rgba(239, 68, 68, 0.1)", 
                  padding: "0.75rem", 
                  borderRadius: "6px", 
                  marginBottom: "1rem", 
                  fontSize: "0.875rem", 
                  border: "1px solid rgba(239, 68, 68, 0.2)",
                  fontWeight: 500
                }}>
                  ⚠️ {submitError}
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary" 
                id="formSubmitBtn"
                disabled={isLoading}
              >
                {isLoading ? "Submitting..." : "Book ₹299 Demo Session"}
              </button>
            </form>
          </div>

          <div className="contact-info-wrapper reveal-item delay-100">
            <h2 className="contact-section-title">Get in Touch</h2>

            <div className="contact-methods">
              <div className="contact-method-item">
                <div className="contact-icon-box">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div className="contact-details">
                  <h4>Call Us</h4>
                  <p>
                    <a href="tel:+918595596066">+91 85955 96066</a>
                  </p>
                </div>
              </div>

              <div className="contact-method-item">
                <div className="contact-icon-box orange">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.01 11.5 1.012c-5.443 0-9.87 4.374-9.874 9.8.001 1.748.478 3.454 1.385 4.962L1.93 21.037l5.064-1.31-.347-.573zm9.245-5.32c-.287-.143-1.696-.827-1.959-.921-.261-.096-.451-.143-.64.143-.19.286-.734.921-.899 1.11-.166.19-.33.213-.618.069-.287-.143-1.213-.441-2.311-1.408-.853-.751-1.43-1.678-1.597-1.964-.167-.287-.018-.441.125-.584.13-.127.287-.333.43-.5.143-.166.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.639-1.521-.877-2.09-.23-.553-.464-.479-.64-.488-.166-.008-.356-.01-.546-.01-.19 0-.5.071-.76.356-.262.287-1 .976-1 2.38 0 1.404 1.022 2.761 1.164 2.951.143.19 2.012 3.033 4.875 4.258.681.291 1.213.466 1.626.595.684.215 1.307.185 1.8.113.55-.082 1.696-.684 1.934-1.344.237-.66.237-1.226.166-1.344-.07-.117-.261-.19-.548-.333z" />
                  </svg>
                </div>
                <div className="contact-details">
                  <h4>WhatsApp Us</h4>
                  <p>
                    <a
                      href="https://wa.me/918595596066"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +91 85955 96066
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-method-item">
                <div className="contact-icon-box">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div className="contact-details">
                  <h4>Email Support</h4>
                  <p>
                    <a href="mailto:xcoachkart@gmail.com">xcoachkart@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="service-areas">
              <h4>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z" />
                </svg>
                Certified Elite Fitness Coaches
              </h4>
              <div className="service-areas-grid">
                {["Delhi", "Gurugram", "Noida", "Ghaziabad", "Faridabad"].map(
                  (area) => (
                    <div className="service-area-item" key={area}>
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="currentColor"
                      >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                      {area}
                    </div>
                  )
                )}
              </div>
              <p style={{ fontSize: "0.825rem", color: "var(--text-muted)", marginTop: "1rem", fontWeight: "500", letterSpacing: "0.01em" }}>
                * Offering Tailored Working Professional Fitness programs directly at home.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`success-modal ${showSuccess ? "show" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="successTitle"
      >
        <div className="success-modal-content">
          <div className="success-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </div>
          <h4 id="successTitle">Booking Details Received!</h4>
          <p>Redirecting you to WhatsApp to complete your demo session scheduling...</p>

          <div className="loader-bar">
            <div className="loader-progress"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

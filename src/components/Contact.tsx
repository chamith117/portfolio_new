"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquareCheck } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    
    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Auto close success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section className="section section-padding" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient" id="contact-section-heading">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind, need technical assistance, or want to discuss a career opportunity? Feel free to reach out.
          </p>
        </div>

        <div className="contact-grid">
          <div className="glass-card contact-info-card" id="contact-info-panel">
            <h3 style={{ fontSize: "1.6rem", color: "var(--text-primary)" }}>Contact Info</h3>
            <p className="contact-info-desc">
              I am open to full-time roles, freelance opportunities, and collaborative research projects. Let's build something intelligent.
            </p>

            <div className="contact-details">
              <div className="contact-detail-row" id="contact-row-email">
                <div className="contact-detail-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="contact-detail-title">Email Me</div>
                  <div className="contact-detail-val">
                    <a href="mailto:chamithperera117@gmail.com">chamithperera117@gmail.com</a>
                  </div>
                </div>
              </div>

              <div className="contact-detail-row" id="contact-row-phone">
                <div className="contact-detail-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact-detail-title">Call Me</div>
                  <div className="contact-detail-val">
                    <a href="tel:+94775142783">+94 77 514 2783</a>
                  </div>
                </div>
              </div>

              <div className="contact-detail-row" id="contact-row-address">
                <div className="contact-detail-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="contact-detail-title">Location</div>
                  <div className="contact-detail-val">No 60E Kengalla Rd, Menikhinna, Sri Lanka.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card contact-form-card" id="contact-form-panel">
            <h3 style={{ fontSize: "1.6rem", color: "var(--text-primary)", marginBottom: "24px" }}>Send a Message</h3>
            
            {isSuccess && (
              <div className="form-success-msg animate-float" id="contact-form-success">
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                  <MessageSquareCheck size={18} />
                  Thank you! Your message has been sent successfully.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} id="contact-submit-form">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="form-name" className="form-label">Full Name *</label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="form-email" className="form-label">Email Address *</label>
                  <input
                    type="email"
                    id="form-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="form-subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="form-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Collaboration proposal"
                />
              </div>

              <div className="form-group">
                <label htmlFor="form-message" className="form-label">Message *</label>
                <textarea
                  id="form-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Describe your project details or questions..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary shimmer-hover"
                style={{ width: "100%", justifyContent: "center" }}
                id="contact-submit-btn"
              >
                {isSubmitting ? (
                  "Sending Message..."
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

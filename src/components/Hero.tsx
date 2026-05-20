"use client";

import React, { useState, useEffect } from "react";
import { Mail, ArrowRight, Download, Terminal } from "lucide-react";

// Inline custom SVG icons to resolve version inconsistencies
const Github = ({ size = 20, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 20, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Upwork = ({ size = 20, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    {...props}
  >
    <path d="M17.076 5.402a4.423 4.423 0 00-4.385 3.829h-.022A4.27 4.27 0 009.64 5.37a4.269 4.269 0 00-4.274 4.27v4.457H2.5v-4.457c0-2.355 1.912-4.274 4.27-4.274 1.83 0 3.393 1.157 4 2.784a4.394 4.394 0 003.921-2.75 4.43 4.43 0 004.385 3.832h1.43v-4.43h-1.43zM17.076 13.666a4.43 4.43 0 004.385-4.43h1.43c0 2.443-1.986 4.43-4.385 4.43h-1.43v1.932A2.433 2.433 0 0114.643 18a2.434 2.434 0 01-2.433-2.434v-1.9H9.64c-.053 0-.106.002-.158.005v1.9a2.434 2.434 0 01-2.433 2.434A2.434 2.434 0 014.615 15.67v-1.9H2.5v1.9c0 2.358 1.912 4.27 4.274 4.27a4.27 4.27 0 004.27-4.27v-1.9H12.21v1.9c0 2.358 1.913 4.27 4.273 4.27 2.358 0 4.274-1.912 4.274-4.27v-1.9h-3.681z"/>
  </svg>
);

export default function Hero() {
  const roles = ["Digital Marketer", "Meta Ads Developer", "SEO Specialist", "AI & Agentic AI Enthusiast", "Full-Stack Web Developer"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const activeRole = roles[currentRoleIndex];
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(activeRole.slice(0, currentText.length + 1));
        setTypingSpeed(100);
        
        if (currentText === activeRole) {
          // Pause before deleting
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(activeRole.slice(0, currentText.length - 1));
        setTypingSpeed(50);
        
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  return (
    <section className="hero-section" id="home">
      {/* Decorative Blur Blobs */}
      <div className="glow-blob glow-blob-1"></div>
      <div className="glow-blob glow-blob-2"></div>
      
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="hero-tag" id="hero-tag-intro">Welcome to my Portfolio</span>
            <h1 className="hero-name" id="hero-title-name">
              Hi, I'm <br />
              <span className="text-gradient">Chamith Perera</span>
            </h1>
            
            <div className="hero-title-role" id="hero-typing-role">
              <span style={{ color: "var(--text-primary)" }}>I am a </span>
              <span className="text-gradient" style={{ fontWeight: 700 }}>{currentText}</span>
              <span style={{ animation: "pulseGlow 1s infinite", color: "var(--primary)" }}>|</span>
            </div>
            
            <p className="hero-desc" id="hero-description-paragraph">
              Specialized in data analytics, AI automation, full-stack software development, and digital marketing. I bridge the gap between complex machine learning architectures and user-friendly, high-performance web applications.
            </p>
            
            <div className="hero-ctas">
              <a href="#projects" className="btn btn-primary shimmer-hover" id="hero-cta-projects">
                View My Projects
                <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn btn-secondary" id="hero-cta-contact">
                Let's Talk
              </a>
            </div>
            
            <div className="hero-socials" id="hero-social-links">
              <a
                href="https://github.com/chamith117"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="GitHub"
                id="hero-github-link"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/chamith-perera"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
                id="hero-linkedin-link"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.upwork.com/services/product/marketing-advance-technical-seo-and-geo-for-peak-ai-and-web-search-2056628901812819436?ref=project_share&tier=1"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Upwork"
                id="hero-upwork-link"
                style={{ color: "#14a800" }}
              >
                <Upwork size={20} />
              </a>
              <a
                href="mailto:chamithperera117@gmail.com"
                className="social-icon"
                aria-label="Email"
                id="hero-email-link"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glass-card hero-card animate-float" id="hero-interactive-card">
              <div className="hero-card-brand">
                <Terminal size={32} style={{ color: "var(--primary)" }} />
              </div>
              <div>
                <p style={{ fontSize: "0.8rem", color: "var(--secondary)", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>System Status</p>
                <h3 style={{ fontSize: "1.6rem", margin: "4px 0", color: "var(--text-primary)" }}>Online & Active</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Designing intelligent solutions</p>
              </div>
              <div className="hero-card-footer">
                <div>
                  <div className="hero-card-sub">Location</div>
                  <div className="hero-card-val">Sri Lanka</div>
                </div>
                <div>
                  <div className="hero-card-sub">Core Focus</div>
                  <div className="hero-card-val" style={{ color: "var(--secondary)" }}>AI & Marketing</div>
                </div>
              </div>
              <div className="hero-circle-accent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

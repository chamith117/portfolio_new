import React from "react";
import { Mail, Heart } from "lucide-react";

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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="main-footer">
      <div className="container">
        <div className="footer-container">
          <div className="footer-text" id="footer-copyright-text">
            &copy; {currentYear} Chamith Perera. All rights reserved.
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.85rem", color: "var(--text-muted)" }} id="footer-build-stack">
            <span>Built with</span>
            <Heart size={12} style={{ color: "var(--accent)" }} />
            <span>using Next.js &amp; Vanilla CSS</span>
          </div>

          <div style={{ display: "flex", gap: "16px" }} id="footer-social-links">
            <a
              href="https://github.com/chamith117"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-muted)" }}
              aria-label="GitHub Profile"
              id="footer-github-link"
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com/in/chamith-perera"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-muted)" }}
              aria-label="LinkedIn Profile"
              id="footer-linkedin-link"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://www.upwork.com/services/product/marketing-advance-technical-seo-and-geo-for-peak-ai-and-web-search-2056628901812819436?ref=project_share&tier=1"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-muted)" }}
              aria-label="Upwork Profile"
              id="footer-upwork-link"
            >
              <Upwork size={16} />
            </a>
            <a
              href="mailto:chamithperera117@gmail.com"
              style={{ color: "var(--text-muted)" }}
              aria-label="Send Email"
              id="footer-email-link"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

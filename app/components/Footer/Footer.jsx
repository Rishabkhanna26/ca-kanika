// components/Footer/Footer.jsx
"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./style.css";

export default function Footer() {
  return (
    <footer className="ks-footer">
      <div className="ks-footer-inner">
        <div className="ks-footer-grid">
          {/* Brand */}
          <div>
            <div className="ks-footer-brand">
              <div className="ks-footer-logo-icon">
                <Image
                  className="ks-logo-icon-footer"
                  src="/Untitled-design.png"
                  alt="CA Kanika Sharma logo"
                  width={56}
                  height={56}
                />
              </div>
              <div>
                <h3 className="ks-footer-title">CA Kanika Sharma</h3>
                <p className="ks-footer-subtitle">Chartered Accountant</p>
              </div>
            </div>
            <p className="ks-footer-text">
              Providing expert financial and taxation services with integrity and
              professionalism.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="ks-footer-heading">Quick Links</h4>
            <ul className="ks-footer-list">
              <li>
                <Link href="/" className="ks-footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="ks-footer-link">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="ks-footer-link">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="ks-footer-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="ks-footer-heading">Contact</h4>
            <ul className="ks-footer-contact-list">
              <li>
                <Mail className="ks-footer-icon" />
                <a href="mailto:info@example.com" className="ks-footer-link">
                  info@example.com
                </a>
              </li>
              <li>
                <Phone className="ks-footer-icon" />
                <a href="tel:+917658051945" className="ks-footer-link">
                  +91 76580 51945
                </a>
              </li>
              <li>
                <MapPin className="ks-footer-icon" />
                <span className="ks-footer-link">
                  Jalandhar, Punjab, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="ks-footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} CA Kanika Sharma. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

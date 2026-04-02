"use client";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Shield,
  FileText,
  Users,
} from "lucide-react";
import { useState } from "react";
import "./style.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: <Phone className="ks-contact-info-icon" />,
      title: "Phone",
      content: "+91 76580 51945",
      link: "tel:+917658051945",
    },
    {
      icon: <Mail className="ks-contact-info-icon" />,
      title: "Email",
      content: "info@example.com",
      link: "mailto:info@example.com",
    },
    {
      icon: <MapPin className="ks-contact-info-icon" />,
      title: "Office",
      content: "Jalandhar, Punjab, India",
    },
    {
      icon: <Clock className="ks-contact-info-icon" />,
      title: "Working Hours",
      content: "Mon - Sat, 10:00 AM - 7:00 PM",
    },
  ];

  const responseStandards = [
    {
      icon: <Clock size={20} />,
      title: "Fast Response",
      text: "Most initial responses are sent within 24 business hours.",
    },
    {
      icon: <Shield size={20} />,
      title: "Confidential Handling",
      text: "Shared documents and discussions are handled with strict confidentiality.",
    },
    {
      icon: <Users size={20} />,
      title: "Dedicated Guidance",
      text: "You receive practical next steps instead of generic recommendations.",
    },
  ];

  const consultationPrep = [
    {
      title: "For Individuals",
      icon: <FileText size={18} />,
      items: [
        "PAN and Aadhaar details",
        "Previous year ITR copy",
        "Salary/income and deduction details",
        "Any tax notice or pending query",
      ],
    },
    {
      title: "For Businesses",
      icon: <FileText size={18} />,
      items: [
        "GST returns and reconciliation summary",
        "P&L and balance sheet",
        "TDS/payment challan records",
        "Current compliance pain points",
      ],
    },
  ];

  const faqs = [
    {
      question: "Can I schedule only a one-time consultation?",
      answer:
        "Yes. You can start with a one-time consultation and later move to ongoing support if needed.",
    },
    {
      question: "Is online consultation available?",
      answer:
        "Yes, consultations can be handled over phone or virtual meetings based on your convenience.",
    },
    {
      question: "Do you support urgent compliance matters?",
      answer:
        "Yes, mention urgency in your message and we prioritize critical statutory or notice-related matters.",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (isSubmitted) setIsSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="ks-contact-root">
      <section className="ks-contact-section">
        <div className="ks-contact-container">
          <div className="ks-contact-header">
            <h1 className="ks-contact-title">
              Get In <span className="ks-contact-title-highlight">Touch</span>
            </h1>
            <p className="ks-contact-subtitle">
              Have questions about our services? Ready to start working
              together? We&apos;d love to hear from you and explore how we can
              help.
            </p>
          </div>

          <div className="ks-contact-grid">
            {/* left: info */}
            <div className="ks-contact-info">
              <h2 className="ks-contact-info-title">Contact Information</h2>
              <p className="ks-contact-info-text">
                Reach out through any of the channels below, or fill out the
                form and we&apos;ll get back to you as soon as possible.
              </p>

              <div className="ks-contact-info-list">
                {contactInfo.map((item) =>
                  item.link ? (
                    <a
                      key={item.title}
                      href={item.link}
                      className="ks-contact-info-item"
                    >
                      <div className="ks-contact-info-icon-wrap">{item.icon}</div>
                      <div>
                        <h3 className="ks-contact-info-item-title">{item.title}</h3>
                        <p className="ks-contact-info-item-text">{item.content}</p>
                      </div>
                    </a>
                  ) : (
                    <div key={item.title} className="ks-contact-info-item">
                      <div className="ks-contact-info-icon-wrap">{item.icon}</div>
                      <div>
                        <h3 className="ks-contact-info-item-title">{item.title}</h3>
                        <p className="ks-contact-info-item-text">{item.content}</p>
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="ks-contact-why-box">
                <h3 className="ks-contact-why-title">Why Choose Us?</h3>
                <ul className="ks-contact-why-list">
                  <li>✓ 10+ years of professional experience</li>
                  <li>✓ Personalized service for every client</li>
                  <li>✓ Quick turnaround time</li>
                  <li>✓ Transparent and competitive pricing</li>
                </ul>
              </div>
            </div>

            {/* right: form */}
            <div className="ks-contact-form-wrap">
              <div className="ks-contact-form-card">
                <h2 className="ks-contact-form-title">Send a Message</h2>
                <p className="ks-contact-form-subtitle">
                  Fill out the form below and we&apos;ll connect with you soon.
                </p>

                <form className="ks-contact-form" onSubmit={handleSubmit}>
                  <div className="ks-contact-form-grid">
                    <div>
                      <label htmlFor="name" className="ks-contact-label">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="ks-contact-input"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="ks-contact-label">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="ks-contact-input"
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="ks-contact-label">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="ks-contact-input"
                        placeholder="+91 76580 51945"
                      />
                    </div>

                    <div className="ks-contact-full-width">
                      <label htmlFor="message" className="ks-contact-label">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="ks-contact-textarea"
                        placeholder="Tell us how we can help you"
                      />
                    </div>
                  </div>

                  <button type="submit" className="ks-contact-submit-btn">
                    <span>Send Message</span>
                    <Send className="ks-contact-submit-icon" />
                  </button>

                  {isSubmitted && (
                    <p className="ks-contact-success">
                      Thank you! Your message has been received. We will get
                      back to you shortly.
                    </p>
                  )}
                </form>
              </div>

              <div className="ks-contact-cta-strip">
                <p className="ks-contact-cta-text">
                  Prefer to talk directly? Get in touch with us now.
                </p>
                <a href="tel:+917658051945" className="ks-contact-cta-button">
                  Call Now: +91 76580 51945
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Response Standards */}
      <section className="ks-contact-support-section">
        <div className="ks-contact-container">
          <div className="ks-contact-support-grid">
            {responseStandards.map((item) => (
              <article key={item.title} className="ks-contact-support-card">
                <div className="ks-contact-support-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Preparation Checklist */}
      <section className="ks-contact-prep-section">
        <div className="ks-contact-container">
          <div className="ks-contact-prep-box">
            <h2>Before Your Consultation</h2>
            <p>
              Keep these details ready so the first discussion is more productive
              and action-focused.
            </p>

            <div className="ks-contact-prep-grid">
              {consultationPrep.map((block) => (
                <div key={block.title} className="ks-contact-prep-card">
                  <div className="ks-contact-prep-head">
                    {block.icon}
                    <h3>{block.title}</h3>
                  </div>
                  <ul>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ks-contact-faq-section">
        <div className="ks-contact-container">
          <div className="ks-contact-header ks-contact-faq-header">
            <h2 className="ks-contact-title">
              Contact <span className="ks-contact-title-highlight">FAQ</span>
            </h2>
          </div>

          <div className="ks-contact-faq-list">
            {faqs.map((faq) => (
              <details key={faq.question} className="ks-contact-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import {
  ArrowRight,
  Calculator,
  FileText,
  TrendingUp,
  Users,
  Shield,
  ClipboardCheck,
  Building,
  Briefcase,
} from "lucide-react";
import { useRouter } from "next/navigation";
import "./globals.css";

export default function HomePage() {
  const router = useRouter();

  const stats = [
    { label: "Years Experience", value: "10+" },
    { label: "Clients Served", value: "250+" },
    { label: "Industries Covered", value: "15+" },
    { label: "Client Retention", value: "95%" },
  ];

  const services = [
    {
      icon: <Calculator size={32} />,
      title: "Tax Planning",
      description: "Strategic tax solutions to optimize your financial position",
    },
    {
      icon: <FileText size={32} />,
      title: "Audit & Assurance",
      description:
        "Comprehensive audit services ensuring compliance and accuracy",
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Financial Advisory",
      description: "Expert guidance for business growth and profitability",
    },
    {
      icon: <Users size={32} />,
      title: "Business Consulting",
      description:
        "Strategic consulting to streamline operations and improve performance",
    },
  ];

  const processSteps = [
    {
      icon: <Users size={24} />,
      title: "Understand Your Goals",
      description:
        "We begin with a focused discussion on your business model, risk profile, and current compliance posture.",
    },
    {
      icon: <ClipboardCheck size={24} />,
      title: "Build A Clear Plan",
      description:
        "You receive a practical roadmap with timelines, required documents, and priority actions.",
    },
    {
      icon: <Briefcase size={24} />,
      title: "Execute With Precision",
      description:
        "From filings to advisory, every step is handled with review checkpoints and clear communication.",
    },
    {
      icon: <Shield size={24} />,
      title: "Stay Compliant",
      description:
        "We track critical dates and regulatory updates so your team can focus on operations.",
    },
  ];

  const industries = [
    "Manufacturing",
    "E-commerce",
    "Healthcare",
    "IT Services",
    "Retail",
    "Real Estate",
    "Professional Services",
    "Education",
    "Hospitality",
    "Logistics",
  ];

  const testimonials = [
    {
      text: "Their structured approach to GST and audit preparation reduced our month-end stress significantly.",
      name: "Aman Arora",
      role: "Director, Trading Business",
    },
    {
      text: "We moved from reactive compliance to planned decision-making after engaging with the team.",
      name: "Nidhi Mehta",
      role: "Founder, D2C Brand",
    },
    {
      text: "Clear communication, practical advice, and timely execution. Exactly what growing companies need.",
      name: "Rahul Sethi",
      role: "Operations Head, Manufacturing Unit",
    },
  ];

  const faqs = [
    {
      question: "What documents should I keep ready for an initial consultation?",
      answer:
        "Basic financial statements, GST details, prior-year returns, and any ongoing notices are usually enough to start.",
    },
    {
      question: "Can I get support for both compliance and growth advisory?",
      answer:
        "Yes. Engagements can include a compliance baseline and advisory for profitability, cash flow, and expansion planning.",
    },
    {
      question: "How often will I receive updates?",
      answer:
        "You will receive periodic updates aligned with filing cycles and milestone-based progress tracking.",
    },
  ];

  return (
    <div className="ks-home-root">
      {/* HERO */}
      <section className="ks-hero">
        <div className="ks-hero-bg-grid" />

        <div className="ks-hero-inner">
          <div className="ks-hero-grid">
            {/* LEFT */}
            <div className="ks-hero-left animate-fadeInLeft">
              <h1 className="ks-hero-title">
                Your Trusted
                <span className="ks-hero-highlight">Financial Partner</span>
              </h1>

              <p className="ks-hero-subtitle">
                Professional chartered accountancy services tailored to your
                business needs. Expert guidance in taxation, auditing, and
                financial management.
              </p>

              <div className="ks-hero-cta-row">
                <button
                  onClick={() => router.push("/contact")}
                  className="ks-hero-primary-btn"
                >
                  Get Started
                  <ArrowRight className="ks-hero-primary-icon" />
                </button>

                <button
                  onClick={() => router.push("/services")}
                  className="ks-hero-secondary-btn"
                >
                  View Services
                </button>
              </div>
            </div>

            {/* RIGHT CARD */}
            <div className="ks-hero-right animate-fadeInRight">
              <div className="ks-hero-right-frame">
                <div className="ks-hero-right-card">
                  <div className="ks-hero-profile">
                    <div className="ks-hero-profile-icon-wrap">
                      <Shield className="ks-hero-profile-icon" />
                    </div>

                    <div>
                      <h3 className="ks-hero-profile-name">CA Kanika Sharma</h3>
                      <p className="ks-hero-profile-role">
                        Chartered Accountant
                      </p>
                    </div>
                  </div>

                  <div className="ks-hero-small-stats">
                    <div>
                      <p className="ks-hero-small-stat-value">10+</p>
                      <p className="ks-hero-small-stat-label">
                        Years Experience
                      </p>
                    </div>

                    <div>
                      <p className="ks-hero-small-stat-value">250+</p>
                      <p className="ks-hero-small-stat-label">
                        Happy Clients
                      </p>
                    </div>

                    <div>
                      <p className="ks-hero-small-stat-value">15+</p>
                      <p className="ks-hero-small-stat-label">Industries</p>
                    </div>
                  </div>

                  <p className="ks-hero-card-text">
                    “Our mission is to simplify complex financial challenges and
                    help businesses make confident decisions with clarity and
                    compliance.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATIC STATS */}
      <section className="ks-stats-section">
        <div className="ks-stats-container">
          <div className="ks-stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="ks-stats-card">
                <p className="ks-stats-value">{stat.value}</p>
                <p className="ks-stats-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="ks-services-section">
        <div className="ks-section-inner">
          <div className="ks-section-header">
            <h2 className="ks-section-title">
              Professional{" "}
              <span className="ks-section-highlight">Services</span>
            </h2>
            <p className="ks-section-subtitle">
              Comprehensive financial and compliance solutions tailored to your
              business requirements.
            </p>
          </div>
          <div className="ks-services-grid">
            {services.map((service) => (
              <div key={service.title} className="ks-service-card">
                <div className="ks-service-icon-wrap">{service.icon}</div>
                <h3 className="ks-service-title">{service.title}</h3>
                <p className="ks-service-text">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="ks-home-process-section">
        <div className="ks-section-inner">
          <div className="ks-section-header">
            <h2 className="ks-section-title">
              How We <span className="ks-section-highlight">Work</span>
            </h2>
            <p className="ks-section-subtitle">
              A predictable execution model designed for founders, professionals,
              and business teams.
            </p>
          </div>

          <div className="ks-home-process-grid">
            {processSteps.map((item) => (
              <div key={item.title} className="ks-home-process-card">
                <div className="ks-home-process-icon">{item.icon}</div>
                <h3 className="ks-home-process-title">{item.title}</h3>
                <p className="ks-home-process-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="ks-home-industries-section">
        <div className="ks-section-inner">
          <div className="ks-home-industries-wrap">
            <div>
              <h2 className="ks-section-title">
                Industries We <span className="ks-section-highlight">Support</span>
              </h2>
              <p className="ks-section-subtitle ks-home-industries-subtitle">
                Experience across varied business models helps us provide faster,
                context-aware financial guidance.
              </p>
            </div>
            <div className="ks-home-industries-list">
              {industries.map((industry) => (
                <span key={industry} className="ks-home-industry-chip">
                  <Building size={15} />
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="ks-home-testimonials-section">
        <div className="ks-section-inner">
          <div className="ks-section-header">
            <h2 className="ks-section-title">
              What Clients <span className="ks-section-highlight">Say</span>
            </h2>
          </div>
          <div className="ks-home-testimonials-grid">
            {testimonials.map((item) => (
              <article key={item.name} className="ks-home-testimonial-card">
                <p className="ks-home-testimonial-text">“{item.text}”</p>
                <div className="ks-home-testimonial-footer">
                  <p className="ks-home-testimonial-name">{item.name}</p>
                  <p className="ks-home-testimonial-role">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ks-home-faq-section">
        <div className="ks-section-inner">
          <div className="ks-section-header">
            <h2 className="ks-section-title">
              Frequently Asked <span className="ks-section-highlight">Questions</span>
            </h2>
          </div>
          <div className="ks-home-faq-list">
            {faqs.map((faq) => (
              <details key={faq.question} className="ks-home-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ks-home-cta-section">
        <div className="ks-section-inner">
          <div className="ks-home-cta-box">
            <div>
              <h2>Need clarity on taxes, audit, or compliance planning?</h2>
              <p>
                Book a consultation and get a practical action plan tailored to
                your business stage.
              </p>
            </div>
            <div className="ks-home-cta-actions">
              <button
                type="button"
                onClick={() => router.push("/contact")}
                className="ks-hero-primary-btn"
              >
                Book Consultation
                <ArrowRight className="ks-hero-primary-icon" />
              </button>
              <a href="tel:+917658051945" className="ks-home-call-link">
                Direct Call: +91 76580 51945
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

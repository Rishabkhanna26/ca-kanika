"use client";

import Link from "next/link";
import {
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Target,
  Users,
  ArrowRight,
  Calculator,
  FileText,
  TrendingUp,
  Shield,
} from "lucide-react";
import "./style.css";

export default function AboutPage() {
  const qualifications = [
    {
      icon: <GraduationCap size={20} />,
      title: "Chartered Accountant",
      description: "Institute of Chartered Accountants of India (ICAI)",
    },
    {
      icon: <BookOpen size={20} />,
      title: "Advanced Taxation",
      description: "Specialized in Direct and Indirect Taxation",
    },
    {
      icon: <Award size={20} />,
      title: "Audit Specialist",
      description: "Certified in Statutory and Internal Audits",
    },
  ];

  const experience = [
    {
      year: "2014 - Present",
      title: "Independent Practice",
      description:
        "Providing comprehensive CA services to businesses and individuals",
    },
    {
      year: "2012 - 2014",
      title: "Senior Associate",
      description: "Worked with leading audit and taxation firm",
    },
    {
      year: "2010 - 2012",
      title: "Article Assistant",
      description: "Completed articleship with renowned CA firm",
    },
  ];

  const values = [
    {
      icon: <Target size={28} />,
      title: "Integrity",
      description:
        "Maintaining the highest ethical standards in all our dealings",
    },
    {
      icon: <Users size={28} />,
      title: "Client Focus",
      description: "Your success is our priority, always putting clients first",
    },
    {
      icon: <Briefcase size={28} />,
      title: "Excellence",
      description: "Delivering exceptional service with attention to detail",
    },
  ];

  const strengths = [
    { value: "250+", label: "Businesses Supported" },
    { value: "95%", label: "Retention Rate" },
    { value: "24-48h", label: "Typical Response Window" },
    { value: "15+", label: "Sectors Served" },
  ];

  const focusAreas = [
    {
      icon: <Calculator size={22} />,
      title: "Tax Structuring",
      description:
        "Plan tax strategy with practical, law-aligned execution for individuals and businesses.",
    },
    {
      icon: <FileText size={22} />,
      title: "Audit Readiness",
      description:
        "Build clean records, reconciliations, and compliance trails before audit cycles begin.",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "Business Advisory",
      description:
        "Improve margins and cash planning through decision support grounded in your numbers.",
    },
    {
      icon: <Shield size={22} />,
      title: "Risk & Compliance",
      description:
        "Reduce avoidable compliance risk with a calendar-led and review-driven approach.",
    },
  ];

  const workPrinciples = [
    "Clear communication with actionable next steps",
    "Documentation first approach for better control",
    "Timely reminders for statutory and tax deadlines",
    "Practical recommendations with business context",
  ];

  return (
    <div className="about-root pt-16">
      {/* Hero / Intro */}
      <section className="about-hero" style={{ backgroundColor: "#f8fafc" }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-left animate-fadeInLeft">
              <div className="badge compact">
                <span className="badge-dot" />
                Trusted Chartered Accountant for modern businesses
              </div>

              <h1 className="about-title">
                About <span className="about-title-accent">CA Kanika Sharma</span>
              </h1>

              <p className="about-lead">
                With over a decade of experience in the field of chartered
                accountancy, I have been dedicated to helping businesses and
                individuals navigate complex financial landscapes with
                confidence and clarity.
              </p>

              <p className="about-body">
                My approach combines technical expertise with personalized
                service, ensuring that each client receives tailored solutions
                that align with their unique goals and circumstances.
              </p>
            </div>

            <div className="about-right animate-fadeInRight">
              <div className="profile-frame">
                <div className="profile-card">
                  <div className="profile-head">
                    <h3 className="profile-title">Professional Profile</h3>
                    <p className="profile-sub">Qualifications & Expertise</p>
                  </div>

                  <div className="quals">
                    {qualifications.map((q, i) => (
                      <div key={i} className="qual-item" title={q.title}>
                        <div className="qual-icon">{q.icon}</div>
                        <div>
                          <div className="qual-title">{q.title}</div>
                          <div className="qual-desc">{q.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-strength-grid">
            {strengths.map((item) => (
              <div key={item.label} className="about-strength-card">
                <p>{item.value}</p>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Journey */}
      <section className="journey-section">
        <div className="container">
          <div className="journey-header text-center">
            <h2 className="journey-title">Professional Journey</h2>
            <p className="journey-sub">
              A track record of excellence and continuous growth
            </p>
          </div>

          <div className="journey-wrap">
            <div className="journey-line" />

            <div className="journey-list">
              {experience.map((exp, idx) => (
                <div
                  key={idx}
                  className={
                    "journey-row " + (idx % 2 === 0 ? "row-normal" : "row-reverse")
                  }
                >
                  <div className="journey-card animate-fadeIn">
                    <div
                      className="journey-year"
                      style={{ color: "#009B77", fontWeight: 700 }}
                    >
                      {exp.year}
                    </div>
                    <h3 className="journey-job">{exp.title}</h3>
                    <p className="journey-desc">{exp.description}</p>
                  </div>

                  <div className="journey-dot" />

                  <div className="journey-empty" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="about-focus-section">
        <div className="container">
          <div className="values-header text-center">
            <h2 className="values-title">
              Practice <span className="about-title-accent">Focus Areas</span>
            </h2>
            <p className="values-sub">
              Core service pillars where clients see the highest long-term value.
            </p>
          </div>

          <div className="about-focus-grid">
            {focusAreas.map((item) => (
              <article key={item.title} className="about-focus-card">
                <div className="about-focus-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values" style={{ backgroundColor: "#f8fafc" }}>
        <div className="container">
          <div className="values-header text-center">
            <h2 className="values-title">
              Our Core <span className="about-title-accent">Values</span>
            </h2>
            <p className="values-sub">The principles that guide everything we do</p>
          </div>

          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon-wrap">{v.icon}</div>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-desc">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section
        className="why-choose"
        style={{ backgroundColor: "#002B7F", color: "#fff" }}
      >
        <div className="container text-center">
          <h2 className="why-title">How We Deliver Value</h2>

          <div className="why-grid">
            {workPrinciples.map((item) => (
              <div key={item} className="why-card translucent">
                <h3 className="why-card-title">Client Promise</h3>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="about-cta-section">
        <div className="container">
          <div className="about-cta-box">
            <div>
              <h2>Let&apos;s plan your next financial milestone with confidence.</h2>
              <p>
                Whether you need ongoing compliance or strategic advisory,
                we can design an engagement around your exact requirements.
              </p>
            </div>
            <div className="about-cta-actions">
              <Link href="/contact" className="about-cta-primary">
                Schedule Consultation
                <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="about-cta-secondary">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

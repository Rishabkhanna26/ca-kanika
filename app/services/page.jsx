"use client";

import {
  Calculator,
  FileText,
  TrendingUp,
  Users,
  Building,
  ClipboardCheck,
  PieChart,
  Shield,
  Banknote,
  FileSpreadsheet,
  Briefcase,
  Scale,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import "./style.css";

export default function ServicesPage() {
  const router = useRouter();

  const services = [
    {
      icon: <Calculator className="ks-services-icon" />,
      title: "Tax Planning & Compliance",
      description:
        "Strategic tax planning to minimize liabilities while ensuring full compliance with regulations.",
      features: [
        "Income Tax Returns",
        "Tax Optimization Strategies",
        "TDS & Advance Tax Management",
        "Tax Appeal & Litigation Support",
      ],
    },
    {
      icon: <FileText className="ks-services-icon" />,
      title: "Audit & Assurance",
      description:
        "Comprehensive audit services ensuring accuracy, compliance, and transparency.",
      features: [
        "Statutory Audits",
        "Internal Audits",
        "Tax Audits",
        "Stock & Inventory Audits",
      ],
    },
    {
      icon: <Building className="ks-services-icon" />,
      title: "Company Registration",
      description:
        "Complete assistance in company formation and regulatory compliance.",
      features: [
        "Private Limited Company",
        "Partnership Firm Registration",
        "LLP Formation",
        "Sole Proprietorship",
      ],
    },
    {
      icon: <Scale className="ks-services-icon" />,
      title: "GST Services",
      description:
        "End-to-end GST compliance and advisory services for your business.",
      features: [
        "GST Registration",
        "GST Return Filing",
        "Input Tax Credit Management",
        "GST Audit & Litigation",
      ],
    },
    {
      icon: <TrendingUp className="ks-services-icon" />,
      title: "Financial Advisory",
      description:
        "Expert financial guidance to help your business grow and prosper.",
      features: [
        "Business Valuation",
        "Investment Planning",
        "Financial Restructuring",
        "Cash Flow Management",
      ],
    },
    {
      icon: <FileSpreadsheet className="ks-services-icon" />,
      title: "Accounting & Bookkeeping",
      description:
        "Accurate and timely maintenance of financial records and accounts.",
      features: [
        "Monthly Bookkeeping",
        "Financial Statements",
        "Account Reconciliation",
        "Payroll Management",
      ],
    },
    {
      icon: <Users className="ks-services-icon" />,
      title: "Business Consulting",
      description:
        "Strategic consulting to drive business growth and operational efficiency.",
      features: [
        "Business Planning",
        "Feasibility Studies",
        "Management Consulting",
        "Process Optimization",
      ],
    },
    {
      icon: <ClipboardCheck className="ks-services-icon" />,
      title: "ROC Compliance",
      description: "Complete ROC filing and corporate compliance management.",
      features: [
        "Annual Filing",
        "Board Meeting Compliance",
        "Share Transfer",
        "Amendment Services",
      ],
    },
    {
      icon: <PieChart className="ks-services-icon" />,
      title: "Management Reporting",
      description:
        "Insightful financial reports to support informed decision-making.",
      features: [
        "MIS Reports",
        "Budget vs Actual Analysis",
        "Ratio Analysis",
        "Performance Metrics",
      ],
    },
    {
      icon: <Banknote className="ks-services-icon" />,
      title: "Loan & Finance Assistance",
      description: "Support in securing business loans and project financing.",
      features: [
        "Project Reports",
        "CMA Data Preparation",
        "Loan Documentation",
        "Financial Projections",
      ],
    },
    {
      icon: <Shield className="ks-services-icon" />,
      title: "FEMA & NRI Services",
      description:
        "Specialized services for foreign exchange and NRI compliance.",
      features: [
        "FEMA Compliance",
        "NRI Taxation",
        "Foreign Investment",
        "Repatriation Services",
      ],
    },
    {
      icon: <Briefcase className="ks-services-icon" />,
      title: "Startup Services",
      description:
        "Comprehensive support for startups from inception to growth.",
      features: [
        "Startup Registration",
        "Funding Assistance",
        "Compliance Management",
        "Financial Planning",
      ],
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Consultation",
      desc: "Understanding your needs and objectives.",
    },
    { step: "02", title: "Analysis", desc: "Detailed review of your situation." },
    {
      step: "03",
      title: "Solution",
      desc: "Tailored strategy and execution.",
    },
    {
      step: "04",
      title: "Support",
      desc: "Ongoing guidance and assistance.",
    },
  ];

  const engagementModels = [
    {
      title: "Monthly Compliance Support",
      description:
        "Ideal for businesses needing recurring GST, TDS, payroll, and filing assistance.",
      points: [
        "Fixed monthly cadence",
        "Deadline tracking and reminders",
        "Periodic compliance status summary",
      ],
    },
    {
      title: "Quarterly Review + Advisory",
      description:
        "For growing businesses that need periodic performance reviews and tax planning.",
      points: [
        "Quarterly business review",
        "Cash flow and margin insights",
        "Tax optimization opportunities",
      ],
    },
    {
      title: "Project-Based Engagement",
      description:
        "Suitable for one-time assignments such as registration, restructuring, or audit prep.",
      points: [
        "Clearly defined scope",
        "Milestone based execution",
        "Document checklist with timeline",
      ],
    },
  ];

  const readinessChecklist = [
    {
      heading: "For Tax & Compliance",
      items: [
        "Bank statements for the period",
        "Purchase and sales registers",
        "Previous returns and notices",
        "TDS challans and deduction records",
      ],
    },
    {
      heading: "For Advisory & Funding",
      items: [
        "Latest P&L and balance sheet",
        "Business projections",
        "Existing loan and liability details",
        "Key operational KPIs",
      ],
    },
  ];

  const faqs = [
    {
      question: "Do you provide one-time and ongoing services both?",
      answer:
        "Yes, you can choose project-based execution or monthly/quarterly support depending on your business requirement.",
    },
    {
      question: "How quickly can an engagement start?",
      answer:
        "After the first consultation and document review, most engagements can begin within a few business days.",
    },
    {
      question: "Will I receive a clear task timeline?",
      answer:
        "Yes, each engagement includes a timeline with deliverables, dependencies, and review checkpoints.",
    },
  ];

  return (
    <div className="ks-services-root">
      {/* ---------- HERO SECTION ---------- */}
      <section className="ks-services-hero">
        <div className="ks-services-container">
          <div className="ks-services-hero-grid">
            {/* LEFT TEXT */}
            <div className="ks-services-hero-left">
              <h1 className="ks-services-title">
                Professional
                <span className="ks-services-title-highlight">
                  {" "}Financial & Compliance Services
                </span>
              </h1>

              <p className="ks-services-lead">
                From tax planning and audit to corporate compliance and advisory,
                we provide end-to-end chartered accountancy services to support
                your growth.
              </p>

              <div className="ks-services-hero-cta-row">
                <button
                  onClick={() => router.push("/contact")}
                  className="ks-services-primary-btn"
                >
                  Book a Consultation
                </button>

                <button
                  onClick={() =>
                    document
                      .getElementById("services-list")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="ks-services-secondary-btn"
                >
                  View All Services
                </button>
              </div>
            </div>

            {/* RIGHT INFO CARD */}
            <div className="ks-services-hero-right">
              <div className="ks-services-hero-card">
                <div className="ks-services-hero-icon-wrap">
                  <Image
                    className="ks-logo-icon-img"
                    src="/Untitled-design.png"
                    alt="CA logo"
                    width={56}
                    height={56}
                  />
                </div>

                <h3 className="ks-services-hero-card-title">
                  Trusted Chartered Accountancy Partner
                </h3>

                <p className="ks-services-hero-card-text">
                  We help you stay compliant, optimize taxes, and make confident
                  decisions with expert insights and professional support.
                </p>

                <ul className="ks-services-hero-points">
                  <li>✔ End-to-end compliance management</li>
                  <li>✔ Tailored advisory for individuals & businesses</li>
                  <li>✔ Transparent process & regular communication</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES LIST ---------- */}
      <section id="services-list" className="ks-services-section">
        <div className="ks-services-container">
          <div className="ks-services-header">
            <h2 className="ks-services-header-title">
              Our <span className="ks-services-title-highlight">Services</span>
            </h2>
            <p className="ks-services-header-subtitle">
              A complete suite of chartered accountancy services designed to
              support your business at every stage.
            </p>
          </div>

          <div className="ks-services-grid">
            {services.map((service) => (
              <div key={service.title} className="ks-services-card">
                <div className="ks-services-card-icon-wrap">{service.icon}</div>

                <h3 className="ks-services-card-title">{service.title}</h3>

                <p className="ks-services-card-text">{service.description}</p>

                <ul className="ks-services-card-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span className="ks-check-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROCESS SECTION ---------- */}
      <section className="ks-services-process">
        <div className="ks-services-container">
          <div className="ks-services-process-header">
            <h2 className="ks-services-process-title">Our Process</h2>
            <p className="ks-services-process-subtitle">
              A structured approach ensuring clarity, compliance, and long-term
              success.
            </p>
          </div>

          <div className="ks-services-process-grid">
            {processSteps.map((step) => (
              <div key={step.step} className="ks-services-process-card">
                <div className="ks-services-process-step">{step.step}</div>

                <h3 className="ks-services-process-card-title">{step.title}</h3>

                <p className="ks-services-process-card-text">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- ENGAGEMENT OPTIONS ---------- */}
      <section className="ks-services-engagement-section">
        <div className="ks-services-container">
          <div className="ks-services-process-header">
            <h2 className="ks-services-process-title">Engagement Options</h2>
            <p className="ks-services-process-subtitle">
              Choose a model based on your workload, growth stage, and internal
              finance bandwidth.
            </p>
          </div>

          <div className="ks-services-engagement-grid">
            {engagementModels.map((model) => (
              <article key={model.title} className="ks-services-engagement-card">
                <h3>{model.title}</h3>
                <p>{model.description}</p>
                <ul>
                  {model.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- READINESS CHECKLIST ---------- */}
      <section className="ks-services-checklist-section">
        <div className="ks-services-container">
          <div className="ks-services-checklist-box">
            <div>
              <h2>Document Readiness Checklist</h2>
              <p>
                Keep these details ready to speed up onboarding and reduce
                back-and-forth during execution.
              </p>
            </div>
            <div className="ks-services-checklist-grid">
              {readinessChecklist.map((group) => (
                <div key={group.heading} className="ks-services-checklist-card">
                  <h3>{group.heading}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="ks-services-faq-section">
        <div className="ks-services-container">
          <div className="ks-services-process-header">
            <h2 className="ks-services-process-title">Frequently Asked Questions</h2>
          </div>
          <div className="ks-services-faq-list">
            {faqs.map((faq) => (
              <details key={faq.question} className="ks-services-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="ks-services-bottom-cta">
        <div className="ks-services-container">
          <div className="ks-services-bottom-cta-box">
            <div>
              <h2>Need help deciding the right service combination?</h2>
              <p>
                Share your current challenge and we will suggest a practical
                engagement model.
              </p>
            </div>
            <button
              type="button"
              onClick={() => router.push("/contact")}
              className="ks-services-primary-btn"
            >
              Talk To An Expert
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

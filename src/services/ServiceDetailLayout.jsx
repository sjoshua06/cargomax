import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";

import Button from "../components/common/Button";
import FAQ from "../home/FAQ";
import { companyInfo } from "../data/navigation";
import "../styles/service-detail.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const QUOTE_ENDPOINT = import.meta.env.VITE_QUOTE_ENDPOINT;

/**
 * Sticky enquiry form in the right sidebar — isolated state so typing
 * never re-renders the main service content.
 */
export function ServiceEnquiryForm({ serviceName }) {
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name")?.toString().trim() ?? "";
    const email = data.get("email")?.toString().trim() ?? "";
    const note = data.get("note")?.toString().trim() ?? "";

    if (!name || !EMAIL_RE.test(email) || !note) {
      setStatus({
        type: "error",
        message: "Please fill in your name, a valid email address, and shipment note.",
      });
      return;
    }

    if (!QUOTE_ENDPOINT) {
      setStatus({
        type: "info",
        message: `Direct form submission is being connected — please email ${companyInfo.email} or use our Contact page.`,
      });
      return;
    }

    setStatus({ type: "loading", message: "Sending request…" });
    try {
      const honey = data.get("_honey")?.toString() ?? "";
      const res = await fetch(QUOTE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          service: serviceName,
          name,
          email,
          note,
          _honey: honey,
          _subject: `${serviceName} Request — ${name}`,
          _replyto: email,
          _template: "table",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));

      const resData = await res.json().catch(() => null);
      if (resData && (resData.success === false || resData.success === "false")) {
        throw new Error(resData.message || "Submission rejected");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Thank you — our team will reply shortly.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Could not send right now. Please try again or call our desk.",
      });
    }
  }

  return (
    <form className="sd-form" onSubmit={handleSubmit} noValidate>
      <div className="sd-field">
        <label htmlFor="sd-name" className="sd-label">
          Name <span className="sd-required">*</span>
        </label>
        <input
          id="sd-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          className="sd-input"
          required
        />
      </div>

      <div className="sd-field">
        <label htmlFor="sd-email" className="sd-label">
          Email Address <span className="sd-required">*</span>
        </label>
        <input
          id="sd-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          className="sd-input"
          required
        />
      </div>

      <div className="sd-field">
        <label htmlFor="sd-note" className="sd-label">
          Shipment Details <span className="sd-required">*</span>
        </label>
        <textarea
          id="sd-note"
          name="note"
          rows="4"
          placeholder="Origin, destination, commodity, estimated volume…"
          className="sd-input sd-textarea"
          required
        />
      </div>

      <input
        type="text"
        name="_honey"
        className="visually-hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button
        type="submit"
        className="sd-submit"
        disabled={status.type === "loading"}
      >
        {status.type === "loading" ? "Sending…" : "Request a Quote"}
      </button>

      {status.type !== "idle" ? (
        <p className={`sd-status is-${status.type}`} aria-live="polite">
          {status.message}
        </p>
      ) : null}
    </form>
  );
}

/**
 * Reusable Service Detail page layout — modelled on CargoHype's service detail page
 * and styled with CargoMax's Deep Navy / Cargo Red / White / Light Grey palette.
 */
function ServiceDetailLayout({ data }) {
  const {
    hero,
    stats,
    incoterms,
    hubs,
    overview,
    features,
    midImage,
    whyChoose,
    benefits,
    howItWorks,
    closingCta,
    sidebar,
  } = data;

  return (
    <main>
      {/* ---------- Full-bleed Hero ---------- */}
      <section className="sd-hero" aria-labelledby="sd-hero-heading">
        <div className="sd-hero__media" aria-hidden="true">
          <img
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            fetchPriority="high"
            decoding="async"
            className="sd-hero__img"
          />
          <div className="sd-hero__overlay" />
        </div>

        <div className="container sd-hero__container">
          <Link to="/services" className="sd-back-link">
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            <span>All Services</span>
          </Link>

          <div className="sd-hero__content">
            <div className="sd-hero__left">
              <div className="sd-hero__badge">
                <span className="sd-hero__badge-dot" aria-hidden="true" />
                <span className="sd-hero__badge-text">{hero.badge}</span>
              </div>
              <h1 id="sd-hero-heading" className="sd-hero__title">
                {hero.title}
              </h1>
            </div>

            <p className="sd-hero__summary">{hero.summary}</p>
          </div>
        </div>
      </section>

      {/* ---------- Two-column Details + Sticky Request Sidebar ---------- */}
      <section className="sd-body">
        <div className="container">
          <div className="sd-grid">
            {/* Left main content column */}
            <div className="sd-main">
              {/* 3-stat strip */}
              <div className="sd-stats">
                {stats.map((stat) => (
                  <div key={stat.label} className="sd-stat">
                    <div className="sd-stat__value">
                      <span className="sd-stat__num">{stat.value}</span>
                      {stat.suffix ? (
                        <span className="sd-stat__suffix">{stat.suffix}</span>
                      ) : null}
                      {stat.unit ? (
                        <span className="sd-stat__unit">{stat.unit}</span>
                      ) : null}
                    </div>
                    <span className="sd-stat__label">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Optional Overview block (e.g. "What is Warehousing?") */}
              {overview ? (
                <div className="sd-block">
                  <div className="section-badge">
                    <span className="section-badge__dot" aria-hidden="true" />
                    <span className="section-badge__text">{overview.badge}</span>
                  </div>
                  <h2 className="sd-heading">{overview.title}</h2>
                  <p className="sd-lead">{overview.description}</p>
                </div>
              ) : null}

              {/* Optional 9-card Incoterms grid (Sea Consolidation) */}
              {incoterms ? (
                <div className="sd-block">
                  <div className="section-badge">
                    <span className="section-badge__dot" aria-hidden="true" />
                    <span className="section-badge__text">{incoterms.badge}</span>
                  </div>

                  <h2 className="sd-heading">{incoterms.title}</h2>
                  {incoterms.summary ? (
                    <p className="sd-lead">{incoterms.summary}</p>
                  ) : null}

                  <div className="sd-incoterms-grid">
                    {incoterms.items.map((term) => (
                      <Link
                        key={term.slug}
                        to={`/services/sea-freight/${term.slug}`}
                        className="sd-incoterm-card"
                      >
                        <div className="sd-incoterm-card__top">
                          <span className="sd-incoterm-card__num">
                            {term.number}
                          </span>
                          <span className="sd-incoterm-card__code">
                            {term.code}
                          </span>
                        </div>

                        <div className="sd-incoterm-card__media">
                          <img
                            src={term.image.src}
                            alt={term.image.alt}
                            width={term.image.width}
                            height={term.image.height}
                            loading="lazy"
                            decoding="async"
                            className="sd-incoterm-card__img"
                          />
                        </div>

                        <div className="sd-incoterm-card__body">
                          <h3 className="sd-incoterm-card__title">
                            {term.name}
                          </h3>
                          <p className="sd-incoterm-card__desc">
                            {term.cardSummary}
                          </p>
                          <span className="sd-incoterm-card__link">
                            <span>View Details</span>
                            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Optional CFS Loading Hubs & Destinations (Sea Consolidation) */}
              {hubs ? (
                <div className="sd-block">
                  <div className="section-badge">
                    <span className="section-badge__dot" aria-hidden="true" />
                    <span className="section-badge__text">{hubs.badge}</span>
                  </div>

                  <h2 className="sd-heading">{hubs.title}</h2>
                  {hubs.summary ? (
                    <p className="sd-lead">{hubs.summary}</p>
                  ) : null}

                  <div className="sd-cards-grid sd-cards-grid--two">
                    {hubs.loadingHubs.map((hub) => (
                      <article key={hub.city} className="sd-card">
                        <div className="sd-card__top">
                          <span className="sd-card__tag sd-hub__tag">
                            <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                            <span>CFS Loading Hub</span>
                          </span>
                          <h3 className="sd-card__title">{hub.city}</h3>
                        </div>
                        <p className="sd-card__desc">{hub.facility}</p>
                      </article>
                    ))}
                  </div>

                  {hubs.destinations?.length ? (
                    <div className="sd-destinations">
                      <span className="sd-included__label">
                        Direct box service destinations
                      </span>
                      <ul className="sd-destinations__list">
                        {hubs.destinations.map((dest) => (
                          <li key={dest} className="sd-destination-pill">
                            {dest}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Key Features */}
              <div className="sd-block">
                <div className="section-badge">
                  <span className="section-badge__dot" aria-hidden="true" />
                  <span className="section-badge__text">{features.badge}</span>
                </div>

                <h2 className="sd-heading">{features.title}</h2>

                <div className="sd-included">
                  <span className="sd-included__label">{features.label}</span>
                  {features.items.map((item, idx) => (
                    <div
                      key={item.number}
                      className={`sd-included__row${idx === 0 ? " is-first" : ""}`}
                    >
                      <span className="sd-included__num">{item.number}</span>
                      <div className="sd-included__copy">
                        <h3 className="sd-included__title">{item.title}</h3>
                        <p className="sd-included__desc">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wide visual break */}
              {midImage ? (
                <div className="sd-visual">
                  <img
                    src={midImage.src}
                    alt={midImage.alt}
                    width={midImage.width}
                    height={midImage.height}
                    loading="lazy"
                    decoding="async"
                    className="sd-visual__img"
                  />
                </div>
              ) : null}

              {/* SEC / 02 — Why Choose CargoMax */}
              <div className="sd-block">
                <div className="section-badge">
                  <span className="section-badge__dot" aria-hidden="true" />
                  <span className="section-badge__text">{whyChoose.badge}</span>
                </div>

                <h2 className="sd-heading">{whyChoose.title}</h2>

                <div className="sd-cards-grid sd-cards-grid--two">
                  {whyChoose.items.map((card) => (
                    <article key={card.tag} className="sd-card">
                      <div className="sd-card__top">
                        <span className="sd-card__tag">{card.tag}</span>
                        <h3 className="sd-card__title">{card.title}</h3>
                      </div>
                      <p className="sd-card__desc">{card.description}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* SEC / 03 — Business Benefits */}
              <div className="sd-block">
                <div className="section-badge">
                  <span className="section-badge__dot" aria-hidden="true" />
                  <span className="section-badge__text">{benefits.badge}</span>
                </div>

                <h2 className="sd-heading">{benefits.title}</h2>

                <div className="sd-cards-grid sd-cards-grid--three">
                  {benefits.items.map((card) => (
                    <article key={card.tag} className="sd-card">
                      <div className="sd-card__top">
                        <span className="sd-card__tag">{card.tag}</span>
                        <h3 className="sd-card__title">{card.title}</h3>
                      </div>
                      <p className="sd-card__desc">{card.description}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Optional How This Service Works */}
              {howItWorks ? (
                <div className="sd-block">
                  <div className="section-badge">
                    <span className="section-badge__dot" aria-hidden="true" />
                    <span className="section-badge__text">{howItWorks.badge}</span>
                  </div>

                  <h2 className="sd-heading">{howItWorks.title}</h2>
                  <p className="sd-lead">{howItWorks.summary}</p>

                  <div className="sd-steps">
                    {howItWorks.steps.map((step) => (
                      <div key={step.tag} className="sd-step">
                        <span className="sd-step__tag">{step.tag}</span>
                        <h3 className="sd-step__title">{step.title}</h3>
                        <p className="sd-step__desc">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Closing Get Started banner */}
              <div className="sd-cta-banner">
                <h2 className="sd-cta-banner__title">{closingCta.title}</h2>
                <p className="sd-cta-banner__summary">{closingCta.summary}</p>
                <div className="sd-cta-banner__action">
                  <Button to={closingCta.ctaTo} variant="primary">
                    {closingCta.ctaLabel}
                  </Button>
                </div>
              </div>
            </div>

            {/* Right sticky sidebar */}
            <aside className="sd-sidebar" aria-label="Request a quote">
              <div className="sd-sidebar__sticky">
                <div className="sd-highlight-card">
                  <span className="sd-highlight-card__tag">
                    {sidebar.highlightTag}
                  </span>
                  <p className="sd-highlight-card__title">
                    {sidebar.highlightTitle}
                  </p>
                </div>

                <div className="sd-form-card">
                  <div className="section-badge section-badge--subtle">
                    <span className="section-badge__dot" aria-hidden="true" />
                    <span className="section-badge__text">Submit a request</span>
                  </div>
                  <h2 className="sd-form-card__title">
                    Interested in this service?
                  </h2>

                  <ServiceEnquiryForm serviceName={sidebar.serviceName} />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------- Answers Before You Ask ---------- */}
      <FAQ />
    </main>
  );
}

export default ServiceDetailLayout;

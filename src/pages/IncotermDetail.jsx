import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

import Button from "../components/common/Button";
import { ServiceEnquiryForm } from "../services/ServiceDetailLayout";
import FAQ from "../home/FAQ";
import NotFound from "./NotFound";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { incotermsBySlug, incotermsList } from "../data/incoterms";
import "../styles/service-detail.css";

function IncotermDetail() {
  const { term } = useParams();
  const item = incotermsBySlug[term?.toLowerCase()];

  useDocumentTitle(item ? item.title : "Not Found");

  if (!item) {
    return <NotFound />;
  }

  return (
    <main className="sd-page">
      {/* ---------- Hero ---------- */}
      <section className="sd-hero" aria-labelledby="sd-hero-heading">
        <div className="sd-hero__media" aria-hidden="true">
          <img
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            fetchPriority="high"
            decoding="async"
            className="sd-hero__img"
          />
          <div className="sd-hero__overlay" />
        </div>

        <div className="container sd-hero__container">
          <Link to="/services/sea-freight" className="sd-back-link">
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            <span>Sea Consolidation Services</span>
          </Link>

          <div className="sd-hero__content">
            <div className="sd-hero__left">
              <div className="sd-hero__badge">
                <span className="sd-hero__badge-dot" aria-hidden="true" />
                <span className="sd-hero__badge-text">
                  SEA CONSOLIDATION / {item.number} — {item.code}
                </span>
              </div>
              <h1 id="sd-hero-heading" className="sd-hero__title">
                {item.title}
              </h1>
            </div>

            <p className="sd-hero__summary">{item.heroSummary}</p>
          </div>
        </div>
      </section>

      {/* ---------- Body + Sticky Request Sidebar ---------- */}
      <section className="sd-body">
        <div className="container">
          <div className="sd-grid">
            {/* Left content column */}
            <div className="sd-main">
              {/* Overview */}
              <div className="sd-block">
                <div className="section-badge">
                  <span className="section-badge__dot" aria-hidden="true" />
                  <span className="section-badge__text">
                    SEC / 01 Overview
                  </span>
                </div>
                <h2 className="sd-heading">How {item.code} Works</h2>
                <p className="sd-lead">{item.overview}</p>
              </div>

              {/* Risk & Best Fit summary strip */}
              <div className="sd-cards-grid sd-cards-grid--two">
                <article className="sd-card">
                  <div className="sd-card__top">
                    <span className="sd-card__tag">Risk Transfer</span>
                    <h3 className="sd-card__title">When Risk Transfers</h3>
                  </div>
                  <p className="sd-card__desc">{item.riskTransfer}</p>
                </article>

                <article className="sd-card">
                  <div className="sd-card__top">
                    <span className="sd-card__tag">Best Suited For</span>
                    <h3 className="sd-card__title">Ideal Use Case</h3>
                  </div>
                  <p className="sd-card__desc">{item.bestFor}</p>
                </article>
              </div>

              {/* Seller vs Buyer Responsibilities */}
              <div className="sd-block">
                <div className="section-badge">
                  <span className="section-badge__dot" aria-hidden="true" />
                  <span className="section-badge__text">
                    SEC / 02 Responsibilities
                  </span>
                </div>
                <h2 className="sd-heading">
                  Seller vs. Buyer Responsibilities
                </h2>

                <div className="sd-cards-grid sd-cards-grid--two">
                  <article className="sd-card">
                    <div className="sd-card__top">
                      <span className="sd-card__tag">Seller / Origin</span>
                      <h3 className="sd-card__title">What Seller Handles</h3>
                    </div>
                    <ul className="sd-resp-list">
                      {item.sellerHandles.map((point) => (
                        <li key={point} className="sd-resp-item">
                          <CheckCircle2 size={17} strokeWidth={2} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>

                  <article className="sd-card">
                    <div className="sd-card__top">
                      <span className="sd-card__tag">Buyer / Consignee</span>
                      <h3 className="sd-card__title">What Buyer Handles</h3>
                    </div>
                    <ul className="sd-resp-list">
                      {item.buyerHandles.map((point) => (
                        <li key={point} className="sd-resp-item">
                          <CheckCircle2 size={17} strokeWidth={2} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </div>

              {/* How CargoMax Supports This Term */}
              <div className="sd-block">
                <div className="section-badge">
                  <span className="section-badge__dot" aria-hidden="true" />
                  <span className="section-badge__text">
                    SEC / 03 CargoMax Execution
                  </span>
                </div>
                <h2 className="sd-heading">
                  How CargoMax Supports Your {item.code} Shipments
                </h2>
                <p className="sd-lead">{item.cargoMaxSupport}</p>
              </div>

              {/* Switcher across all 9 Incoterms */}
              <div className="sd-block">
                <div className="section-badge">
                  <span className="section-badge__dot" aria-hidden="true" />
                  <span className="section-badge__text">
                    Explore Other Terms
                  </span>
                </div>
                <div className="sd-term-switcher">
                  {incotermsList.map((t) => (
                    <Link
                      key={t.slug}
                      to={`/services/sea-freight/${t.slug}`}
                      className={`sd-term-pill${
                        t.slug === item.slug ? " is-active" : ""
                      }`}
                    >
                      <span>{t.code}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Closing CTA */}
              <div className="sd-cta-banner">
                <h2 className="sd-cta-banner__title">
                  Ready to Ship on {item.code} Terms?
                </h2>
                <p className="sd-cta-banner__summary">
                  Share your origin, destination, and cargo details with our sea
                  consolidation desk for a tailored {item.code} quote.
                </p>
                <div className="sd-cta-banner__action">
                  <Button to="/contact" variant="primary">
                    Contact Our Team
                  </Button>
                </div>
              </div>
            </div>

            {/* Right sticky sidebar */}
            <aside className="sd-sidebar" aria-label="Request a quote">
              <div className="sd-sidebar__sticky">
                <div className="sd-highlight-card">
                  <span className="sd-highlight-card__tag">
                    Sea consolidation desk
                  </span>
                  <p className="sd-highlight-card__title">
                    {item.title} — LCL &amp; FCL execution
                  </p>
                </div>

                <div className="sd-form-card">
                  <div className="section-badge section-badge--subtle">
                    <span className="section-badge__dot" aria-hidden="true" />
                    <span className="section-badge__text">Submit a request</span>
                  </div>
                  <h2 className="sd-form-card__title">
                    Interested in {item.code} shipping?
                  </h2>

                  <ServiceEnquiryForm
                    serviceName={`Sea Consolidation — ${item.code}`}
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FAQ />
    </main>
  );
}

export default IncotermDetail;

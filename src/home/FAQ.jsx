import { useState } from "react";
import { Plus } from "lucide-react";

import { faqContent } from "../data/home";
import "../styles/faq.css";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggleItem(index) {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  }

  const { badge, title, summary, image, items } = faqContent;

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-grid">
          {/* ---------- Left column: port coordinator photo ---------- */}
          <div className="faq-media">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              className="faq-img"
            />
          </div>

          {/* ---------- Right column: heading + accordion ---------- */}
          <div className="faq-content">
            <div className="faq-head">
              <div className="section-badge">
                <span className="section-badge__dot" aria-hidden="true" />
                <span className="section-badge__text">{badge}</span>
              </div>

              <h2 id="faq-heading" className="faq-title">
                {title}
              </h2>

              <p className="faq-summary">{summary}</p>
            </div>

            <div className="faq-list">
              {items.map((item, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${index}`;
                const buttonId = `faq-button-${index}`;

                return (
                  <div
                    key={item.id}
                    className={`faq-item${isOpen ? " is-open" : ""}`}
                  >
                    <button
                      id={buttonId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                    >
                      <span className="faq-trigger__left">
                        <span className="faq-index">{item.id}</span>
                        <span className="faq-question">{item.question}</span>
                      </span>
                      <span className="faq-icon" aria-hidden="true">
                        <Plus size={20} strokeWidth={1.75} />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="faq-panel"
                    >
                      <div className="faq-panel__inner">
                        <p className="faq-answer">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;

import { useEffect, useRef, useState } from "react";

import { trustedCompanies } from "../data/home";
import "../styles/marquee.css";

const INTERVAL_MS = 1000;
const ITEMS = trustedCompanies.logos;
const COUNT = ITEMS.length;

function getReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function CompanyMarquee() {
  const sectionRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === "undefined" ? true : !document.hidden
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(getReducedMotion);

  const remainingRef = useRef(INTERVAL_MS);
  const startedAtRef = useRef(0);

  const isRunning =
    inView && tabVisible && !isHovered && !isFocused && !prefersReduced;

  // Respect OS prefers-reduced-motion preference
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setPrefersReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Run autoplay only while the section is visible in the viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Pause autoplay when the browser tab becomes inactive
  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Automatic 2.5-second slideshow timer with accurate pause/resume
  useEffect(() => {
  if (!isRunning || COUNT <= 1) return undefined;

  let completed = false;
  startedAtRef.current = performance.now();

  const timer = window.setTimeout(() => {
    completed = true;
    remainingRef.current = INTERVAL_MS;
    setActiveIndex((prev) => (prev + 1) % COUNT);
  }, remainingRef.current);

  return () => {
    window.clearTimeout(timer);

    if (!completed) {
      const elapsed = performance.now() - startedAtRef.current;

      remainingRef.current = Math.max(
        100,
        remainingRef.current - elapsed
      );
    }
  };
}, [isRunning, activeIndex]);

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <section
      id="trusted-companies"
      ref={sectionRef}
      className="accreditations-section"
      aria-labelledby="accreditations-heading"
    >
      <div className="container">
        <div className="accreditations-layout">
          {/* ---------- Left Column (~45%): Eyebrow & Stationary Headline ---------- */}
          <div className="accreditations-left">
            <div className="accreditations-eyebrow">
              <span className="accreditations-eyebrow__rule" aria-hidden="true" />
              <span className="accreditations-eyebrow__text">
                {trustedCompanies.eyebrow}
              </span>
            </div>

            <h2 id="accreditations-heading" className="accreditations-title">
              {trustedCompanies.title}
            </h2>
          </div>

          {/* ---------- Right Column (~55%): Automatic Unified Slideshow ---------- */}
          <div
            className="accreditations-slideshow"
            role="region"
            aria-roledescription="carousel"
            aria-label="Global network memberships and accreditations"
            tabIndex={0}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsFocused(true)}
            onBlur={handleBlur}
          >
            {ITEMS.map((org, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={org.id}
                  className={`accreditations-slide${isActive ? " is-active" : ""}`}
                  aria-hidden={!isActive}
                >
                  <div className="accreditations-media">
                    <img
                      src={org.src}
                      alt={org.title}
                      width={org.width}
                      height={org.height}
                      loading="lazy"
                      decoding="async"
                      className={`accreditations-logo${
                        org.trimBorder ? " accreditations-logo--trim" : ""
                      }`}
                    />
                  </div>

                  <div className="accreditations-copy">
                    <h3 className="accreditations-name">{org.title}</h3>
                    <p className="accreditations-class">{org.classification}</p>
                    <p className="accreditations-desc">{org.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyMarquee;

import { servicesHeroContent } from "../data/services";
import "../styles/services-hero.css";

function ServicesHero() {
  const { badge, title, summary, image } = servicesHeroContent;

  return (
    <section
      id="service-hero"
      className="services-hero"
      aria-labelledby="services-hero-heading"
    >
      <div className="services-hero__media" aria-hidden="true">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          fetchPriority="high"
          decoding="async"
          className="services-hero__img"
        />
        <div className="services-hero__overlay" />
      </div>

      <div className="container services-hero__container">
        <div className="services-hero__content">
          <div className="services-hero__left">
            <div className="services-hero__badge">
              <span className="services-hero__badge-dot" aria-hidden="true" />
              <span className="services-hero__badge-text">{badge}</span>
            </div>

            <h1 id="services-hero-heading" className="services-hero__title">
              {title}
            </h1>
          </div>

          <div className="services-hero__right">
            <p className="services-hero__summary">{summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesHero;

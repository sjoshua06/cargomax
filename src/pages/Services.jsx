import useDocumentTitle from "../hooks/useDocumentTitle";
import ServicesHero from "../services/ServicesHero";
import ServicesPreview from "../home/ServicesPreview";
import FAQ from "../home/FAQ";

function Services() {
  useDocumentTitle(
    "Services",
    "Explore CargoMax freight solutions: Sea Consolidation, Air Freight Forwarding, Warehousing, and Customs Brokerage."
  );

  return (
    <main>
      <ServicesHero />
      <ServicesPreview />
      <FAQ />
    </main>
  );
}

export default Services;

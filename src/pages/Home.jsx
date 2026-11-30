import Hero from "../home/Hero";
import CompanyMarquee from "../home/CompanyMarquee";
import GlobalNetwork from "../home/GlobalNetwork";
import ServicesPreview from "../home/ServicesPreview";
import HowWeWork from "../home/HowWeWork";
import TrackingWidget from "../home/TrackingWidget";
import FAQ from "../home/FAQ";

function Home() {
  return (
    <main>
      <Hero />
      <CompanyMarquee />
      <GlobalNetwork />
      <ServicesPreview />
      <HowWeWork />
      <TrackingWidget />
      <FAQ />
    </main>
  );
}

export default Home;

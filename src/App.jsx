import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

// Route-level code splitting — each page loads its own chunk.
const Home = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
const SeaFreight = lazy(() => import("./pages/SeaFreight"));
const IncotermDetail = lazy(() => import("./pages/IncotermDetail"));
const AirFreight = lazy(() => import("./pages/AirFreight"));
const Warehousing = lazy(() => import("./pages/Warehousing"));
const CustomsBrokerage = lazy(() => import("./pages/CustomsBrokerage"));
const Tracking = lazy(() => import("./pages/Tracking"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const pageFallback = (
  <main className="page-offset" aria-live="polite" style={{ minHeight: "70vh" }} />
);

/** Scroll to top on route change (but let #hash links jump to their target). */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />

      <Suspense fallback={pageFallback}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/sea-freight" element={<SeaFreight />} />
          <Route path="/services/sea-freight/:term" element={<IncotermDetail />} />
          <Route path="/services/air-freight" element={<AirFreight />} />
          <Route path="/services/warehousing" element={<Warehousing />} />
          <Route path="/services/customs-brokerage" element={<CustomsBrokerage />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      <Footer />
    </>
  );
}

export default App;

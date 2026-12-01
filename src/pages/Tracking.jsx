import useDocumentTitle from "../hooks/useDocumentTitle";
import TrackingHero from "../tracking/TrackingHero";
import TrackingForm from "../tracking/TrackingForm";

import "../styles/tracking.css";

function Tracking() {
  useDocumentTitle(
    "Track Your Shipment",
    "Submit your B/L, AWB, container, or job reference to request an operations-verified shipment status update from CargoMax."
  );

  return (
    <main>
      <TrackingHero />
      <TrackingForm />
    </main>
  );
}

export default Tracking;

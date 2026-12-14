import useDocumentTitle from "../hooks/useDocumentTitle";
import TrackingHero from "../tracking/TrackingHero";
import LiveTrackingLookup from "../tracking/LiveTrackingLookup";
import TrackingForm from "../tracking/TrackingForm";

import "../styles/tracking.css";

function Tracking() {
  useDocumentTitle(
    "Track Your Shipment",
    "Track your CargoMax export shipment live by House B/L or container number, or request an operations-verified status update."
  );

  return (
    <main>
      <TrackingHero />
      <LiveTrackingLookup />
      <div id="manual-tracking-enquiry">
        <TrackingForm />
      </div>
    </main>
  );
}

export default Tracking;

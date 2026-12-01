import ServiceDetailLayout from "../services/ServiceDetailLayout";
import { airFreightData } from "../data/services";
import useDocumentTitle from "../hooks/useDocumentTitle";

function AirFreight() {
  useDocumentTitle(
    "Air Freight",
    "Express and consolidated air freight forwarding connecting your business to global markets with CargoMax."
  );
  return <ServiceDetailLayout data={airFreightData} />;
}

export default AirFreight;

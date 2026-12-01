import ServiceDetailLayout from "../services/ServiceDetailLayout";
import { airFreightData } from "../data/services";
import useDocumentTitle from "../hooks/useDocumentTitle";

function AirFreight() {
  useDocumentTitle("Air Freight");
  return <ServiceDetailLayout data={airFreightData} />;
}

export default AirFreight;

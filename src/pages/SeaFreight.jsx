import ServiceDetailLayout from "../services/ServiceDetailLayout";
import { seaFreightData } from "../data/services";
import useDocumentTitle from "../hooks/useDocumentTitle";

function SeaFreight() {
  useDocumentTitle("Sea Consolidation Services");
  return <ServiceDetailLayout data={seaFreightData} />;
}

export default SeaFreight;

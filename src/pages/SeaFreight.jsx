import ServiceDetailLayout from "../services/ServiceDetailLayout";
import { seaFreightData } from "../data/services";
import useDocumentTitle from "../hooks/useDocumentTitle";

function SeaFreight() {
  useDocumentTitle(
    "Sea Consolidation Services",
    "Cost-effective LCL and FCL sea consolidation from India CFS hubs to global ports across all Incoterms."
  );
  return <ServiceDetailLayout data={seaFreightData} />;
}

export default SeaFreight;

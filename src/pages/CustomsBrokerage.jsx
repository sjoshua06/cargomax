import ServiceDetailLayout from "../services/ServiceDetailLayout";
import { customsBrokerageData } from "../data/services";
import useDocumentTitle from "../hooks/useDocumentTitle";

function CustomsBrokerage() {
  useDocumentTitle(
    "Customs Brokerage",
    "In-house licensed customs brokerage, HS classification, duty calculation, and pre-arrival clearance."
  );
  return <ServiceDetailLayout data={customsBrokerageData} />;
}

export default CustomsBrokerage;

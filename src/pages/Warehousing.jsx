import ServiceDetailLayout from "../services/ServiceDetailLayout";
import { warehousingData } from "../data/services";
import useDocumentTitle from "../hooks/useDocumentTitle";

function Warehousing() {
  useDocumentTitle(
    "Warehousing",
    "Secure storage, real-time inventory management, and order fulfillment tailored to your dispatch schedule."
  );
  return <ServiceDetailLayout data={warehousingData} />;
}

export default Warehousing;

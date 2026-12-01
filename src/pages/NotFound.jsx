import PagePlaceholder from "../components/common/PagePlaceholder";
import useDocumentTitle from "../hooks/useDocumentTitle";

function NotFound() {
  useDocumentTitle("Page Not Found");
  return <PagePlaceholder title="404 — Page not found" text="The page you're looking for doesn't exist." />;
}

export default NotFound;

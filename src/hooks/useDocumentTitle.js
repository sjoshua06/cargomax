import { useEffect } from "react";

const SITE_URL = "https://cargomax.co.in";
const DEFAULT_TITLE = "CargoMax | Freight Forwarding & Logistics";
const DEFAULT_DESCRIPTION =
  "CargoMax — sea consolidation, air freight forwarding, warehousing, and customs brokerage from India to global ports.";

function setMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

/**
 * Updates per-route <title>, meta description, canonical URL,
 * and Open Graph tags.
 *
 *   useDocumentTitle("Air Freight", "Express and consolidated air cargo...");
 */
export default function useDocumentTitle(title, description) {
  useEffect(() => {
    const fullTitle = title ? `${title} | CargoMax` : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESCRIPTION;
    const canonicalUrl = `${SITE_URL}${window.location.pathname}`;

    document.title = fullTitle;
    setMetaTag('meta[name="description"]', "name", "description", desc);
    setMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
      desc
    );
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setCanonical(canonicalUrl);
  }, [title, description]);
}

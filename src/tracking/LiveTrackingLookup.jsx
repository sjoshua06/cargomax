import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  Info,
  PackageSearch,
  Search,
  Ship,
} from "lucide-react";
import Container from "../components/common/Container";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

function val(v, fallback = "—") {
  if (v === null || v === undefined || v === "") return fallback;
  return String(v);
}

function formatDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatEtdEta(etd, eta) {
  if (etd && eta) return `${etd}  —  ${eta}`;
  if (etd) return etd;
  if (eta) return eta;
  return "—";
}

function DetailTable({ title, rows }) {
  return (
    <div className="track-table-block">
      <div className="track-table-bar">
        <span className="track-table-bar__accent" aria-hidden="true" />
        <h3 className="track-table-bar__title">{title}</h3>
      </div>

      <div className="track-table-scroll">
        <table className="track-kv-table">
          <tbody>
            {rows.map((pair, idx) => (
              <tr key={idx}>
                <th scope="row">{pair[0].label}</th>
                <td>{pair[0].value}</td>
                <th scope="row">{pair[1].label}</th>
                <td>{pair[1].value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ShipmentRecordTables({ item, index, total }) {
  const maskedText = item.isSharedLclContainer ? "Enter HBL to view" : "—";

  const shipmentRows = [
    [
      { label: "House B/L No", value: val(item.hblNumber, maskedText) },
      { label: "Shipment Type", value: val(item.shipmentType) },
    ],
    [
      { label: "Port of Loading", value: val(item.portOfLoading) },
      { label: "Container No", value: val(item.containerNumber) },
    ],
    [
      {
        label: "ETD / ETA Destination",
        value: formatEtdEta(
          item.etdMaa,
          item.etaFinalDestination || item.etaDest
        ),
      },
      { label: "Feeder Vessel & Voy", value: val(item.feederVesselVoy) },
    ],
    [
      {
        label: "Destination Port",
        value: val(item.destinationPort, maskedText),
      },
      {
        label: "Final Destination",
        value: val(item.finalDestination, maskedText),
      },
    ],
    [
      {
        label: "DO Released Date",
        value: val(item.doReleasedOn, maskedText),
      },
      { label: "Latest Status", value: val(item.latestStatus, "In Transit") },
    ],
  ];

  const cargoRows = [
    [
      {
        label: "Volume (CBM)",
        value: item.volume !== null ? `${item.volume} CBM` : maskedText,
      },
      {
        label: "Gross Weight (KGS)",
        value:
          item.grossWeight !== null ? `${item.grossWeight} KGS` : maskedText,
      },
    ],
    [
      {
        label: "No. of Packages",
        value: item.packages !== null ? String(item.packages) : maskedText,
      },
      { label: "Container Type", value: val(item.containerType) },
    ],
  ];

  const transhipmentRows = [
    [
      { label: "Mother Vessel & Voy", value: val(item.motherVesselVoy) },
      {
        label: "POD / Final Dest.",
        value: val(item.destinationPort, maskedText),
      },
    ],
    [
      { label: "ETD Hub", value: val(item.etdHub) },
      { label: "ETA Dest.", value: val(item.etaDest) },
    ],
    [
      { label: "2nd Leg Connection", value: val(item.secondLegConnection) },
      { label: "ETD 2nd Hub", value: val(item.etdSecondHub) },
    ],
    [
      {
        label: "ETA Final Destination",
        value: val(item.etaFinalDestination),
      },
      { label: "Status Updated", value: formatDateTime(item.statusUpdatedAt) },
    ],
  ];

  if (item.thirdLegConnection || item.etdThirdHub) {
    transhipmentRows.push([
      { label: "3rd Leg Connection", value: val(item.thirdLegConnection) },
      { label: "ETD 3rd Hub", value: val(item.etdThirdHub) },
    ]);
  }

  return (
    <div className="track-result-card">
      {/* Compact shipment summary bar */}
      <div className="track-result-head">
        <div className="track-result-head__left">
          <div className="track-result-badges">
            <span className="track-pill track-pill--navy">
              {item.shipmentType}
            </span>
            {total > 1 ? (
              <span className="track-pill track-pill--muted">
                Container {index + 1} of {total}
              </span>
            ) : null}
          </div>

          <div className="track-result-route">
            <Ship size={18} aria-hidden="true" />
            <span>{val(item.portOfLoading)}</span>
            {item.destinationPort ? (
              <>
                <ArrowRight size={15} aria-hidden="true" />
                <span>{item.destinationPort}</span>
              </>
            ) : null}
          </div>
        </div>

        <div className="track-result-head__right">
          <span className="track-status-label">Latest Status</span>
          <span className="track-status-pill">
            {val(item.latestStatus, "In Transit")}
          </span>
        </div>
      </div>

      {/* Three structured freight tables */}
      <div className="track-tables-stack">
        <DetailTable title="Shipment Details" rows={shipmentRows} />
        <DetailTable title="Cargo Details" rows={cargoRows} />
        <DetailTable title="Transhipment Details" rows={transhipmentRows} />
      </div>
    </div>
  );
}

function LiveTrackingLookup() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [lastSearched, setLastSearched] = useState("");

  async function runLookup(raw) {
    const trimmed = raw.trim();
    if (trimmed.length < 2) {
      setError("Please enter a valid House B/L number or container number.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setLastSearched(trimmed);

    try {
      const res = await fetch(
        `${API_BASE}/api/tracking?q=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json().catch(() => ({}));

      if (res.status === 404) {
        setResult({
          found: false,
          message: data.message || "No matching shipment found.",
        });
        return;
      }

      if (!res.ok) {
        throw new Error(
          data.error || data.message || `Tracking service error (HTTP ${res.status})`
        );
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message ||
          "Unable to reach live tracking right now. You can submit a manual enquiry below."
      );
    } finally {
      setLoading(false);
    }
  }

  // Support direct links like /tracking?q=HBL12345
  useEffect(() => {
    if (initialQuery) {
      runLookup(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed }, { replace: true });
    }
    runLookup(trimmed);
  }

  return (
    <section className="track-lookup-section" aria-label="Live shipment lookup">
      <Container>
        {/* ---------- Search Bar Card ---------- */}
        <div className="track-search-card">
          <div className="track-search-card__head">
            <span className="track-search-card__eyebrow">
              Live Export Tracking
            </span>
            <h2 className="track-search-card__title">
              Check Real-Time Shipment Status
            </h2>
          </div>

          <form className="track-search-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="live-tracking-q" className="visually-hidden">
              House B/L Number or Container Number
            </label>
            <div className="track-search-input-wrap">
              <Search
                size={18}
                className="track-search-icon"
                aria-hidden="true"
              />
              <input
                id="live-tracking-q"
                type="text"
                className="track-search-input"
                placeholder="Enter House B/L No. or Container No. (e.g. BMOU1376951)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
                required
              />
            </div>

            <button
              type="submit"
              className="track-search-btn"
              disabled={loading}
            >
              {loading ? "Tracking…" : "Track Cargo"}
            </button>
          </form>

          {error ? (
            <div className="track-alert track-alert--error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{error}</span>
            </div>
          ) : null}
        </div>

        {/* ---------- Results Area ---------- */}
        {result && result.found ? (
          <div className="track-results-wrap" aria-live="polite">
            {result.notice ? (
              <div className="track-alert track-alert--notice" role="status">
                <Info size={18} aria-hidden="true" />
                <span>{result.notice}</span>
              </div>
            ) : null}

            {result.items.map((item, idx) => (
              <ShipmentRecordTables
                key={`${item.containerNumber}-${item.hblNumber ?? idx}`}
                item={item}
                index={idx}
                total={result.items.length}
              />
            ))}
          </div>
        ) : null}

        {/* ---------- Not Found Fallback ---------- */}
        {result && !result.found ? (
          <div className="track-empty-card" role="status" aria-live="polite">
            <PackageSearch
              size={34}
              className="track-empty-card__icon"
              aria-hidden="true"
            />
            <h3 className="track-empty-card__title">
              No live record found for &ldquo;{lastSearched}&rdquo;
            </h3>
            <p className="track-empty-card__text">
              {result.message} Double-check your House B/L or Container number,
              or submit a manual enquiry below and our operations desk will
              verify your shipment directly.
            </p>
            <a href="#manual-tracking-enquiry" className="track-empty-card__link">
              <span>Request Manual Operations Update</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export default LiveTrackingLookup;

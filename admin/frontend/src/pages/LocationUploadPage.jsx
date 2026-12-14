import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  FileSpreadsheet,
  RefreshCw,
  Search,
  UploadCloud,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

function formatBytes(bytes) {
  if (!bytes) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function statusBadgeClass(status) {
  if (status === "COMPLETED") return "badge badge--success";
  if (status === "PARTIAL_SUCCESS") return "badge badge--warn";
  if (status === "FAILED") return "badge badge--error";
  return "badge";
}

function LocationUploadPage() {
  const { code } = useParams();
  const { locations } = useAuth();

  const activeLocation = locations.find(
    (loc) => loc.code.toLowerCase() === (code || "").toLowerCase()
  );

  // Upload workflow state
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");
  const [previewData, setPreviewData] = useState(null);
  const [selectedSheets, setSelectedSheets] = useState([]);

  const [processLoading, setProcessLoading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadResult, setUploadResult] = useState(null);

  // Bottom tabs: Shipments & Upload History
  const [activeTab, setActiveTab] = useState("shipments");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [shipmentsData, setShipmentsData] = useState({
    records: [],
    pagination: { page: 1, totalPages: 1, total: 0 },
  });
  const [shipmentsLoading, setShipmentsLoading] = useState(false);

  const [batches, setBatches] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [inspectedErrors, setInspectedErrors] = useState(null);

  // Reset upload state cleanly if user switches location pill
  useEffect(() => {
    setFile(null);
    setPreviewData(null);
    setSelectedSheets([]);
    setPreviewError("");
    setUploadError("");
    setUploadResult(null);
    setInspectedErrors(null);
    setSearchQuery("");
    setTypeFilter("");
  }, [code]);

  const loadShipments = useCallback(
    async (page = 1) => {
      if (!activeLocation) return;
      setShipmentsLoading(true);
      try {
        const params = new URLSearchParams({
          locationId: String(activeLocation.id),
          page: String(page),
          limit: "25",
        });
        if (searchQuery.trim()) params.set("q", searchQuery.trim());
        if (typeFilter) params.set("shipmentType", typeFilter);

        const data = await apiFetch(`/api/shipments?${params.toString()}`);
        setShipmentsData(data);
      } catch {
        // Keep current table intact if transient error
      } finally {
        setShipmentsLoading(false);
      }
    },
    [activeLocation, searchQuery, typeFilter]
  );

  const loadHistory = useCallback(async () => {
    if (!activeLocation) return;
    setHistoryLoading(true);
    try {
      const data = await apiFetch(
        `/api/uploads?locationId=${activeLocation.id}&limit=20`
      );
      setBatches(data.batches || []);
    } catch {
      // Keep current table intact
    } finally {
      setHistoryLoading(false);
    }
  }, [activeLocation]);

  useEffect(() => {
    if (activeLocation) {
      loadShipments(1);
      loadHistory();
    }
  }, [activeLocation, loadShipments, loadHistory]);

  if (locations.length > 0 && !activeLocation) {
    return <Navigate to="/locations" replace />;
  }

  if (!activeLocation) {
    return <div className="portal-loading">Loading location…</div>;
  }

  function handleFileChosen(chosen) {
    if (!chosen) return;
    setFile(chosen);
    setPreviewData(null);
    setSelectedSheets([]);
    setPreviewError("");
    setUploadError("");
    setUploadResult(null);
  }

  async function handlePreviewSheets() {
    if (!file) {
      setPreviewError("Please choose an .xlsx workbook first.");
      return;
    }

    setPreviewLoading(true);
    setPreviewError("");
    setPreviewData(null);
    setUploadResult(null);
    setUploadError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const data = await apiFetch("/api/uploads/preview", {
        method: "POST",
        body: formData,
      });

      setPreviewData(data);
      setSelectedSheets(
        data.sheets.filter((s) => s.isValidStructure).map((s) => s.name)
      );
    } catch (err) {
      setPreviewError(err.message || "Could not read workbook.");
    } finally {
      setPreviewLoading(false);
    }
  }

  function toggleSheet(sheetName) {
    setSelectedSheets((prev) =>
      prev.includes(sheetName)
        ? prev.filter((name) => name !== sheetName)
        : [...prev, sheetName]
    );
  }

  async function handleProcessUpload() {
    if (!file || selectedSheets.length === 0) {
      setUploadError("Select at least one sheet to process and upload.");
      return;
    }

    setProcessLoading(true);
    setUploadError("");
    setUploadResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("locationId", String(activeLocation.id));
      formData.append("selectedSheets", JSON.stringify(selectedSheets));

      const result = await apiFetch("/api/uploads", {
        method: "POST",
        body: formData,
      });

      setUploadResult(result);
      await Promise.all([loadShipments(1), loadHistory()]);
    } catch (err) {
      setUploadError(err.message || "Upload failed.");
    } finally {
      setProcessLoading(false);
    }
  }

  async function handleInspectBatchErrors(batch) {
    try {
      const data = await apiFetch(`/api/uploads/${batch.id}/errors`);
      setInspectedErrors({ batch, errors: data.errors || [] });
    } catch {
      setInspectedErrors(null);
    }
  }

  return (
    <div className="container">
      {/* ---------- Workspace Header ---------- */}
      <div className="workspace-head">
        <div>
          <Link to="/locations" className="back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>All Locations</span>
          </Link>

          <div className="portal-eyebrow">
            <span className="portal-eyebrow__rule" aria-hidden="true" />
            <span>Branch Upload Desk · {activeLocation.code}</span>
          </div>
          <h1 className="portal-title">{activeLocation.name} Operations</h1>

          {activeLocation.ports?.length > 0 ? (
            <div className="location-tile__ports" style={{ marginTop: 12 }}>
              {activeLocation.ports.map((port) => (
                <span key={port.id} className="port-chip">
                  Port: {port.name}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {/* Quick branch switcher */}
        <div className="location-switcher" aria-label="Switch branch">
          {locations.map((loc) => (
            <Link
              key={loc.id}
              to={`/locations/${loc.code}/upload`}
              className={`loc-pill${
                loc.id === activeLocation.id ? " is-active" : ""
              }`}
            >
              {loc.name} ({loc.code})
            </Link>
          ))}
        </div>
      </div>

      {/* ---------- Step 1: Upload Excel Workbook & Preview Sheets ---------- */}
      <section className="panel-card" aria-labelledby="upload-step-title">
        <div className="panel-card__head">
          <div>
            <span className="panel-card__step">Step 01 · Excel Workbook</span>
            <h2 id="upload-step-title" className="panel-card__title">
              Upload Shipment File (.xlsx)
            </h2>
          </div>
        </div>

        <label
          className={`dropzone${isDragging ? " is-dragging" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const dropped = e.dataTransfer.files?.[0];
            if (dropped) handleFileChosen(dropped);
          }}
        >
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => handleFileChosen(e.target.files?.[0])}
          />
          <UploadCloud size={32} className="dropzone__icon" aria-hidden="true" />
          <span className="dropzone__label">
            Drop an Excel (.xlsx) workbook here or click to browse
          </span>
          <span className="dropzone__hint">
            Supports FCL (27 columns) and LCL (25 columns) sheets. Filename can be
            anything.
          </span>

          {file ? (
            <span className="dropzone__file">
              <FileSpreadsheet size={15} aria-hidden="true" />
              <span>
                {file.name} ({formatBytes(file.size)})
              </span>
            </span>
          ) : null}
        </label>

        <div className="action-row">
          <button
            type="button"
            className="btn-secondary"
            onClick={handlePreviewSheets}
            disabled={!file || previewLoading}
          >
            <FileSpreadsheet size={15} aria-hidden="true" />
            <span>{previewLoading ? "Reading Workbook…" : "Preview Sheets"}</span>
          </button>
        </div>

        {previewError ? (
          <div className="alert alert--error" style={{ marginTop: 16 }} role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <span>{previewError}</span>
          </div>
        ) : null}

        {/* ---------- Step 2: Sheet Selection & Process ---------- */}
        {previewData ? (
          <div style={{ marginTop: 28, paddingTop: 24, borderTop: "1px solid var(--color-border)" }}>
            <div className="panel-card__head" style={{ marginBottom: 8 }}>
              <div>
                <span className="panel-card__step">Step 02 · Select Sheets</span>
                <h3 className="panel-card__title">
                  Sheets detected in {previewData.fileName} ({previewData.sheets.length})
                </h3>
              </div>
            </div>

            <div className="sheets-list">
              {previewData.sheets.map((sheet) => {
                const checked = selectedSheets.includes(sheet.name);
                return (
                  <label
                    key={sheet.name}
                    className={`sheet-row${checked ? " is-checked" : ""}`}
                  >
                    <div className="sheet-row__left">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSheet(sheet.name)}
                      />
                      <span className="sheet-row__name">{sheet.name}</span>
                      <span
                        className={`badge${
                          sheet.isValidStructure ? " badge--success" : " badge--error"
                        }`}
                      >
                        {sheet.detectedType}
                      </span>
                      <span className="sheet-row__meta">
                        {sheet.rowCount} rows
                      </span>
                    </div>

                    {sheet.missingRequiredHeaders?.length > 0 ? (
                      <span className="sheet-row__warn">
                        Missing: {sheet.missingRequiredHeaders.join(", ")}
                      </span>
                    ) : null}
                  </label>
                );
              })}
            </div>

            <div className="action-row">
              <button
                type="button"
                className="btn-primary"
                onClick={handleProcessUpload}
                disabled={selectedSheets.length === 0 || processLoading}
              >
                <UploadCloud size={15} aria-hidden="true" />
                <span>
                  {processLoading
                    ? "Processing & Uploading…"
                    : `Process & Upload (${selectedSheets.length} ${
                        selectedSheets.length === 1 ? "sheet" : "sheets"
                      })`}
                </span>
              </button>
            </div>

            {uploadError ? (
              <div className="alert alert--error" style={{ marginTop: 16 }} role="alert">
                <AlertCircle size={18} aria-hidden="true" />
                <span>{uploadError}</span>
              </div>
            ) : null}
          </div>
        ) : null}
      </section>

      {/* ---------- Step 3: Batch Results & Row Errors ---------- */}
      {uploadResult ? (
        <section className="panel-card" aria-labelledby="upload-result-title">
          <div className="panel-card__head">
            <div>
              <span className="panel-card__step">Step 03 · Upload Summary</span>
              <h2 id="upload-result-title" className="panel-card__title">
                Database Import Complete — {uploadResult.batch.file_name}
              </h2>
            </div>
            <span className={statusBadgeClass(uploadResult.batch.status)}>
              {uploadResult.batch.status}
            </span>
          </div>

          <div className="alert alert--success">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>
              Batch <strong>{uploadResult.batch.id}</strong> processed for{" "}
              <strong>{activeLocation.name}</strong>. Blank cells preserved
              existing database values; unrelated records were left untouched.
            </span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-card__value">
                {uploadResult.batch.total_rows}
              </span>
              <span className="stat-card__label">Total Rows</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value stat-card__value--success">
                {uploadResult.batch.inserted_count}
              </span>
              <span className="stat-card__label">Inserted</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">
                {uploadResult.batch.updated_count}
              </span>
              <span className="stat-card__label">Updated</span>
            </div>
            <div className="stat-card">
              <span className="stat-card__value">
                {uploadResult.batch.unchanged_count}
              </span>
              <span className="stat-card__label">Unchanged</span>
            </div>
            <div className="stat-card">
              <span
                className={`stat-card__value${
                  uploadResult.batch.failed_count > 0
                    ? " stat-card__value--error"
                    : ""
                }`}
              >
                {uploadResult.batch.failed_count}
              </span>
              <span className="stat-card__label">Failed</span>
            </div>
          </div>

          {uploadResult.errors?.length > 0 ? (
            <div style={{ marginTop: 24 }}>
              <h3 className="panel-card__title" style={{ marginBottom: 12 }}>
                Row Validation Errors ({uploadResult.errors.length})
              </h3>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Sheet</th>
                      <th>Row</th>
                      <th>HBL</th>
                      <th>Container</th>
                      <th>Field</th>
                      <th>Error</th>
                    </tr>
                  </thead>
                  <tbody>
                    {uploadResult.errors.map((err, idx) => (
                      <tr key={`${err.sheetName}-${err.rowNumber}-${idx}`}>
                        <td>{err.sheetName}</td>
                        <td>{err.rowNumber}</td>
                        <td>{err.hblNumber ?? "—"}</td>
                        <td>{err.containerNumber ?? "—"}</td>
                        <td>{err.fieldName ?? "—"}</td>
                        <td>{err.errorMessage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* ---------- Shipments & Upload History Tabs ---------- */}
      <section className="panel-card" aria-label="Branch records">
        <div className="tabs-bar" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "shipments"}
            className={`tab-btn${activeTab === "shipments" ? " is-active" : ""}`}
            onClick={() => setActiveTab("shipments")}
          >
            Shipments ({shipmentsData.pagination.total})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "history"}
            className={`tab-btn${activeTab === "history" ? " is-active" : ""}`}
            onClick={() => setActiveTab("history")}
          >
            Upload History ({batches.length})
          </button>
        </div>

        {activeTab === "shipments" ? (
          <div>
            <form
              className="filter-bar"
              onSubmit={(e) => {
                e.preventDefault();
                loadShipments(1);
              }}
            >
              <input
                type="search"
                className="field__input"
                placeholder="Search HBL, container, job no, or customer…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <select
                className="field__input"
                style={{ flex: "0 0 160px" }}
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                aria-label="Filter by shipment type"
              >
                <option value="">All Types</option>
                <option value="FCL">FCL</option>
                <option value="LCL">LCL</option>
              </select>
              <button
                type="submit"
                className="btn-secondary"
                disabled={shipmentsLoading}
              >
                <Search size={15} aria-hidden="true" />
                <span>{shipmentsLoading ? "Loading…" : "Search"}</span>
              </button>
            </form>

            {shipmentsData.records.length === 0 ? (
              <p className="empty-state">
                No shipment records found for {activeLocation.name}.
              </p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>HBL Number</th>
                      <th>Container</th>
                      <th>Type</th>
                      <th>Port of Loading</th>
                      <th>Destination</th>
                      <th>Customer</th>
                      <th>Delivery Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shipmentsData.records.map((r) => (
                      <tr key={r.id}>
                        <td>
                          <strong>{r.shipments.hbl_number}</strong>
                        </td>
                        <td>{r.container_raw}</td>
                        <td>
                          <span className="badge">{r.shipments.shipment_type}</span>
                        </td>
                        <td>{r.ports.name}</td>
                        <td>{r.shipments.destination_port ?? "—"}</td>
                        <td>{r.shipments.customer_name ?? "—"}</td>
                        <td>{r.delivery_status ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="action-row" style={{ marginTop: 0, marginBottom: 16 }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={loadHistory}
                disabled={historyLoading}
              >
                <RefreshCw size={15} aria-hidden="true" />
                <span>{historyLoading ? "Refreshing…" : "Refresh History"}</span>
              </button>
            </div>

            {batches.length === 0 ? (
              <p className="empty-state">
                No Excel uploads recorded yet for {activeLocation.name}.
              </p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>File Name</th>
                      <th>Uploaded By</th>
                      <th>Status</th>
                      <th>Total</th>
                      <th>Inserted</th>
                      <th>Updated</th>
                      <th>Failed</th>
                      <th>Errors</th>
                    </tr>
                  </thead>
                  <tbody>
                    {batches.map((b) => (
                      <tr key={b.id}>
                        <td>{b.file_name}</td>
                        <td>{b.users?.username ?? "—"}</td>
                        <td>
                          <span className={statusBadgeClass(b.status)}>
                            {b.status}
                          </span>
                        </td>
                        <td>{b.total_rows}</td>
                        <td>{b.inserted_count}</td>
                        <td>{b.updated_count}</td>
                        <td>{b.failed_count}</td>
                        <td>
                          {b.failed_count > 0 ? (
                            <button
                              type="button"
                              className="tab-btn"
                              style={{ padding: "4px 8px" }}
                              onClick={() => handleInspectBatchErrors(b)}
                            >
                              View ({b.failed_count})
                            </button>
                          ) : (
                            "—"
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {inspectedErrors ? (
              <div style={{ marginTop: 20 }}>
                <h3 className="panel-card__title" style={{ marginBottom: 10 }}>
                  Errors for {inspectedErrors.batch.file_name}
                </h3>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Sheet</th>
                        <th>Row</th>
                        <th>HBL</th>
                        <th>Container</th>
                        <th>Field</th>
                        <th>Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inspectedErrors.errors.map((err) => (
                        <tr key={err.id}>
                          <td>{err.sheet_name}</td>
                          <td>{err.row_number}</td>
                          <td>{err.hbl_number ?? "—"}</td>
                          <td>{err.container_number ?? "—"}</td>
                          <td>{err.field_name ?? "—"}</td>
                          <td>{err.error_message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
}

export default LocationUploadPage;

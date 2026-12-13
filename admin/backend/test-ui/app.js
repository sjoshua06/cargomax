import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const publicTrackingForm = document.getElementById("public-tracking-form");
const publicTrackingStatus = document.getElementById("public-tracking-status");
const publicTrackingOutput = document.getElementById("public-tracking-output");

const loginCard = document.getElementById("login-card");
const adminCard = document.getElementById("admin-card");
const uploadCard = document.getElementById("upload-card");
const resultsCard = document.getElementById("results-card");
const shipmentsCard = document.getElementById("shipments-card");
const historyCard = document.getElementById("history-card");
const userBar = document.getElementById("user-bar");
const userLabel = document.getElementById("user-label");

const loginForm = document.getElementById("login-form");
const loginStatus = document.getElementById("login-status");
const logoutBtn = document.getElementById("logout-btn");
const createUserForm = document.getElementById("create-user-form");
const createUserStatus = document.getElementById("create-user-status");

const locationSelect = document.getElementById("location-select");
const fileInput = document.getElementById("excel-file");
const previewBtn = document.getElementById("preview-btn");
const previewStatus = document.getElementById("preview-status");

const sheetSelector = document.getElementById("sheet-selector");
const sheetsList = document.getElementById("sheets-list");
const processBtn = document.getElementById("process-btn");
const uploadStatus = document.getElementById("upload-status");

const batchMeta = document.getElementById("batch-meta");
const statsGrid = document.getElementById("stats-grid");
const errorsWrap = document.getElementById("errors-wrap");
const errorsTbody = document.getElementById("errors-tbody");

const shipmentsForm = document.getElementById("shipments-search-form");
const shipmentsLocation = document.getElementById("shipments-location");
const shipmentsStatus = document.getElementById("shipments-status");
const shipmentsTbody = document.getElementById("shipments-tbody");

const refreshHistoryBtn = document.getElementById("refresh-history-btn");
const historyStatus = document.getElementById("history-status");
const historyTbody = document.getElementById("history-tbody");

let supabase;
let accessToken = null;

function setStatus(el, msg, type = "") {
  el.textContent = msg;
  el.className = `status ${type}`.trim();
}

async function apiFetch(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }
  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || data.message || `HTTP ${res.status}`);
  }
  return data;
}

async function loadShipments() {
  setStatus(shipmentsStatus, "Loading shipments...");
  try {
    const params = new URLSearchParams();
    const q = document.getElementById("shipments-q").value.trim();
    const loc = shipmentsLocation.value;
    const type = document.getElementById("shipments-type").value;
    if (q) params.set("q", q);
    if (loc) params.set("locationId", loc);
    if (type) params.set("shipmentType", type);

    const data = await apiFetch(`/api/shipments?${params.toString()}`);
    setStatus(
      shipmentsStatus,
      `Showing ${data.records.length} of ${data.pagination.total} records (Page ${data.pagination.page}/${data.pagination.totalPages}).`,
      "ok"
    );

    shipmentsTbody.innerHTML = data.records
      .map(
        (r) => `
        <tr>
          <td>${r.shipments.hbl_number}</td>
          <td>${r.container_raw}</td>
          <td><span class="badge">${r.shipments.shipment_type}</span></td>
          <td>${r.locations.code}</td>
          <td>${r.ports.name}</td>
          <td>${r.shipments.destination_port ?? "—"}</td>
          <td>${r.shipments.customer_name ?? "—"}</td>
          <td>${r.delivery_status ?? "—"}</td>
        </tr>`
      )
      .join("");
  } catch (err) {
    setStatus(shipmentsStatus, err.message, "error");
  }
}

async function loadUploadHistory() {
  setStatus(historyStatus, "Loading upload history...");
  try {
    const data = await apiFetch("/api/uploads");
    setStatus(historyStatus, `Showing ${data.batches.length} recent uploads.`, "ok");
    historyTbody.innerHTML = data.batches
      .map(
        (b) => `
        <tr>
          <td>${b.file_name}</td>
          <td>${b.locations.code}</td>
          <td>${b.users.username}</td>
          <td><span class="badge">${b.status}</span></td>
          <td>${b.total_rows}</td>
          <td>${b.inserted_count}</td>
          <td>${b.updated_count}</td>
          <td>${b.unchanged_count}</td>
          <td>${b.failed_count}</td>
        </tr>`
      )
      .join("");
  } catch (err) {
    setStatus(historyStatus, err.message, "error");
  }
}

async function initSession(session) {
  if (!session) {
    accessToken = null;
    loginCard.classList.remove("hidden");
    adminCard.classList.add("hidden");
    uploadCard.classList.add("hidden");
    resultsCard.classList.add("hidden");
    shipmentsCard.classList.add("hidden");
    historyCard.classList.add("hidden");
    userBar.classList.add("hidden");
    return;
  }

  accessToken = session.access_token;

  try {
    const [{ user }, { locations }] = await Promise.all([
      apiFetch("/api/me"),
      apiFetch("/api/locations"),
    ]);

    userLabel.textContent = `${user.name} (${user.role})`;
    userBar.classList.remove("hidden");
    loginCard.classList.add("hidden");
    uploadCard.classList.remove("hidden");
    shipmentsCard.classList.remove("hidden");
    historyCard.classList.remove("hidden");
    if (user.role === "ADMIN") {
      adminCard.classList.remove("hidden");
    } else {
      adminCard.classList.add("hidden");
    }

    const optionsHtml = locations
      .map((loc) => `<option value="${loc.id}">${loc.name} (${loc.code})</option>`)
      .join("");
    locationSelect.innerHTML = optionsHtml;
    shipmentsLocation.innerHTML = `<option value="">All Locations</option>${optionsHtml}`;

    await Promise.all([loadShipments(), loadUploadHistory()]);
  } catch (err) {
    setStatus(loginStatus, `Backend auth check failed: ${err.message}`, "error");
    await supabase.auth.signOut();
  }
}

async function bootstrap() {
  const cfg = await fetch("/test/config").then((r) => r.json());
  supabase = createClient(cfg.supabaseUrl, cfg.supabaseKey);

  const { data } = await supabase.auth.getSession();
  await initSession(data.session);

  supabase.auth.onAuthStateChange((_event, session) => {
    initSession(session);
  });
}

publicTrackingForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = document.getElementById("public-tracking-q").value.trim();
  if (!q) return;

  setStatus(publicTrackingStatus, "Searching...");
  publicTrackingOutput.classList.add("hidden");

  try {
    const res = await fetch(`/api/tracking?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    if (!res.ok) {
      setStatus(publicTrackingStatus, data.message || data.error || "Not found", "error");
    } else {
      setStatus(
        publicTrackingStatus,
        `Matched by ${data.matchType}${data.notice ? ` — ${data.notice}` : ""}`,
        "ok"
      );
    }
    publicTrackingOutput.textContent = JSON.stringify(data, null, 2);
    publicTrackingOutput.classList.remove("hidden");
  } catch (err) {
    setStatus(publicTrackingStatus, err.message, "error");
  }
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  setStatus(loginStatus, "Signing in...");
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    setStatus(loginStatus, error.message, "error");
    return;
  }

  setStatus(loginStatus, "Signed in!", "ok");
  await initSession(data.session);
});

logoutBtn.addEventListener("click", async () => {
  await supabase.auth.signOut();
  setStatus(loginStatus, "Signed out.");
});

createUserForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  setStatus(createUserStatus, "Creating user...");
  try {
    const payload = {
      name: document.getElementById("new-name").value.trim(),
      username: document.getElementById("new-username").value.trim(),
      email: document.getElementById("new-email").value.trim(),
      password: document.getElementById("new-password").value,
      role: document.getElementById("new-role").value,
    };
    const { user } = await apiFetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    createUserForm.reset();
    setStatus(
      createUserStatus,
      `Created ${user.role} user "${user.username}" (${user.name}).`,
      "ok"
    );
  } catch (err) {
    setStatus(createUserStatus, err.message, "error");
  }
});

previewBtn.addEventListener("click", async () => {
  const file = fileInput.files[0];
  if (!file) {
    setStatus(previewStatus, "Please choose an .xlsx file first.", "error");
    return;
  }

  setStatus(previewStatus, "Reading workbook...");
  sheetSelector.classList.add("hidden");
  resultsCard.classList.add("hidden");

  try {
    const formData = new FormData();
    formData.append("file", file);
    const data = await apiFetch("/api/uploads/preview", {
      method: "POST",
      body: formData,
    });

    sheetsList.innerHTML = data.sheets
      .map(
        (s) => `
        <div class="sheet-item">
          <label>
            <input type="checkbox" name="sheet" value="${s.name}" ${
              s.isValidStructure ? "checked" : ""
            } />
            <strong>${s.name}</strong>
            <span class="badge">${s.detectedType}</span>
            <span>${s.rowCount} rows</span>
            ${
              s.missingRequiredHeaders.length
                ? `<span style="color:#b91c1c;font-size:12px;">Missing: ${s.missingRequiredHeaders.join(", ")}</span>`
                : ""
            }
          </label>
        </div>`
      )
      .join("");

    sheetSelector.classList.remove("hidden");
    setStatus(previewStatus, `Loaded "${data.fileName}" (${data.sheets.length} sheets).`, "ok");
  } catch (err) {
    setStatus(previewStatus, err.message, "error");
  }
});

processBtn.addEventListener("click", async () => {
  const file = fileInput.files[0];
  const selectedSheets = Array.from(
    document.querySelectorAll('input[name="sheet"]:checked')
  ).map((el) => el.value);

  if (!file || selectedSheets.length === 0) {
    setStatus(uploadStatus, "Select at least one sheet to process.", "error");
    return;
  }

  processBtn.disabled = true;
  setStatus(uploadStatus, "Processing & upserting rows...");

  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("locationId", locationSelect.value);
    formData.append("selectedSheets", JSON.stringify(selectedSheets));

    const { batch, errors } = await apiFetch("/api/uploads", {
      method: "POST",
      body: formData,
    });

    setStatus(uploadStatus, `Batch ${batch.id} finished (${batch.status}).`, "ok");
    resultsCard.classList.remove("hidden");

    batchMeta.textContent = `Batch ID: ${batch.id} | Status: ${batch.status} | File: ${batch.file_name}`;
    statsGrid.innerHTML = [
      ["Total Rows", batch.total_rows],
      ["Inserted", batch.inserted_count],
      ["Updated", batch.updated_count],
      ["Unchanged", batch.unchanged_count],
      ["Failed", batch.failed_count],
    ]
      .map(
        ([label, val]) =>
          `<div class="stat-box"><strong>${val}</strong><span>${label}</span></div>`
      )
      .join("");

    if (errors.length > 0) {
      errorsWrap.classList.remove("hidden");
      errorsTbody.innerHTML = errors
        .map(
          (e) => `
          <tr>
            <td>${e.sheetName}</td>
            <td>${e.rowNumber}</td>
            <td>${e.hblNumber ?? "—"}</td>
            <td>${e.containerNumber ?? "—"}</td>
            <td>${e.fieldName ?? "—"}</td>
            <td>${e.errorMessage}</td>
          </tr>`
        )
        .join("");
    } else {
      errorsWrap.classList.add("hidden");
      errorsTbody.innerHTML = "";
    }

    await Promise.all([loadShipments(), loadUploadHistory()]);
  } catch (err) {
    setStatus(uploadStatus, err.message, "error");
  } finally {
    processBtn.disabled = false;
  }
});

shipmentsForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loadShipments();
});

refreshHistoryBtn.addEventListener("click", () => {
  loadUploadHistory();
});

bootstrap();

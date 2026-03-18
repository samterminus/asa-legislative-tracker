const bills = [
  {
    state: "New Jersey",
    stateAbbr: "NJ",
    billNumber: "A5712",
    title: "Airspace Anomaly Reporting Act",
    status: "Passed",
    lastUpdated: "2024-11-15",
    notes: "Requires pilots to report UAP encounters to state authority"
  },
  {
    state: "Vermont",
    stateAbbr: "VT",
    billNumber: "H.654",
    title: "Aviation Safety Transparency Act",
    status: "Committee",
    lastUpdated: "2025-03-01",
    notes: "Modeled on NJ A5712; in Senate committee"
  },
  {
    state: "California",
    stateAbbr: "CA",
    billNumber: "SB 1038",
    title: "Anomalous Aerospace Incident Reporting Act",
    status: "Committee",
    lastUpdated: "2025-02-12",
    notes: "Would establish state-level reporting database for anomalous airspace events"
  },
  {
    state: "Texas",
    stateAbbr: "TX",
    billNumber: "HB 3421",
    title: "Aviation Safety and Airspace Integrity Act",
    status: "Introduced",
    lastUpdated: "2025-01-22",
    notes: "Directs TxDOT Aviation Division to collect pilot reports of unidentified airspace intrusions"
  },
  {
    state: "Florida",
    stateAbbr: "FL",
    billNumber: "SB 904",
    title: "Unidentified Airspace Phenomena Reporting Act",
    status: "Introduced",
    lastUpdated: "2025-02-05",
    notes: "Companion bill to federal UAPDA; applies to commercial and GA pilots in Florida airspace"
  },
  {
    state: "Washington",
    stateAbbr: "WA",
    billNumber: "HB 2287",
    title: "Airspace Safety Transparency Act",
    status: "Committee",
    lastUpdated: "2025-03-10",
    notes: "Requires WSDOT to publish annual airspace anomaly summary report"
  },
  {
    state: "Colorado",
    stateAbbr: "CO",
    billNumber: "HB 25-1190",
    title: "Drone and Anomalous Aerial Activity Reporting Act",
    status: "Introduced",
    lastUpdated: "2025-01-30",
    notes: "Prompted by 2024 Colorado drone sightings; creates voluntary pilot reporting portal"
  }
];

const searchInput = document.getElementById("search");
const statusFilter = document.getElementById("status-filter");
const billsBody = document.getElementById("bills-body");
const statsContainer = document.getElementById("stats");
const exportBtn = document.getElementById("export-csv");

function getFilteredBills() {
  const query = searchInput.value.toLowerCase().trim();
  const status = statusFilter.value;
  return bills.filter(b => {
    if (status && b.status !== status) return false;
    if (query && !b.state.toLowerCase().includes(query) &&
        !b.stateAbbr.toLowerCase().includes(query) &&
        !b.billNumber.toLowerCase().includes(query)) return false;
    return true;
  });
}

function badgeClass(status) {
  return "badge badge-" + status.toLowerCase();
}

function renderTable() {
  const filtered = getFilteredBills();
  billsBody.innerHTML = filtered.map(b => `
    <tr>
      <td>${b.stateAbbr}</td>
      <td>${b.billNumber}</td>
      <td>${b.title}</td>
      <td><span class="${badgeClass(b.status)}">${b.status}</span></td>
      <td>${b.lastUpdated}</td>
      <td>${b.notes}</td>
    </tr>
  `).join("");
  if (!filtered.length) {
    billsBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#6c757d;padding:2rem">No matching bills found.</td></tr>';
  }
}

function renderStats() {
  const total = bills.length;
  const passedSigned = bills.filter(b => b.status === "Passed" || b.status === "Signed").length;
  const inCommittee = bills.filter(b => b.status === "Committee").length;
  const activeStates = new Set(bills.filter(b => b.status !== "Dead").map(b => b.stateAbbr)).size;

  const items = [
    { value: total, label: "Bills Tracked" },
    { value: passedSigned, label: "Passed / Signed" },
    { value: inCommittee, label: "In Committee" },
    { value: activeStates, label: "States Active" }
  ];

  statsContainer.innerHTML = items.map(s => `
    <div class="stat-card">
      <div class="value">${s.value}</div>
      <div class="label">${s.label}</div>
    </div>
  `).join("");
}

function exportCSV() {
  const filtered = getFilteredBills();
  const header = "State,Bill Number,Title,Status,Last Updated,Notes";
  const rows = filtered.map(b =>
    [b.stateAbbr, b.billNumber, `"${b.title}"`, b.status, b.lastUpdated, `"${b.notes}"`].join(",")
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "asa-legislative-tracker.csv";
  a.click();
  URL.revokeObjectURL(url);
}

searchInput.addEventListener("input", renderTable);
statusFilter.addEventListener("change", renderTable);
exportBtn.addEventListener("click", exportCSV);

renderStats();
renderTable();

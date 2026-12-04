const INITIAL_DATA = {
  sheet1: {
    name: "Primary Portfolio (Sheet 1)",
    epfOpening: 574995.37,
    etfOpening: 80802.22,
    epfRate: 10.75,
    etfRate: 9.5,
    records: [
      { id: 1, month: "2024-01-01", etf: 1091.98, epf: 7279.88, salary: 46493.04 },
      { id: 2, month: "2024-02-01", etf: 1098.43, epf: 7322.88, salary: 46367.73 },
      { id: 3, month: "2024-03-01", etf: 1254.03, epf: 8360.20, salary: 87755.82 },
      { id: 4, month: "2024-04-01", etf: 1218.39, epf: 8122.60, salary: 56392.39 },
      { id: 5, month: "2024-05-01", etf: 1241.64, epf: 8277.60, salary: 58992.48 },
      { id: 6, month: "2024-06-01", etf: 1245.45, epf: 8303.02, salary: 64494.10 },
      { id: 7, month: "2024-07-01", etf: 1283.38, epf: 8555.85, salary: 69497.00 },
      { id: 8, month: "2024-08-01", etf: 1514.99, epf: 10099.96, salary: 63486.46 },
      { id: 9, month: "2024-09-01", etf: 1345.45, epf: 8969.65, salary: 103369.16 },
      { id: 10, month: "2024-10-01", etf: 1404.17, epf: 9361.10, salary: 59633.93 },
      { id: 11, month: "2024-11-01", etf: 1381.50, epf: 9209.97, salary: 56685.06 },
      { id: 12, month: "2024-12-01", etf: 1368.30, epf: 9122.00, salary: 58404.95 },
      { id: 13, month: "2025-01-01", etf: 1497.77, epf: 9985.16, salary: 54607.00 },
      { id: 14, month: "2025-02-01", etf: 1433.81, epf: 9558.76, salary: 49270.31 },
      { id: 15, month: "2025-03-01", etf: 1456.46, epf: 9709.71, salary: 86251.22 },
      { id: 16, month: "2025-04-01", etf: 1411.76, epf: 9411.74, salary: 48594.00 },
      { id: 17, month: "2025-05-01", etf: 1449.34, epf: 9662.28, salary: 57911.49 },
      { id: 18, month: "2025-06-01", etf: 1632.30, epf: 10881.98, salary: 68369.49 },
      { id: 19, month: "2025-07-01", etf: 1522.35, epf: 10149.00, salary: 51235.36 },
      { id: 20, month: "2025-08-01", etf: 1616.28, epf: 10775.20, salary: 67248.42 },
      { id: 21, month: "2025-09-01", etf: 1571.43, epf: 10476.20, salary: 57950.86 },
      { id: 22, month: "2025-10-01", etf: 1564.41, epf: 10429.38, salary: 60876.92 },
      { id: 23, month: "2025-11-01", etf: 1564.53, epf: 10430.18, salary: 143736.31 },
      { id: 24, month: "2025-12-01", etf: 1473.86, epf: 9915.75, salary: 56988.96 },
      { id: 25, month: "2026-01-01", etf: 1615.42, epf: 10769.45, salary: 69812.25 },
      { id: 26, month: "2026-02-01", etf: 1838.97, epf: 12259.78, salary: 82214.06 },
      { id: 27, month: "2026-03-01", etf: 1724.59, epf: 11497.25, salary: 118124.76 },
      { id: 28, month: "2026-04-01", etf: 1647.66, epf: 10984.37, salary: 74450.48 },
      { id: 29, month: "2026-05-01", etf: 1625.55, epf: 10837.03, salary: 78909.07 },
      { id: 30, month: "2026-06-01", etf: 1683.32, epf: 11222.14, salary: 84449.33 },
      { id: 31, month: "2026-07-01", etf: 1674.48, epf: 11163.23, salary: 66995.86 },
      { id: 32, month: "2026-08-01", etf: 1595.75, epf: 10638.32, salary: 62395.22 },
      { id: 33, month: "2026-09-01", etf: 1731.96, epf: 11546.43, salary: 86177.33 },
      { id: 34, month: "2026-10-01", etf: 1682.82, epf: 11218.83, salary: 88957.84 },
      { id: 35, month: "2026-11-01", etf: 1597.69, epf: 10651.25, salary: 90450.39 }
    ]
  },
  sheet2: {
    name: "Secondary Portfolio (Sheet 2)",
    epfOpening: 0,
    etfOpening: 0,
    epfRate: 10.75,
    etfRate: 9.5,
    records: [
      { id: 101, month: "2025-05-01", etf: 418.06, epf: 2787.10, salary: 14620.64 },
      { id: 102, month: "2025-06-01", etf: 756.00, epf: 5040.00, salary: 33822.75 },
      { id: 103, month: "2025-07-01", etf: 810.00, epf: 5400.00, salary: 33033.00 },
      { id: 104, month: "2025-08-01", etf: 783.87, epf: 5225.80, salary: 35642.46 },
      { id: 105, month: "2025-09-01", etf: 810.00, epf: 5400.00, salary: 39652.25 },
      { id: 106, month: "2025-10-01", etf: 810.00, epf: 5400.00, salary: 39048.99 },
      { id: 107, month: "2025-11-01", etf: 0.00, epf: 0.00, salary: 0.00 },
      { id: 108, month: "2025-12-01", etf: 810.00, epf: 5400.00, salary: 28773.00 },
      { id: 109, month: "2026-01-01", etf: 900.00, epf: 6000.00, salary: 34733.75 }
    ]
  }
};

const STORAGE_KEY = "epf_etf_pro_v1";
let appState = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(INITIAL_DATA);
let activeSheet = "sheet1";
let trendChartInstance = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  renderAll();
}

function fmt(num) {
  return Number(num || 0).toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatMonthLabel(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short" });
}

function renderAll() {
  const sheet = appState[activeSheet];
  document.getElementById("activeSheetLabel").textContent = sheet.name;
  sheet.records.sort((a, b) => a.month.localeCompare(b.month));

  const sumEpf = sheet.records.reduce((acc, r) => acc + Number(r.epf || 0), 0);
  const sumEtf = sheet.records.reduce((acc, r) => acc + Number(r.etf || 0), 0);
  const sumSalary = sheet.records.reduce((acc, r) => acc + Number(r.salary || 0), 0);

  const epfBeforeInt = Number(sheet.epfOpening || 0) + sumEpf;
  const etfBeforeInt = Number(sheet.etfOpening || 0) + sumEtf;
  const totalBeforeInt = epfBeforeInt + etfBeforeInt;

  const epfInt = (epfBeforeInt / 100) * Number(sheet.epfRate || 0);
  const etfInt = (etfBeforeInt / 100) * Number(sheet.etfRate || 0);
  const totalInt = epfInt + etfInt;

  const epfTotal = epfBeforeInt + epfInt;
  const etfTotal = etfBeforeInt + etfInt;
  const grandTotal = epfTotal + etfTotal;

  document.getElementById("kpiGrandTotal").textContent = `LKR ${fmt(grandTotal)}`;
  document.getElementById("kpiBeforeInt").textContent = `LKR ${fmt(totalBeforeInt)}`;
  document.getElementById("kpiTotalInt").textContent = `+ LKR ${fmt(totalInt)}`;
  document.getElementById("kpiRecordCount").textContent = `${sheet.records.length} Months`;

  document.getElementById("kpiEpfTotal").textContent = fmt(epfTotal);
  document.getElementById("kpiEpfInt").textContent = `+${fmt(epfInt)}`;
  document.getElementById("epfRateBadge").textContent = `${sheet.epfRate}%`;

  document.getElementById("kpiEtfTotal").textContent = fmt(etfTotal);
  document.getElementById("kpiEtfInt").textContent = `+${fmt(etfInt)}`;
  document.getElementById("etfRateBadge").textContent = `${sheet.etfRate}%`;

  document.getElementById("kpiTotalSalary").textContent = `LKR ${fmt(sumSalary)}`;
  const avgContrib = sheet.records.length ? (sumEpf + sumEtf) / sheet.records.length : 0;
  document.getElementById("kpiAvgContrib").textContent = `LKR ${fmt(avgContrib)}`;

  document.getElementById("cfgEpfOpening").value = sheet.epfOpening;
  document.getElementById("cfgEtfOpening").value = sheet.etfOpening;
  document.getElementById("cfgEpfRate").value = sheet.epfRate;
  document.getElementById("cfgEtfRate").value = sheet.etfRate;

  renderRecordsList();
  renderChart();
}

function renderRecordsList() {
  const sheet = appState[activeSheet];
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const container = document.getElementById("recordsList");
  container.innerHTML = "";

  const filtered = [...sheet.records]
    .reverse()
    .filter(r => !q || r.month.includes(q) || formatMonthLabel(r.month).toLowerCase().includes(q));

  if (!filtered.length) {
    container.innerHTML = `<p class="text-center text-slate-500 text-sm py-8">No matching records found.</p>`;
    return;
  }

  filtered.forEach(rec => {
    const card = document.createElement("div");
    card.className = "bg-slate-900 border border-slate-800 rounded-2xl p-3.5 flex items-center justify-between";
    card.innerHTML = `
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <span class="font-bold text-sm text-white">${formatMonthLabel(rec.month)}</span>
          <span class="text-[11px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">Sal: ${fmt(rec.salary)}</span>
        </div>
        <div class="flex gap-3 text-xs">
          <span class="text-cyan-400">EPF: <b>${fmt(rec.epf)}</b></span>
          <span class="text-amber-400">ETF: <b>${fmt(rec.etf)}</b></span>
        </div>
      </div>
      <div class="flex items-center gap-1.5">
        <button onclick="editRecord(${rec.id})" class="p-2 text-slate-400 hover:text-cyan-400 bg-slate-800/80 rounded-lg text-xs">Edit</button>
        <button onclick="deleteRecord(${rec.id})" class="p-2 text-slate-400 hover:text-rose-400 bg-slate-800/80 rounded-lg text-xs">Del</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderChart() {
  const ctx = document.getElementById("trendChart").getContext("2d");
  const records = appState[activeSheet].records.slice(-12);
  const labels = records.map(r => formatMonthLabel(r.month));
  const epfData = records.map(r => r.epf);
  const etfData = records.map(r => r.etf);

  if (trendChartInstance) trendChartInstance.destroy();

  trendChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        { label: "EPF", data: epfData, backgroundColor: "#22d3ee", borderRadius: 4 },
        { label: "ETF", data: etfData, backgroundColor: "#fbbf24", borderRadius: 4 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#94a3b8", font: { size: 11 } } }
      },
      scales: {
        x: { stacked: true, ticks: { color: "#64748b", font: { size: 10 } }, grid: { display: false } },
        y: { stacked: true, ticks: { color: "#64748b", font: { size: 10 } }, grid: { color: "#1e293b" } }
      }
    }
  });
}

function switchTab(tab) {
  ["dashboard", "records", "settings"].forEach(t => {
    document.getElementById(`tab-${t}`).classList.toggle("hidden", t !== tab);
    const nav = document.getElementById(`nav-${t}`);
    nav.classList.toggle("text-emerald-400", t === tab);
    nav.classList.toggle("text-slate-400", t !== tab);
  });
}

document.getElementById("sheetSelector").addEventListener("change", (e) => {
  activeSheet = e.target.value;
  renderAll();
});

document.getElementById("searchInput").addEventListener("input", renderRecordsList);

function openEntryModal() {
  document.getElementById("editId").value = "";
  document.getElementById("modalTitle").textContent = "Add Monthly Record";
  document.getElementById("inpMonth").value = new Date().toISOString().slice(0, 7) + "-01";
  document.getElementById("inpSalary").value = "";
  document.getElementById("inpEpf").value = "";
  document.getElementById("inpEtf").value = "";
  document.getElementById("entryModal").classList.remove("hidden");
  document.getElementById("entryModal").classList.add("flex");
}

function closeEntryModal() {
  document.getElementById("entryModal").classList.add("hidden");
  document.getElementById("entryModal").classList.remove("flex");
}

function autoCalcContributions() {
  const sal = parseFloat(document.getElementById("inpSalary").value);
  if (!isNaN(sal)) {
    document.getElementById("inpEpf").value = (sal * 0.20).toFixed(2);
    document.getElementById("inpEtf").value = (sal * 0.03).toFixed(2);
  }
}

document.getElementById("entryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("editId").value;
  const record = {
    id: id ? Number(id) : Date.now(),
    month: document.getElementById("inpMonth").value,
    salary: parseFloat(document.getElementById("inpSalary").value) || 0,
    epf: parseFloat(document.getElementById("inpEpf").value) || 0,
    etf: parseFloat(document.getElementById("inpEtf").value) || 0
  };

  const list = appState[activeSheet].records;
  if (id) {
    const idx = list.findIndex(r => r.id === Number(id));
    if (idx > -1) list[idx] = record;
  } else {
    list.push(record);
  }
  closeEntryModal();
  saveState();
});

function editRecord(id) {
  const rec = appState[activeSheet].records.find(r => r.id === id);
  if (!rec) return;
  document.getElementById("editId").value = rec.id;
  document.getElementById("modalTitle").textContent = "Edit Monthly Record";
  document.getElementById("inpMonth").value = rec.month;
  document.getElementById("inpSalary").value = rec.salary;
  document.getElementById("inpEpf").value = rec.epf;
  document.getElementById("inpEtf").value = rec.etf;
  document.getElementById("entryModal").classList.remove("hidden");
  document.getElementById("entryModal").classList.add("flex");
}

function deleteRecord(id) {
  if (!confirm("Delete this monthly entry?")) return;
  appState[activeSheet].records = appState[activeSheet].records.filter(r => r.id !== id);
  saveState();
}

function saveSettings() {
  const sheet = appState[activeSheet];
  sheet.epfOpening = parseFloat(document.getElementById("cfgEpfOpening").value) || 0;
  sheet.etfOpening = parseFloat(document.getElementById("cfgEtfOpening").value) || 0;
  sheet.epfRate = parseFloat(document.getElementById("cfgEpfRate").value) || 0;
  sheet.etfRate = parseFloat(document.getElementById("cfgEtfRate").value) || 0;
  saveState();
  alert("Rates & balances updated!");
}

function resetToDefaultData() {
  if (!confirm("Reset all changes back to original EPF.xlsx data?")) return;
  appState = structuredClone(INITIAL_DATA);
  saveState();
}

function exportToExcel() {
  const wb = XLSX.utils.book_new();
  ["sheet1", "sheet2"].forEach(key => {
    const rows = appState[key].records.map(r => ({
      Month: r.month,
      ETF: r.etf,
      EPF: r.epf,
      Salary: r.salary
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, key === "sheet1" ? "Sheet1" : "Sheet2");
  });
  XLSX.writeFile(wb, `EPF_Updated_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

function importFromExcel(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const wb = XLSX.read(e.target.result, { type: "array" });
    const firstSheet = wb.Sheets[wb.SheetNames[0]];
    const json = XLSX.utils.sheet_to_json(firstSheet);
    const parsed = [];
    json.forEach((row, i) => {
      if (row.Month && row.Month !== "Total" && (row.EPF !== undefined || row.ETF !== undefined)) {
        let mStr = String(row.Month);
        if (!isNaN(row.Month)) {
          const d = new Date(Math.round((row.Month - 25569) * 86400 * 1000));
          mStr = d.toISOString().slice(0, 10);
        }
        parsed.push({
          id: Date.now() + i,
          month: mStr,
          etf: parseFloat(row.ETF) || 0,
          epf: parseFloat(row.EPF) || 0,
          salary: parseFloat(row.Salary) || 0
        });
      }
    });
    if (parsed.length) {
      appState[activeSheet].records = parsed;
      saveState();
      alert(`Imported ${parsed.length} rows successfully!`);
    } else {
      alert("Could not find valid Month, ETF, EPF, Salary columns.");
    }
  };
  reader.readAsArrayBuffer(file);
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(console.error);
}

let deferredPrompt;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.getElementById("installBtn");
  btn.classList.remove("hidden");
  btn.onclick = async () => {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    btn.classList.add("hidden");
  };
});

renderAll();

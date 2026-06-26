// Sample records
const SAMPLES = [
  {
    name: "Individual - simple",
    record: "00077;Jessica;Williamsburg;40769;42;42;42;42"
  },
  {
    name: "Company - simple",
    record: "00553;Acme Products;Williamsburg;40769;5000;3799.25;505.99;0"
  },
  {
    name: "Company - city contains comma",
    record: "00884;Ralph's Donuts;LaFollette, TN;37766;500;0;0;-37.99"
  },
  {
    name: "Person - last, first AND city with comma",
    record: "01963;Shearer, Jessica;Williamsburg, KY;40769;4200;1300;19.63;-42"
  }
];

// Core conversion function
/**
 * convertToCSV(semicolonRecord)
 *
 * @param  {string} semicolonRecord   raw input line, e.g. "00553;Acme;City, ST;...
 * @returns {string}                  CSV line, e.g. "00553,Acme,"City, ST",...
 */
function convertToCSV(semicolonRecord) {
  const trimmed = semicolonRecord.trim();

  if (!trimmed) {
    throw new Error("Input is empty. Please paste a record before converting.");
  }

  const fields = trimmed.split(";");
  const csvFields = fields.map(field => {
    const f = field.trim();
    if (f.includes(",") || f.includes('"') || f.includes("\n")) {
      const escaped = f.replace(/"/g, '""');
      return `"${escaped}"`;
    }

    return f;
  });

  return csvFields.join(",");
}

// UI: perform conversion
function convertRecord() {
  const inputEl  = document.getElementById("inputRecord");
  const outputEl = document.getElementById("outputRecord");
  const statusEl = document.getElementById("statusMsg");

  const inputVal = inputEl.value;

  try {
    const result = convertToCSV(inputVal);
    outputEl.value = result;
    setStatus("✓ Record converted successfully.", "success");
  } catch (err) {
    outputEl.value = "";
    setStatus("✗ " + err.message, "error");
  }
}

// UI: copy output to clipboard
function copyOutput() {
  const outputEl = document.getElementById("outputRecord");
  const copyBtn  = document.getElementById("copyBtn");

  if (!outputEl.value.trim()) {
    setStatus("Nothing to copy - convert a record first.", "info");
    return;
  }

  navigator.clipboard.writeText(outputEl.value).then(() => {
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => { copyBtn.textContent = original; }, 1800);
    setStatus("✓ Copied to clipboard.", "success");
  }).catch(() => {
    // Fallback for older browsers / non-https
    outputEl.select();
    document.execCommand("copy");
    setStatus("✓ Copied to clipboard.", "success");
  });
}

// UI: clear all fields
function clearAll() {
  document.getElementById("inputRecord").value  = "";
  document.getElementById("outputRecord").value = "";
  setStatus("", "");
}

// UI: load a sample into the input field
function loadSample(record) {
  document.getElementById("inputRecord").value  = record;
  document.getElementById("outputRecord").value = "";
  setStatus("Sample loaded - press Convert to see the result.", "info");
  document.getElementById("inputRecord").focus();
}

// Helper: set status message
function setStatus(msg, type) {
  const el = document.getElementById("statusMsg");
  el.textContent  = msg;
  el.className    = "status-msg " + (type || "");
}

// Build sample cards on page load
(function buildSamples() {
  const grid = document.getElementById("samplesGrid");

  SAMPLES.forEach(({ name, record }) => {
    const item = document.createElement("div");
    item.className = "sample-item";
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", "Load sample: " + name);

    item.innerHTML = `
      <span class="sample-arrow">▶</span>
      <div>
        <div class="sample-name">${name}</div>
        <div class="sample-text">${escapeHtml(record)}</div>
      </div>
    `;

    item.addEventListener("click",   () => loadSample(record));
    item.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") loadSample(record); });

    grid.appendChild(item);
  });
})();

// Utility: escape HTML for safe display
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Allow Enter key in input textarea to trigger convert (Ctrl+Enter)
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("inputRecord").addEventListener("keydown", function(e) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      convertRecord();
    }
  });
});
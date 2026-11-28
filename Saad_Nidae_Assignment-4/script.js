// Dataset: Burial Records (Socrata dataset id iibp-28fx).
// To use a different dataset, change DATASET_ID (and the title in index.html).
const DATASET_ID = "iibp-28fx";
const BASE_URL = `https://data.winnipeg.ca/resource/${DATASET_ID}.json`;
const RESULT_LIMIT = 50;

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const button = document.getElementById("search-button");
const statusEl = document.getElementById("status");

const COLUMNS = ["first_name", "last_name", "burial_order", "cemetery", "section_lot_grave", "date_of_burial", "id"];  
const table = document.getElementById("results-table");
const caption = document.getElementById("table-caption");
const tbody = table.querySelector("tbody");

// Build the request URL. $q does a full-text search across the dataset.
function buildUrl(term) {
  const safeTerm = term.replace(/'/g, "''");
  const params = new URLSearchParams({
    $where:
      `lower(last_name) LIKE lower('%${safeTerm}%') ` +
      `OR lower(first_name) LIKE lower('%${safeTerm}%')`,
    $order: "date_of_burial DESC",
    $limit: RESULT_LIMIT,
  });
  return `${BASE_URL}?${params.toString()}`;
}

// Async function that takes the search term, fetches and returns the parsed JSON.
async function fetchData(term) {
  const response = await fetch(buildUrl(term));
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return await response.json();
}

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle("error", isError);
}

function formatValue(value) {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

// Build the table
function renderTable(rows, term) {
  tbody.innerHTML = "";

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    COLUMNS.forEach((field) => {
      const td = document.createElement("td");
      td.textContent = formatValue(row[field]);
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  caption.textContent = term
    ? `Results for "${term}" (showing up to ${RESULT_LIMIT})`
    : `Sample records (showing up to ${RESULT_LIMIT})`;
  table.hidden = false;
}

async function handleSearch(event) {
  event.preventDefault();
  const term = input.value.trim();
  button.disabled = true;
  table.hidden = true;
  setStatus("Loading results…");

  try {
    const data = await fetchData(term);
    if (data.length === 0) {
      setStatus(`No results found for "${term}".`);
      return;
    }
    renderTable(data, term);
    setStatus(`${data.length} result${data.length === 1 ? "" : "s"} found.`);
  } catch (error) {
    console.error("Error fetching Winnipeg Open Data:", error);
    setStatus("Sorry, the search results could not be loaded. Please try again later.", true);
  } finally {
    button.disabled = false;
  }
}
form. addEventListener("submit", handleSearch);
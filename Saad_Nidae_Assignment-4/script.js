// Dataset: Burial Records (Socrata dataset id iibp-28fx).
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
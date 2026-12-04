/* TEMPORARY: dataset choices (checkboxes and the "Save choices" button).
 *
 * Lets a colleague check the datasets they want and download the list as
 * a CSV file. To remove it, revert the commit that added this file. It is
 * used only by index.html (the choices bar, this script and choices.css)
 * and app.js (choiceCheckboxHtml() in cardHtml(), initChoices() in init()).
 */

const CHOICES_FILE = "dataset_choices.csv";

// Choices are kept in the visitor's own browser. The key is specific to
// this dashboard because all of a GitHub Pages user's sites share storage.
const CHOICES_KEY = "precip-workshop-dataset-choices";

// Checked to start with: the datasets used in the precipitation_rstar_scoring
// project, by their ids here (USCRN Daily there is part of uscrn-v2 here).
// Each is checked only once per browser, and DEFAULTS_KEY remembers which
// ones have been. So a visitor's earlier choices are kept, anything they
// uncheck stays unchecked, and an id added here later still gets checked.
const DEFAULT_CHOICES = [
  "asos",
  "uscrn-v2",
  "ghcn-d",
  "cocorahs-community-collaborative-rain-hail-and-snow-network",
  "gpcp-daily-v3-3",
  "imerg-late-run-v07",
  "noaa-ncei-persiann-cdr-v1r1",
  // Added 2026-12-04: the six with R* scoring pages in that project.
  "conus-nclimgrid-daily-v1",
  "conus-prism-time-series",
  "cpc-unified-gauge-based-daily-precipitation",
  "north-america-daymet-v4-r1",
  "narr-north-america",
  "chirps-v3",
];
const DEFAULTS_KEY = "precip-workshop-dataset-choices-defaults";

function choiceCheckboxHtml(id, name) {
  return `<label class="choice-box">
          <input type="checkbox" class="choice-input" value="${escapeHtml(id)}" autocomplete="off">
          <span class="visually-hidden">Choose ${escapeHtml(name)}</span>
        </label>`;
}

// The list of dataset ids saved under a key. Storage can be blocked or hold something unexpected;
// the checkboxes then still work, but aren't remembered.
function loadIds(key) {
  try {
    const ids = JSON.parse(localStorage.getItem(key));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

function storeIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify([...ids]));
  } catch {
    // Not remembered; see loadIds().
  }
}

// CSV text with every value quoted, so commas and quotes in names are safe.
// The byte order mark at the start makes Excel read it as UTF-8 (°, —).
function choicesCsv(datasets) {
  const quote = value => `"${String(value).replace(/"/g, '""')}"`;
  const rows = datasets.map(ds => [ds.id, ds.row.name]);
  return "﻿" + [["dataset_id", "dataset_name"], ...rows]
    .map(row => row.map(quote).join(",") + "\r\n").join("");
}

function downloadCsv(text) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = CHOICES_FILE;
  document.body.append(link);
  link.click();
  link.remove();
  // Give the browser time to start the download first.
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// Call once the cards are on the page. `datasets` is app.js's list, so the
// file has every checked dataset, in card order, even ones that the search
// or filters are hiding.
function initChoices(datasets) {
  const list = document.getElementById("datasetList");
  const status = document.getElementById("choicesStatus");
  const saveButton = document.getElementById("saveChoices");
  const clearButton = document.getElementById("clearChoices");
  const knownIds = new Set(datasets.map(ds => ds.id));
  let chosen = new Set();

  function show(message = "") {
    list.querySelectorAll(".choice-input").forEach(box => {
      box.checked = chosen.has(box.value);
    });
    status.textContent = `${chosen.size} selected${message}`;
    saveButton.disabled = clearButton.disabled = chosen.size === 0;
  }

  function restore() {
    chosen = new Set(loadIds(CHOICES_KEY).filter(id => knownIds.has(id)));
    const applied = loadIds(DEFAULTS_KEY);
    const newDefaults = DEFAULT_CHOICES.filter(id => knownIds.has(id) && !applied.includes(id));
    if (newDefaults.length) {
      newDefaults.forEach(id => chosen.add(id));
      storeIds(CHOICES_KEY, chosen);
      storeIds(DEFAULTS_KEY, [...applied, ...newDefaults]);
    }
    show();
  }

  list.addEventListener("change", ev => {
    const box = ev.target.closest(".choice-input");
    if (!box) return;
    if (box.checked) chosen.add(box.value); else chosen.delete(box.value);
    storeIds(CHOICES_KEY, chosen);
    show();
  });

  saveButton.addEventListener("click", () => {
    downloadCsv(choicesCsv(datasets.filter(ds => chosen.has(ds.id))));
    show(`. Download started: ${CHOICES_FILE}`);
  });

  clearButton.addEventListener("click", () => {
    if (!confirm(`Clear all ${chosen.size} selected?`)) return;
    chosen.clear();
    storeIds(CHOICES_KEY, chosen);
    show();
    // The button is now disabled, so keep keyboard focus nearby.
    status.focus();
  });

  // Keep other open dashboard tabs in step, so one can't overwrite the
  // other's choices. (The key is null when all storage is cleared.)
  window.addEventListener("storage", ev => {
    if (ev.key === CHOICES_KEY || ev.key === null) restore();
  });

  restore();
  document.getElementById("choicesBar").hidden = false;
}

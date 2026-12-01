# Plan: add the missing inventory datasets to the dashboard

_Created 2026-11-30 (session 15). Status: approved by the user on 2026-11-30.
The 21 datasets are added; the 7 questions in
`notes/inventory-datasets-questions.md` are still open._

## Goal & scope

Add every dataset in the inventory CSVs
(`my_docs/data_backup_all_datasets/precipitation_dataset_inventory/`) that has
no entry in `app/data/datasets.json`. **22 rows have no entry.** One is a
summary of three other rows, so the plan adds **21 datasets (48 → 69)**. Done
means all 21 show as cards with correct tags, can be searched and filtered,
and have an archive and a checked link, or "NA" where none was found.

Out of scope: changing the 48 existing entries (even where the CSV wording
differs), overview pages for the new datasets, and a "use case" feature
based on CSV 04.

### How the rows were compared

| CSV | Rows | Already on dashboard | Missing |
|---|---|---|---|
| 01 Quasi-global and global | 23 | 22 | 1 (the summary row) |
| 02 Large region / continental | 17 | 5 | 12 |
| 03 Reanalysis | 22 | 13 | 9 |
| **Total** | **62** | **40** | **22** |

- 39 rows match an entry exactly on precipitation basis and period of record
  (ignoring dash style, spacing and upper/lower case). Names were not used
  because many were changed on the dashboard.
- The 40th is GPCP Daily v3.3 (`gpcp-daily-v3-3`). Its period was reworded
  in the session 13 review. Keep the dashboard version.
- CSV 04 is a guide to choosing datasets, not a dataset list. Every product
  it names is already on the dashboard or in the 21 below.
- The other 8 dashboard entries aren't in the CSVs. They stay as they are:
  GHCN-D, USCRN, IMERG Late Run, TRMM/GPM, CoCoRaHS, CMAP, WorldClim,
  TerraClimate.

### The 21 datasets to add

"Tag today" is what the current `app.js` rules give. "Proposed" is the
`coverage_group` value's label (Milestone 1).

| # | Dataset (CSV name) | CSV | Data source | Coverage tag today | Proposed |
|---|---|---|---|---|---|
| 1 | Canada — ANUSPLIN / Canadian gridded climate products | 02 | Gauge-based | North America | North America |
| 2 | Canada — CaPA (Canadian Precipitation Analysis) | 02 | Gauge-based (see Q3) | North America | North America |
| 3 | Europe — E-OBS v33.0e | 02 | Gauge-based | **Global** | Europe |
| 4 | Europe — GPCC HOMPRA-Europe v2 | 02 | Gauge-based | **Global** | Europe |
| 5 | Asia — APHRODITE Monsoon Asia (MA) | 02 | Gauge-based | **Quasi-global** | Asia |
| 6 | Asia — APHRODITE Middle East (ME) | 02 | Gauge-based | **Global** | Asia |
| 7 | Northern Eurasia — APHRODITE Russia (RU) | 02 | Gauge-based | **Global** | Asia |
| 8 | India — IMD 0.25° daily gridded rainfall | 02 | Gauge-based | **Global** | Asia |
| 9 | Africa — TAMSAT v3.1 | 02 | Satellite | **Global** | Africa |
| 10 | Africa — ARC2 | 02 | Satellite | **Global** | Africa |
| 11 | Australia — Bureau of Meteorology daily rainfall grids / AGCD lineage | 02 | Gauge-based | **Global** | Australasia |
| 12 | South America — NOAA/PSL South America Daily Gridded Precipitation | 02 | Gauge-based | **Global** | South America |
| 13 | CERRA — Europe | 03 | Reanalysis | **Global** | Europe |
| 14 | CERRA-Land — Europe | 03 | Reanalysis | **Global** | Europe |
| 15 | UERRA / MESCAN-SURFEX — Europe (legacy) | 03 | Reanalysis | **Global** | Europe |
| 16 | COSMO-REA6 — Europe (legacy) | 03 | Reanalysis | **Global** | Europe |
| 17 | CARRA1 — European Arctic | 03 | Reanalysis | **North America** | Arctic |
| 18 | CARRA2 — pan-Arctic | 03 | Reanalysis | **Global** | Arctic |
| 19 | ASRv2 — Arctic (legacy) | 03 | Reanalysis | **Global** | Arctic |
| 20 | BARRA2 — Australasia | 03 | Reanalysis | **Global** | Australasia |
| 21 | IMDAA — Indian monsoon region | 03 | Reanalysis | **Quasi-global** | Asia |

Not added: **APHRODITE combined Eurasia products** (CSV 01). The row says
it is "treated in regional table in detail", which means #5-7 (see Q1).

## Constraints & required sources

- The CSVs are the source for the 8 fields they contain. Archive, curator,
  DOI and endpoints aren't in them, or in the user's backup JSON, inventory
  JSON or "Data archives by dataset.md". These fields need web research
  (Milestone 3) using official sources only: the data producer, the archive
  or a DOI record. Never guess a URL or DOI.
- Never write to `my_docs/`. Leave the 48 existing entries unchanged except
  for their position in the list.
- Keep plain HTML/CSS/JS. Work on `develop`. The user merges and pushes.
- One-time scripts go in `.work/` (not in git).

### How the CSV columns map to JSON

| JSON key | Value |
|---|---|
| `id` | Slug of the CSV name, as for existing entries (lowercase letters, digits, hyphens; unique). Accents and symbols removed. |
| `name` | Dashboard style: no region prefix or "(legacy)", and the acronym spelled out, e.g. "TAMSAT v3.1: …". Keep the region if the name needs it (e.g. "APHRODITE Monsoon Asia (MA)"). Check full names in Milestone 3. |
| `precipitation_basis` | Data basis / Precipitation basis |
| `period_of_record` | POR |
| `formal_cdr` | Formal CDR? |
| `update_status` | Update status / Update status / latency |
| `spatial_coverage` | Spatial coverage |
| `resolution` | Native spatial resolution / Native / distributed resolution |
| `temporal_frequency` | Temporal frequency / Precipitation temporal frequency |
| `coverage_group` | New, only on these 21: a coverage id such as `europe` |
| `curator`, `doi`, `notes`, `overview_url` | "NA" until known (same rule as session 14: "NA" when the source lacks the field) |
| `data_archive` | `""` until known, **not "NA"**: "NA" would show as an archive name with a `#` link. The panel shows NA for a blank. |
| `access_endpoints` | `[]` until known, **not "NA"**: the page needs a list here, and text would stop the dashboard loading. |

Copy the CSV text as it is, except for changing en dashes (–) to hyphens (-),
like the existing entries. Keep em dashes (—). The only planned wording
changes are CARRA2's period (Milestone 1) and CaPA's basis (Q3).

## Decisions log

| Date | Decision | Why |
|---|---|---|
| 2026-11-17 (earlier) | `app/data/datasets.json` is the file to edit, read at runtime; no framework | Existing project decision |
| 2026-11-30 (session 14) | Fields missing from the source get "NA" | User's request; the two exceptions are in the table above |

| 2026-11-30 | Q1: skip the APHRODITE combined Eurasia row | User's answer; the three regional entries cover it |
| 2026-11-30 | Q2: add the Europe, Asia, Africa, Australasia, South America and Arctic coverage filters, using `coverage_group` | User's answer |
| 2026-11-30 | Q3: CaPA is Merged / blended ("if it uses gauges + another input data source, make it Merged / blended") | User's answer; CaPA uses gauges + radar + a model. Read as being about CaPA only, so TAMSAT and ARC2 stay Satellite, like CHIRPS and GPCP. Ask the user whether it should apply more widely. |
| 2026-11-30 | Q4: find the links first, then build | User's answer. The found values still get the user's review before they go into `datasets.json` (Milestone 3). |
| 2026-11-30 | Commit the work so far on `develop`, with the 7 questions still open | User's request. It replaces "look at the result, then commit" for this commit. |
| 2026-11-30 | Add the proposed archives and links | User's answer ("Yes, add them"). It covers the archive, curator, DOI, notes and link values in the sources file, but not the CSV fact changes. ANUSPLIN's values stay held back. |

## Milestones

### 1. Fix the tags for regional datasets — Done (2026-11-30)

Depends on: Q2 (coverage groups) and Q3 (CaPA).

Why first: with today's rules, 19 of the 21 would get a wrong coverage tag.
16 would say Global and 2 Quasi-global. CARRA1 would say North America
because its text mentions "eastern Canada". Better text rules wouldn't fully
fix this. APHRODITE MA and IMDAA list only coordinates, and CERRA's text
mentions both Europe and N. Africa.

- `app/app.js`: add Europe, Asia, Africa, Australasia, South America and
  Arctic to `COVERAGES`, before the final catch-all Global rule. Each gets
  `test: () => false`, so it is used only through `coverage_group`.
  `coverageOf()` uses a dataset's `coverage_group` if it matches an option
  id, and otherwise the current rules. The existing 48 keep their tags.
- `app/app.js`, `shortPeriod()`: three of the new period tags would be
  wrong, and one would be too long:
  - E-OBS shows "1950–2025" although it's continuing. Count "continuing" as
    ongoing, giving "1950–present".
  - ANUSPLIN and CaPA have no year the rule can read, so the tag shows the
    whole text. If no year is found, stop at the first ";" or "(", giving
    "Varies by release" and "Early 2000s-present".
  - CARRA2 shows "1985–2026" because of "beginning 2026–27". Set its period
    to "Sep 1985/1986-2025 full historical release". Its update status
    already describes the monthly updates; put the exact phrase "timely
    extension beginning 2026-27" in `notes` so it isn't lost.
- `.work/sort_datasets.py`: use `coverage_group` the same way, with the same
  labels.

Done when:
- [x] All 48 existing datasets have the same data-source, coverage and
      period tags as before (compare before/after output from the real
      `app.js` functions).
- [x] The 21 rows get the proposed coverage tags and the period tags above.
- [x] The sort script and `app.js` give the same tags for every dataset.

### 2. Add the 21 entries from the CSVs — Done (2026-11-30)

Depends on: Milestone 1 and Q1.

- Save a copy of `datasets.json` in `.work/`.
- Write `.work/add_inventory_datasets.py`. It reads the CSVs with Python's
  `csv` module and uses a hand-checked list of CSV name → `id`, `name` and
  `coverage_group`. It must stop if a listed row is missing, an id already
  exists, or a row is neither matched to an existing entry, on the list to
  add, nor the skipped summary row. Running it again must add nothing.
- Run it, then run `python3 .work/sort_datasets.py`.

Done when:
- [x] 69 datasets, all ids unique and in the allowed format, and every entry
      has all the existing keys.
- [x] The 48 existing entries are identical to the saved copy, matched by id.
- [x] Each new value taken from the CSVs matches its cell, except for dashes
      and the planned wording changes.
- [x] All 62 rows are accounted for: 40 existing + 21 added + 1 skipped.

### 3. Find archives, links and full names — In progress (links added 2026-11-30; CSV fact questions and the ANUSPLIN choice are open)

Depends on: Milestone 2 and Q4.

- For each of the 21, look up the archive, a main access link, the full name,
  and the curator and DOI if an official source gives them. Work in groups
  that share a source: Copernicus (CERRA, CERRA-Land, UERRA, CARRA1/2),
  APHRODITE (3), DWD/GPCC (HOMPRA, COSMO-REA6), Canada (2), Africa (2),
  Australia (2), India (2), then E-OBS, ASRv2 and NOAA PSL South America.
  These groups are a starting point; the lookup decides the actual archive.
- Record the values and the page each came from in
  `notes/inventory-datasets-sources.md` for the user to review **before**
  they go into `datasets.json`. Anything not found stays blank or "NA".
- While on each page, check the CSV facts below. List any difference for the
  user and don't change the value without their answer:
  - HOMPRA-Europe: the CSV says **Daily**, but I recall it as a **monthly**
    product (not checked). Check its version, period and resolution too.
  - ANUSPLIN: several products share this entry, so the period, resolution
    and frequency are vague. Is there one specific release to use?
  - CaPA: start date and current grid size.
  - ARC2 and NOAA PSL South America: are they still being updated?
  - E-OBS (v33.0e), CARRA1 and CARRA2: current version and update status,
    since these change often.
- After the review, add the values. Add each new archive name to
  `app/data/archive_links.json` (a blank URL is fine), and reuse existing
  names exactly where they apply (such as "C3S Climate Data Store",
  "DWD/GPCC", "NOAA PSL") so the archive links work.

Done when:
- [ ] Each of the 21 has an archive and at least one official link, or is
      listed as not found.
- [ ] Each added value has a source page in the notes file, and the user has
      reviewed the values and differences.
- [ ] Each link was opened and goes to the right dataset. Links that need a
      login or block automated checks are listed for the user to open.
- [x] Every `data_archive` name is in `archive_links.json`.

### 4. Check in the browser, update the docs, commit — In progress (checked and committed on `develop`; open answers and the user's look remain)

Depends on: Milestones 1-3. If Q4 is "add links later", only 1 and 2.

Expected filter counts (if the user accepts the recommendations):

| Data source | Now → after | Coverage | Now → after |
|---|---|---|---|
| Gauge-based | 16 → 25 | Europe (new) | 6 |
| Satellite | 13 → 15 | Asia (new) | 5 |
| Reanalysis | 13 → 22 | Arctic (new) | 3 |
| Merged / blended | 2 → 3 | Africa (new) | 2 |
| NA | 4 → 4 | Australasia (new) | 2 |
| | | South America (new) | 1 |
| | | North America | 2 → 4 |
| | | CONUS / Global land / Quasi-global / Global | 6 / 13 / 9 / 18 (no change) |
| **Total** | **48 → 69** | **Total** | **69** |

If CaPA stays Gauge-based, the counts are Gauge-based 26 and Merged 2.

Done when:
- [x] The dashboard shows 69 cards and the counts above, with no console
      errors.
- [x] All 21 new panels open. Blank archives, notes and endpoints display
      properly, and no "NA" is a link.
- [x] Search finds new datasets (e.g. "TAMSAT", "APHRODITE", "Arctic").
      Choosing several filters works, and a reload or "Back to dashboard"
      restores search, filters and open cards.
- [x] At phone and desktop width, the 11 coverage options (plus "All
      datasets") wrap cleanly, don't scroll sideways and work by keyboard.
      Use the frontend-ui-engineering skill. Playwright isn't set up here,
      so use the browser pane unless the user wants it set up first.
- [x] The NCEI archive page and the 4 overview pages still work. The NCEI
      list stays at 11 unless a new entry names NOAA NCEI.
- [x] `notes/dashboard-design-notes.md` (the `coverage_group` field, rules
      and counts) and `HANDOFF.md` are updated.
- [ ] (The server command was given and the work is committed; the user
      hasn't said they've looked yet.)
      The user has the server command and has looked at the result (with a
      hard reload, Cmd+Shift+R). Then commit on `develop`; the user merges
      and pushes.

## Current state & next step

Milestones 1 and 2 are done. The dashboard has 69 datasets, and the 48
existing entries are unchanged. On 2026-11-30 the approved values were added
to 20 of the 21 new entries. 19 of them have links (30 in all); South America
has an archive, curator and paper reference but no link. ANUSPLIN is
unchanged. Eight new archive names were added to `archive_links.json` with
blank URLs. No CSV facts were changed in this step.

Checked in the browser with the links: every link, DOI and archive name is on
the right card; no "NA" links; search finds archive names; no sideways
scrolling at 320px with three panels open; NCEI still lists 11; no console
errors. The link targets were opened during the lookup, not again after being
added. Copies from before this step: `.work/datasets_before_links.json` and
`.work/archive_links_before_links.json`.

**Next step:** the user answers the 7 questions in
`notes/inventory-datasets-questions.md` (at each `<reply>`; only `<reply>`
means unanswered, so change nothing for it). Then:
1. Make the approved CSV fact changes in `datasets.json`. After that,
   `.work/check_inventory.py` won't match the CSVs on those fields.
2. Once ANUSPLIN is settled, add its archive, curator and link, its archive
   name in `archive_links.json`, and any agreed wording changes. Update the
   sources script to match.
   **Don't re-run `--apply` after hand edits:** it overwrites the archive,
   curator, DOI and links of these entries.
3. Run `python3 .work/sort_datasets.py`, then check in the browser.
4. Update the docs, and commit on `develop` once the user has looked. The
   user merges and pushes.

## Open questions

Q1-Q4 are answered (see the Decisions log). Still open, for the user:

- Checks 1-5 in the sources file: HOMPRA frequency, which ANUSPLIN product,
  E-OBS v34.0e, IMDAA end year, and a South America link. Check 7 asks the
  user to look at the Bureau's AGCD page.
- Does the CaPA rule (gauges + another input = Merged / blended) apply more
  widely? It was used for CaPA only. Among the new datasets, ARC2 also
  combines infrared and gauges, and TAMSAT is calibrated to gauges. Existing
  Satellite entries such as CHIRPS and GPCP also use gauges.

# Handoff — Precipitation Workshop Dashboard

_Last updated: 2026-12-04 (session 18)_

## Two GitHub repos (set up 2026-12-04)

The code is on two GitHub repos, as two separate git remotes. **Never add a
second push URL to `origin`**: then every push would also go to nyce-data.

| Remote | Repo | Branches there | Used for |
|---|---|---|---|
| `origin` | https://github.com/lmerchant/precip_workshop_dashboard (public) | `main`, `develop`, `dataset-choices` | The user's own repo; GitHub Pages site (normal and `/choices/`) |
| `nyce` | https://github.com/nyce-data/precipitation_dataset_list_dashboard (private, nyce-data organization; the user is a collaborator) | **`main` only** (default branch) | The workshop copy; to be deployed on DigitalOcean |

- Fetch from `origin`. `nyce` only receives `main` from this computer, so
  the two stay the same as long as nobody commits on nyce-data directly.
- **Only `main` goes to `nyce`.** `develop` and `dataset-choices` must never
  be pushed there (they were by mistake on 2026-12-04 and were deleted).
  The checkbox version must never be on the workshop site.
- In the nyce-data repo, the Pages workflow is **disabled** (Actions tab),
  because Pages doesn't work on a private repo there. GitHub Pages runs only on lmerchant.
- **DigitalOcean (not set up yet; the user will do it later):** App
  Platform static site from `nyce-data/precipitation_dataset_list_dashboard`,
  branch `main`, source directory `/app`, no build command. DigitalOcean's
  GitHub app needs access to that repo (an owner of the nyce-data
  organization may need to approve it). `main` has no `app/choices/`; that
  folder is made only by the lmerchant Pages workflow, so DigitalOcean
  can't show the checkbox version.
- As of 2026-12-04: `nyce/main` = `origin/main` = `c39ee9d`.

### Git commands to give the user

Run them from the project folder. Claude commits on `develop`; the user
pushes (ask before pushing).

- Publish to the user's own repo and GitHub Pages site:

      git switch main && git merge --ff-only develop && git push origin main develop && git switch develop

- Then, only when the workshop copy should change (and DigitalOcean, once
  it deploys on push):

      git push nyce main

- See what isn't on the workshop repo yet:

      git fetch nyce && git log --oneline nyce/main..main

- Push the checkbox branch (lmerchant only):

      git push origin dataset-choices

- Check the remotes: `git remote -v` should show `origin` (lmerchant) and
  `nyce` (nyce-data), each with one fetch and one push line.
- Never: `git push nyce develop`, `git push nyce dataset-choices`,
  `git push --all nyce`, or `git push nyce` with no branch named.

## Start here (next session)

- **Work only in this folder**, not in `precipitation_rstar_scoring` (the
  restarted project).
- **Waiting on the user:** the 21 inventory CSV datasets are added, but 7
  questions about them are open. Read
  `notes/inventory-datasets-plan.md`, especially "Current state & next step".
  The dashboard has 70 datasets (21 from these CSVs, plus ASOS). The approved
  archives and links are on the new cards, except ANUSPLIN (the user must
  choose a product) and South America (has an archive, but no link found).
  Checks 1-5 in `notes/inventory-datasets-sources.md` need the user's
  answers; check 7 asks them to look at the Bureau of Meteorology page.
  **The user will write their answers in
  `notes/inventory-datasets-questions.md`**, under each question at
  `<reply>`. Read it first. A question with only `<reply>` is unanswered, so
  change nothing for it. Never overwrite the user's replies.
- The user pushed session 15 (`7571549`, with the 21 datasets) to `main`
  on 2026-11-30. They haven't said whether they've looked at the new cards.
- The user pushed session 16 (blue colors, temporary checkbox version) on
  2026-12-01, including ASOS and the 7 checked datasets: `dataset-choices`
  at `062f1c6`, and `main` and `develop` at `c39ee9d`. They said it works.
  For anything newer, check `git log --oneline origin/main..develop`.
- **ASOS** (70th dataset, card 006) stays on this dashboard for good (the
  user's choice). It's published on `main` (`18b5054`) and on
  `dataset-choices` (`bf65f68`, the same change).
  The card and `overview.json` came from `precipitation_rstar_scoring`;
  "scored here" in the card notes became "treated here", and `about_url`
  was dropped. The facts weren't rechecked. Its master file,
  `my_docs/about_data/dataset_metadata/json/asos_dataset-metadata.json`
  (not in git), was copied on 2026-12-01 from that project's
  `rstar-pipeline/input/dataset-metadata/`, with the same wording change.
  Its Markdown source and web research are only in that project. ASOS now
  works like the other four: edit the master file and run
  `import_dataset_overviews.py`, not `overview.json` directly. The script
  ran with no changes to `app/` and no differences. The two projects'
  copies are separate.
- **TEMPORARY checkbox version:** a colleague checks datasets, downloads
  `dataset_choices.csv` (`dataset_id`, `dataset_name`) and emails it to
  the user. Remove it only when the user says so.
  - The code is only on the `dataset-choices` branch (`586fcdb`:
    `app/choices.js`, `app/choices.css`, marked lines in `index.html` and
    `app.js`). **Never merge that branch into `develop` or `main`.**
  - Thirteen datasets start checked (`DEFAULT_CHOICES` in `choices.js`).
    Session 18 (`694ae86`, not pushed yet) added six with R* scoring pages
    in `precipitation_rstar_scoring`: `conus-nclimgrid-daily-v1`,
    `conus-prism-time-series`, `cpc-unified-gauge-based-daily-precipitation`,
    `north-america-daymet-v4-r1`, `narr-north-america`, `chirps-v3`.
    Their cards and overview pages now come from that project's metadata
    (see "Six scoring datasets imported" below). The first seven:
    `asos`, `uscrn-v2`, `ghcn-d`, CoCoRaHS, GPCP Daily, IMERG Late Run and
    PERSIANN-CDR. They match the 7 in
    `precipitation_rstar_scoring/app/data/datasets.json` (its ids differ;
    its USCRN Daily is part of `uscrn-v2` here, so the CSV says
    `uscrn-v2`). Each is checked once per browser, so earlier choices are
    kept and unchecked datasets stay unchecked.
  - `pages.yml` (commit `c80d701` on `develop`) publishes it at
    https://lmerchant.github.io/precip_workshop_dashboard/choices/ next to
    the normal site. Push `dataset-choices` before `main`.
  - To update it: merge `develop` into `dataset-choices`, push, then run
    the workflow on `main` from the Actions tab (a push to
    `dataset-choices` alone doesn't deploy).
  - To remove it: follow "Remove the checkbox version" below, in order.
  - The CSV starts with a UTF-8 byte order mark for Excel; read it in
    Python with `encoding="utf-8-sig"`. Claude checked the CSV contents but
    not a real download.

## Six scoring datasets imported (session 18)

- nClimGrid-Daily, PRISM, CPC Unified, Daymet, NARR and CHIRPS v3 now
  have overview pages, and ASOS was refreshed (the user updated it there
  too: per-product DOIs in its notes). Master files copied from
  `precipitation_rstar_scoring/rstar-pipeline/input/dataset-metadata/`
  into `my_docs/about_data/dataset_metadata/json/` by
  `.work/import_scoring_metadata.py` (not in git). It keeps this
  dashboard's ids (e.g. `nclimgrid-daily` there is
  `conus-nclimgrid-daily-v1` here), replaces each card with the file's
  `dashboard` block (keeping `overview_url` and `coverage_group`), changes
  ASOS's "scored here" to "treated here", adds a `source.followups` entry
  saying where each file came from, and adds new archive names to
  `archive_links.json`. To refresh after the user edits them there again:
  `python3 .work/import_scoring_metadata.py && python3
  .work/sort_datasets.py && python3 scripts/import_dataset_overviews.py`.
- **The cards' names and text are now the scoring project's**, e.g.
  "nClimGrid-Daily: NOAA Daily Gridded Temperature and Precipitation",
  "NARR Daily: …", "CHIRPS v3 Daily: …". The checkbox CSV uses the names.
- **CHIRPS v3 moved** from Satellite / Global land (card 057) to
  Merged / blended / Quasi-global (card 030): its new
  `precipitation_basis` starts "Blended" and its coverage says
  "Quasi-global land". The other six keep their tags.
- Empty values in these files are `null`, not "": the panel shows NA, the
  overview page leaves them out. `.work/sort_datasets.py` now handles
  `null`.
- New archive names (blank links): "NASA ORNL DAAC", "NSF NCAR GDEX",
  "NSF NCAR GDEX (copy)", "NOAA NCEI (to October 2, 2014)" and
  "UC Santa Barbara Climate Hazards Center (CHC)". "ORNL DAAC" and "UCSB
  Climate Hazards Center (CHC)" were no longer used and were removed (both
  blank). NARR's "NOAA NCEI (to October 2, 2014)" does not link to the NCEI
  archive page, so NARR isn't in that page's dataset list; "NCAR GDEX" (used
  by another dataset) and "NSF NCAR GDEX" are now separate names. The user
  said to do what `precipitation_rstar_scoring` does, which is the same:
  its NCEI page's `data_archive_names` is only "NOAA NCEI". That project
  also has an "NCAR GDEX" archive page whose `data_archive_names` are
  "NSF NCAR GDEX" and "NSF NCAR GDEX (copy)"; this dashboard has no GDEX
  page, so nothing was changed then. Later in session 18 the user asked for
  the GDEX page (see "NCAR GDEX and other archive pages" below).
- The checkbox site: the user's `git merge develop` on `dataset-choices`
  hit add/add conflicts in `app/data/datasets.json` and
  `app/content/datasets/asos/overview.json` (ASOS had been added on both
  branches separately). Claude resolved them with `develop`'s copies
  (`git checkout --theirs`; `dataset-choices` had changed those files only
  to add the older ASOS) and committed the merge, `20586f1`. After it,
  `dataset-choices` differed from `develop` only by the checkbox code.
  Not pushed yet. Future merges of `develop` should go through cleanly.

## NCAR GDEX and other archive pages (session 18)

- `archive.html?id=ncar-gdex`, copied from `precipitation_rstar_scoring`
  (`app/content/archives/ncar-gdex/` and its `archives.json` entry,
  placed after NOAA NCEI): two tabs, "Repository resilience" and "Threat
  assessment" (both as of 2026-12-03), each with its question and
  "Searched on" list; no R* query box (that project has no query file for
  them). Changes: the `run` keys were dropped (not used here), and so was
  the threats page's clause "each figure's passage is in
  `research-record.json`" (this dashboard leaves out research-file
  references). The "GDEX resilience run" link inside the threats page
  works as a tab link here.
- `data_archive_names`: "NSF NCAR GDEX" and "NSF NCAR GDEX (copy)" as in
  that project, **plus "NCAR GDEX"**, which ASRv2, JRA-3Q and JRA-55 use
  here (that project doesn't have those datasets). So the page lists 5
  datasets: PRISM, ASRv2, JRA-3Q, JRA-55 and NARR. Remove "NCAR GDEX" from
  the list if the user wants only what that project lists.
- Then, at the user's request, that project's other archive pages too
  (`dbb6ff9`): NOAA PSL (resilience + threats), ORNL DAAC (resilience +
  threats), PRISM Climate Group, UCSB CHC and NOAA CPC (resilience only),
  all as of 2026-12-03, listed after NCAR GDEX in that project's order.
  NOAA NCEI's page is identical in both projects. Changes made while
  copying:
  - `scripts/research_text.py` tool-note cleanup on every page, plus one
    by hand in ORNL DAAC resilience ("(STAC record read through
    WebFetch)" → "(STAC record)"). Left as they are, like on the
    earlier pages: sentences about the evidence that name a subagent or
    an extract (ORNL DAAC resilience line 18, threats "What is not said",
    NOAA CPC's "Stopping point" gap).
  - UCSB CHC: "The Part 4 run covers funding: … ([Part 4 answer](a
    CHIRPS web research page that doesn't exist here))" → "On funding, …
    ([CHIRPS v3 overview](overview.html?id=chirps-v3#people))"; the
    overview's People note has the same award (G24AC00087, to March 2029).
  - NOAA PSL's `data_archive_names` also has "NOAA PSL THREDDS" (Livneh
    uses it here), so the page lists 14 datasets.
  - The NOAA CPC page's link to the PSL resilience tab works as it is.
- Every archive name on the six new pages now has an "About archive" link
  in the panels; the R* metadata row lists 7 archives and 3 instruments.
- The checkbox site still has the old cards until `develop` is merged into
  `dataset-choices` (see "To update it" above).

## Remove the checkbox version (steps for the user)

Do this after the colleague has emailed `dataset_choices.csv` and no more
choices are needed. The normal dashboard never had the checkboxes, so this
only takes down the `/choices/` page. The blue colors and everything else
on the normal dashboard stay, including ASOS. Run the commands from the
project folder, **in this order**, and stop if one fails. **Don't delete the `dataset-choices` branch before step 5:**
the deploy needs it until the workflow change is undone.

1. Save the CSV somewhere safe. Run `git status`; if it lists any changed
   files, commit them first. (The `git push` in step 3 also publishes
   anything else committed on `develop`.)
2. Undo the workflow change on `develop`. This makes a new commit:

       git switch develop && git revert --no-edit c80d701

   If it reports a conflict, run `git revert --abort`. Then, in
   `.github/workflows/pages.yml`, delete the `# TEMPORARY` comment lines,
   the second `actions/checkout@v4` step (with its `ref: dataset-choices`
   and `path: choices-branch` lines) and the `cp -R` step. Keep the first
   checkout step. Commit the change on `develop`.
3. Publish it:

       git switch main && git merge --ff-only develop && git push origin main develop && git switch develop

4. On GitHub, open the Actions tab and wait for the deploy to succeed. Then
   check both pages (hard-refresh them; an old copy can show for a few
   minutes):
   - https://lmerchant.github.io/precip_workshop_dashboard/ still works.
   - https://lmerchant.github.io/precip_workshop_dashboard/choices/ shows
     "404 File not found".
5. Delete the branch, on GitHub and then on this computer. This removes the
   checkbox code (ASOS is safe: it's on `develop` too), so skip this step if it might be needed again (keeping
   the branch is harmless once step 4 is done). The second command needs
   `-D` because the branch was never merged:

       git push origin --delete dataset-choices
       git branch -D dataset-choices

6. Ask Claude to remove the checkbox notes and this section from
   `HANDOFF.md`.

To bring the checkbox version back later (if the branch was kept), run
`git revert` on the commit made in step 2, then repeat step 3. If step 2
was done by hand, use that commit instead.

## What exists

- `app/` — the dashboard (plain HTML/CSS/JS, no build step); everything the
  site needs lives here, so `app/` is the folder to serve or publish
  - `index.html` — page shell: header, search, filter groups, dataset list
  - `styles.css` — based on `my_docs/html_css_design/styles.css`, plus tag colors,
    panel animation, focus styles, mobile tweaks
  - `app.js` — loads `data/datasets.json` (relative to `app/`), builds one
    card per dataset, search, filters, expand/collapse panels, state in URL
  - `archive.html`, `archive.js` — the archive page
    (`archive.html?id=noaa-ncei`), also used for instrument pages
    (`?id=noaa-satellites`); see "Archive pages" in the design notes
  - `overview.html`, `overview.js` — dataset overview pages
    (`overview.html?id=<dataset id>`, session 13), from
    `content/datasets/<id>/overview.json`; built and updated with
    `scripts/import_dataset_overviews.py`. How: `notes/dataset-overview-pages-howto.md`
  - `shared.js` (helpers for all pages), `markdown.js` (Markdown renderer)
  - `data/archives.json` — archives and instruments that have pages, and
    their pages; `"kind": "archive"` or `"instrument"`
  - `data/archive_links.json` — website URL for every archive name in
    `data_archive` (only NOAA NCEI filled in; the user fills the rest)
  - `content/archives/<id>/` and `content/instruments/<id>/` — per page:
    `<page>.md` (text), `<page>.json` (research question + "searched on"
    list), `<page>.query.md` (R* query statement)
  - `data/datasets.json` — the dataset data (70 datasets since session 16: ASOS,
    21 from the inventory CSVs, the 47 in the user's backup,
    `my_docs/data_backup_all_datasets/datasets.json`, plus IMERG Late Run
    V07; smaller subsets are in `my_docs/about_data/datasets_json/`), including each
    dataset's `access_endpoints` list. This is now the file to edit; format in
    `notes/dashboard-design-notes.md`.
  - The old CSV now lives only in `my_docs/about_data/` (not in git).
- `.claude/launch.json` — `dashboard` server config for the browser preview
- `.github/workflows/pages.yml` — publishes `app/` to GitHub Pages on each
  push to `main`. Live and working since 2026-11-17 at
  https://lmerchant.github.io/precip_workshop_dashboard/ (Pages source is set
  to GitHub Actions). The user links it from their own GitHub Pages home page.
- GitHub repos: https://github.com/lmerchant/precip_workshop_dashboard
  (remote `origin`) and the private workshop copy
  https://github.com/nyce-data/precipitation_dataset_list_dashboard
  (remote `nyce`, `main` only); see "Two GitHub repos"
- `my_docs/` — the user's own reference files, kept local only: renamed from
  `docs/` and added to `.gitignore` on 2026-11-17 (earlier commits still hold
  the old `docs/` files in git history).
- Design references (user's): `my_docs/html_css_design/` (HTML, CSS, images)
- Data background (user's): `my_docs/about_data/Data archives by dataset.md`
  — per-dataset archive names and links; its links are now in
  `datasets.json` as access endpoints. The user is gathering more metadata
  and will add it as new JSON fields.
- Current layout/color design: `my_docs/html_css_design/images/new_dashboard_layout_2026-11-17-6.46am.png`
- Design decisions: `notes/dashboard-design-notes.md`
- `scripts/import_archive_page.py SOURCE.md DEST.md [--record
  research-record.json] [--query rstar_query.md] [--replace OLD NEW]` —
  copies a research answer into `app/content/` (dropping the "Saved in"
  paragraph, "Pages to check by hand" / "Sandbox" bullets, and sentences
  naming research-project files such as `results.csv`) plus the record
  fields and R* query; `--replace` rewrites text (e.g. a link to another
  run → its dashboard page). Then list the page in
  `app/data/archives.json`. Run from the project folder.
- `scripts/research_text.py` — strips tool notes ("(read via WebFetch)"
  etc.) for `import_archive_page.py`.
- Research results (user's, from another project):
  `my_docs/about_data/rstar_query_results/archive_answers/<query>/<date_topic>/`
  with `answer_*.md`, `research-record.json`, `rstar_query.md`, and
  `.../instrument_answers/A4_Rstar_query/<date_topic>/` with `answer_*.md`,
  `research-record.json` and `A4_Rstar_query_*.md` (no `rstar_query.md`:
  the query box text was written by hand, see session 6). Only
  `question` and `subquestions[].question` from the record are used so far;
  the user is still choosing other fields.

## How to run

The pages fetch their JSON and Markdown files, so they need a local web server (opening the file
directly shows an error message with these steps). From the `app/` folder:

    python3 -m http.server 3000 --bind 127.0.0.1

then open http://127.0.0.1:3000/ (the user uses port 3000; the browser-pane
preview in `.claude/launch.json` uses 8000 — stop it when done so it doesn't
block the user's port)

Decision (2026-11-17, updated): the data moved from CSV to JSON
(`app/data/datasets.json`) so a dataset can hold lists such as several access
endpoints. Keep reading the data at runtime and serving the page
with a local server. Don't build a copy of the data into app/. The user views
`app/` in their own browser, not as an artifact.

Decision (2026-11-17): stay with plain HTML/CSS/JS, with no framework yet. The
site is on GitHub Pages via the Actions workflow, which publishes `app/` as-is. Astro is the preferred framework if one is ever
needed (it can build one page per dataset from the CSV). Next.js static export
was considered and set aside. Revisit when the dataset detail page is built.

## Current state (after session 16)

- 70 datasets: the 48 described below, unchanged, ASOS (see "Start here"),
  and 21 regional ones from the inventory CSVs. The 21 have a `coverage_group` field, which gives the
  new Africa, Arctic, Asia, Australasia, Europe and South America coverage
  filters. Two, both Canadian, use North America.
- 19 of the 21 have links (30 in all). ANUSPLIN has no archive or link yet;
  South America has an archive but no link. The 8 new archive names have
  blank URLs in `archive_links.json`. None of the 21 has an overview page.

### From session 14 (still true for the other 48)

- 48 of the cards are: GHCN-D, GPCP Daily v3.3, IMERG Late Run
  V07 and PERSIANN-CDR (newer, reviewed entries) plus 44 from the full
  backup. The 44 have `overview_url` set to "NA"; their other blanks are
  still "".
- The dataset web research pages were removed in session 14 (the user
  doesn't need them): links, `about_url`, page files, research text and
  import script. Last commit that has them: `d48012d`. The user's metadata files still have `about_url`, so
  `import_dataset_overviews.py` must keep ignoring it.
- **Work only in this folder.** The user restarted the project in
  `/Users/claude/SIDE_WORK/NYCE_project/precipitation_rstar_scoring`
  (different dataset ids); don't change anything there from here.
- Cards are sorted by data-source tag, coverage tag, then name (re-sort
  with `python3 .work/sort_datasets.py` after any rename or new dataset).
- Dashboard values come from the `dashboard` blocks of the user's
  metadata JSON (`my_docs/about_data/dataset_metadata/json/*.json`); keep
  them in step with `app/data/datasets.json` by hand.
  `scripts/import_dataset_overviews.py` lists any differences.
- Detail panel, top to bottom: "Dataset" (full name, then the
  "Dataset overview" link, NA until the dataset has an `overview_url`),
  update status, metadata grid (period, coverage, resolution, frequency, CDR status, Curator, DOI), a
  "Data archive(s)" table (Archive / About), Notes, then a "Data access
  endpoints" table (name + link). No email field (removed in session 13).
  Blank fields and fields holding "NA" both show "NA", never as links
  (`hasValue()` in `shared.js`).
- Dataset overview pages (`overview.html?id=<id>`, session 13) for 11
  datasets: ASOS, the 4 reviewed ones and the 6 from session 18; see `notes/dataset-overview-pages-howto.md`.
- Filters are derived from the data text (no category field exists):
  data source (Merged / Reanalysis / Satellite / Gauge-based / NA; NA =
  no `precipitation_basis`) and coverage
  (CONUS / North America / Global land / Quasi-global / Global, plus the
  six regions, set by `coverage_group`).
- Search matches all words across every text field and the endpoint names/URLs.
- Filters are multi-select (click to add/remove; "All datasets" clears the
  group). Within a group options are OR'd; the two groups are AND'd.
- Look (colors updated 2026-12-01): #3B6F97 blue
  dashboard panel (max 1200px wide) on a #F2F9FD page, #CDDFE9
  cards with a 4px #235C70 rule, #B1D5E9 hover/open header, #3F5866 card
  label text, near-white header/footer text, white open panel, bright
  data-source tags with #434343 text. All text passes WCAG AA; details in
  `notes/dashboard-design-notes.md`.
- Search, filters and open cards are stored in the URL
  (`?q=&category=a,b&coverage=&open=<dataset id>,<dataset id>`; since
  session 5 `open` and the `#dataset-<id>` jump use dataset ids, not card
  numbers),
  which every other page uses to restore the dashboard on "Back to dashboard".

- Archive pages (session 3): in each dataset panel's "Data archive(s)"
  table, the Archive column links each name to the archive's website
  (`archive_links.json`; only NOAA NCEI filled in, blanks show as `#`
  links) and the About column has "About archive" when the archive has a
  page (NOAA NCEI, 12 datasets), else NA. That link carries the search,
  filters and only that card as `open`. The NCEI page (`archive.html?id=noaa-ncei`) shows, under the
  report title: the R* query box, "**Question:**" and a "Searched on" list,
  then the threat-assessment report; at the bottom a "Datasets in this
  archive" list whose links open and scroll to that card on the dashboard.
  "← Back to dashboard" restores the search, filters and open cards. Two
  or more pages per archive show as tabs (tested). Content indented 40px.
- `app/` is self-contained; the only outside resource is Google Fonts (IBM
  Plex), which the user chose to keep.
- "R* metadata" row (session 6) under the coverage filters: one link per
  `archives.json` entry — NOAA NCEI, NCAR GDEX, NOAA PSL, ORNL DAAC,
  PRISM Climate Group, UCSB CHC, NOAA CPC (archives), NOAA Satellites, NASA
  Satellites, NOAA Rain Gauges (instruments, "— about this instrument").
  Links carry the full dashboard state (every open card).
- Instrument pages: same layout as the NCEI page, header label
  "Instrument", subtitle the agency's full name, R* query box with the
  user's A4 text ("[Dependent infrastructure resilience]" / "Observation
  network or sensor platform at risk" / description), question and
  "Searched on", then the report. No dataset list (no dataset field names
  an instrument). The NASA report's "earlier NOAA run" link opens the
  NOAA Satellites page.
- Git: everything through `c39ee9d` is on `main` and pushed
  (2026-12-01). Check `git log --oneline origin/main..develop` to see
  what isn't published.

## Open questions for the user

- Should categories come from new JSON fields (e.g. `data_source`,
  `coverage_group`) instead of text rules? Easy now that the data is JSON.
- Which filter groups matter most (also: temporal frequency, archive, CDR status)?
- Header wording (title, "GLOBAL & REGIONAL COLLECTION").

## Working preferences (see also CLAUDE.md)

- Git: work and commit on `develop`. To publish, merge `develop` into `main`
  and push (`git switch main && git merge --ff-only develop && git push
  origin main develop && git switch develop`). The user has done the merge and
  push themselves so far; ask before pushing. To update the workshop repo
  too: `git push nyce main` (only `main`; see "Two GitHub repos").
- `trash` works only as a command on its own with absolute paths (see
  the global CLAUDE.md; worked in session 14).
- In session 2, `git merge` and `git rm` from Claude's Bash were denied.
  Give the user the command instead, and use `mv`/`trash` plus `git add -A`
  to untrack files. The user also commits on `main` directly at times (e.g.
  data edits), so check `git log develop..main` at the start of a session
  and have the user fast-forward `develop` if it's behind.
- When the user pastes CSS values, apply them as variables at the top of
  `app/styles.css`, and adjust text colors if needed to pass WCAG AA (the
  user has said that's fine).
- Put everything the user views in `app/`; they open it in their own browser
  (no artifacts). After each big change, give them the server command from
  CLAUDE.md ("Viewing the dashboard").
- Skills: `my:frontend-ui-engineering` for UI/accessibility work and
  `my:playwright-expert` for Playwright. playwright-expert had
  `disable-model-invocation: true`; the user removed it on 2026-11-17, so it
  should show up from session 2 on. Claude can't edit `~/.my-claude-plugins`
  (permission settings), so give the user commands for changes there.
- Playwright isn't set up in this project yet. When it is: Firefox + WebKit
  only, npm runs in the user's Terminal (see global CLAUDE.md).

## Session log

- Session 18 (2026-12-04), part 4: the user's merge and publish commands
  worked (they said so). Brought over the NOAA PSL, ORNL DAAC, PRISM,
  UCSB CHC and NOAA CPC archive pages (see "NCAR GDEX and other archive
  pages"). Checked in the browser: all 5 pages and their 8 tabs
  (question, Searched on, report), dataset lists, the CPC → PSL and
  CHC → overview links, panel "About archive" links, the R* row, no
  console errors.
- Session 18 (2026-12-04), part 3: resolved the `dataset-choices` merge
  conflict (`20586f1`) and brought over the NCAR GDEX archive page (see
  "NCAR GDEX and other archive pages"). Checked in the browser: both tabs, the link
  from the threats tab to the resilience tab, the 5-dataset list, back link
  with search and open card, NARR's "About archive" link, the R* metadata
  row, no console errors.
- Session 18 (2026-12-04), part 2: imported the scoring project's
  metadata for those six datasets and the updated ASOS file (see "Six
  scoring datasets imported"). Checked in the browser: all 7 overview
  pages load with every section and no "null"/errors; 70 cards; CHIRPS's
  new tags and the filter counts; NARR's archive and endpoint tables; no
  console errors.
- Session 18 (2026-12-04): six more datasets start checked on the
  checkbox version (13 in all; see "Start here"), committed on
  `dataset-choices` as `694ae86`. Checked in the browser: a fresh visitor
  gets 13 checked; a visitor who already had the old 7 (with one
  unchecked) gets the six added and the unchecked one stays unchecked; no
  console errors. To publish: `git push origin dataset-choices`, then run
  the Pages workflow on `main` from the Actions tab.

- Session 16 (2026-12-01): new blue colors from the user, with text colors
  adjusted for WCAG AA (`ecee9e2`; details in the design notes). Added the
  temporary checkbox version (see "Start here"). The user chose a separate
  branch and link so other visitors don't see the checkboxes. Checked in
  the browser: clicks, keyboard, choices kept across pages, CSV contents
  with filtered-out datasets, Clear choices, 320px width. Also checked a
  local copy of the combined site: no checkboxes at `/`, 69 at
  `/choices/`, and archive and back links stay in `/choices/`.
  Then the 7 datasets from the scoring project were set to start checked.
  ASOS, the only one without a card, was added to the checkbox version and
  then, at the user's request, to the normal dashboard. Checked in the
  browser on both: card, overview page and no console errors. Also checked:
  filter counts and the back link (normal dashboard), and the 7-row CSV and
  NCEI dataset list (checkbox version).

- Session 15 (2026-11-30): compared the 3 inventory CSVs (62
  rows) with the dashboard: 40 already there, 21 added, and 1 skipped (the
  APHRODITE combined Eurasia summary row; user's choice). CSV 04 is a guide,
  not a dataset list. Added `coverage_group`, six region filters and two
  period-tag fixes. CaPA is Merged / blended (user's rule, used for CaPA
  only; ask about the others). Looked up archives and links on
  official pages (listed in the sources file). The user said to add them, so
  20 entries were updated (19 with links, 30 links in all) and checked in
  the browser. ANUSPLIN was held back. CSV facts weren't changed.
  Found: HOMPRA-Europe is monthly (CSV says daily), E-OBS v34.0e is out,
  IMDAA runs to 2020, and NOAA PSL's South America page says "No Dataset".
  Scripts (in `.work/`, not in git):
  `add_inventory_datasets.py`, `inventory_sources.py` (`--apply` adds the
  links; don't re-run it after hand edits), `check_inventory.py`.
  The 7 open questions are in `notes/inventory-datasets-questions.md`; none
  were answered by the end of the session. The user asked for the docs to be
  updated and the work committed on `develop`.

- Session 14 (2026-11-30): added the 44 missing datasets from
  `my_docs/data_backup_all_datasets/datasets.json` with
  `.work/add_backup_datasets.py` (not in git), then re-sorted. "NA" is
  written only for keys the backup lacks (user's request). Claude's
  choices, not confirmed (the user didn't answer these questions): the 4
  existing entries kept unchanged; the blank `email` key left out; blanks in existing keys left as "".
  IMERG Final Run's `about_url` is "NA" because its temporary page was removed
  in session 13. Added `hasValue()` so "NA" never becomes a link. Checked
  in the browser: 48 cards, filter counts, search plus filter, panels,
  overview page with and without data, NCEI dataset list (11), no "NA"
  links, no console errors. Then, at the user's request, datasets with
  no `precipitation_basis` (CoCoRaHS, CMAP, WorldClim, TerraClimate) got
  an "NA" data-source tag and filter instead of Gauge-based; they sort
  last (cards 045-048). Checked in the browser. Committed on `develop`
  (`d48012d`). Then, at the user's request, removed the "Dataset web
  research" text and links from every panel, the web research link at the
  top of the overview pages, and `about_url` from `datasets.json`. After
  the user said yes, moved the 35 web research files to the Trash
  (`trash` run alone with absolute paths worked): `dataset.html`,
  `dataset.js`, `dataset-search.js`, `data/dataset_pages.json`, 30 `pt*`
  files and `scripts/import_dataset_pages.py`; also removed the styles,
  the `markdown.js` heading ids / plain text exports and the `shared.js`
  path only they used. Kept the two `notes/dataset-about-pages-*.md` as
  history. Checked in the browser: dashboard, all 4 archive/instrument
  pages, all 4 overview pages; old URLs give 404.
  Committed on `develop` (`b8a8204`); the user merged to `main` and pushed.

- Session 13, part 2 (2026-11-21): converted the "## ChatGPT answer"
  sections of `my_docs/about_data/dataset_metadata/markdown/*.md` (GHCN-D,
  GPCP Daily, PERSIANN-CDR, IMERG Late Run) into one JSON file each in
  `my_docs/about_data/dataset_metadata/json/`, schema described in that
  folder's `README.md`. Each file has a `dashboard` block with exactly the
  `datasets.json` keys (card + panel) and fuller sections for a future
  per-dataset overview page; `review_notes` lists conflicts to check
  (GHCN-D DOI is the paper's, not the dataset's; PERSIANN curator Hsu vs
  PI Sorooshian; IMERG Late start date 1998 vs 2000). The user will
  review; nothing merged into `datasets.json` yet.
  Then, at the user's request, contact emails and the `email` field were
  removed everywhere: from the metadata JSON (`dashboard.email`,
  `people.curator.email`), from `app/data/datasets.json`, and the
  "Contact email" row from the panel (`app.js`). Checked in the browser.
  Then the user's review: where ChatGPT and the old values disagree, use
  ChatGPT. User-given values: GHCN-D DOI 10.7289/V5D21VHZ (official NCEI
  citation copied in), resolution "Station points (no fixed grid)"; GPCP
  V3.3 DOI 10.5067/MEASURES/GPCP/DATA307 (GES DISC; NCEI's 10.25921/9b5m-ka77
  kept as `other_dois`), so GPCP's `data_archive` is now "NOAA NCEI; NASA
  GES DISC"; IMERG Late DOI …/3B-HH-L/07 and start January 1998 confirmed.
  The `dashboard` blocks were then copied into `app/data/datasets.json`
  and IMERG Late Run (`imerg-late-run-v07`, Satellite / Global) added;
  "NASA PPS" added (blank) to `archive_links.json`. utm tags removed from
  the GPCP markdown. Checked in the browser: 4 cards, panels, no errors.
  Then more from the user: GPCP V3.2 daily starts June 2000 (DOI
  10.5067/MEASURES/GPCP/DATA305); IMERG Late file formats (HDF5, NetCDF,
  GeoTIFF, PNG, OPeNDAP); PERSIANN-CDR AWS bucket (also added to the
  panel), Azure, NCEI download and THREDDS links, and a "check latest
  date" note in place of the fixed 2026-07-31 date. Each file's
  `source.followups` records where the extra facts came from.
  Then dataset overview pages: `app/overview.html` + `overview.js`, a
  "Dataset overview" link above "Dataset web research" in each panel
  (`overview_url` in `datasets.json`), data copied into
  `app/content/datasets/<id>/overview.json` by the new
  `scripts/import_dataset_overviews.py` (drops `source`, `dashboard`,
  `review_notes`). Checked in the browser for all 4 datasets: sections,
  heading order, phone width (no sideways scroll), back link restores
  search and open card, no console errors. Details in
  `notes/dataset-overview-pages-howto.md`.

- Session 13 (2026-11-21): removed the temporary IMERG page (user's
  request): `app/imerg-overview.html` moved to `.work/removed/` (the
  sandbox can't reach the Trash; delete it from there when you like) and
  its mention dropped from the `aboutHref` comment in `app.js`. Replaced
  `app/data/datasets.json` with the user's 3-dataset subset
  `datasets-subset-workshop_kernel.json` (entries identical to the old
  ones, so IMERG's `about_url` went with the IMERG dataset). Checked in
  the browser: 3 cards, filters, NCEI archive page dataset list, no
  console errors. To go back to more datasets, copy another file from
  `my_docs/about_data/datasets_json/` over `app/data/datasets.json`.

- Session 12 (2026-11-20): GPCP Daily v3.3 part 6 "Satellites" added
  (`dataset.html?id=gpcp-daily-v3-3&part=6`) from
  `.../gpcp-daily/2026-11-20_gpcp-daily-satellites-pt6/`. Its
  `query_questions.txt` "Searched on" lines were rewritten as questions
  (original kept only in the chat's temp folder). Two new bullet labels
  added to the import script's drop list (see the howto). The re-run also
  picked up the user's own wording fixes in GPCP pt2 and PERSIANN pt2
  question files. Checked in the browser: page, tables, part 5 → 6 link,
  search.

- Session 11 (2026-11-20): panel headings "Dataset" and "Notes" now use
  the caps style like the other section headings; "Dataset web research:"
  (NA case) is bold. Added a TEMPORARY IMERG page for a project meeting (remove it only
  when the user says so; see Next steps):
  `app/imerg-overview.html`, hand-written HTML from
  `my_docs/about_data/IMERG_dataset_overview.md`, styled like the dataset
  web research pages (no search, not in `dataset_pages.json`). IMERG's
  `about_url` is `imerg-overview.html?id=imerg-final-run-v07`;
  `aboutHref` in `app.js` now adds dashboard state to any local
  `*.html?` about link. One wording fix: "archive on GES DISC" →
  "archived".

- Session 10 (2026-11-20): added USCRN (id `uscrn-v2`, Gauge-based /
  CONUS, card 006) from the user's pasted table: 4 NCEI FTP endpoints
  (sub-hourly, hourly, daily, monthly; all `primary`), DOI
  10.7289/V5MS3QR9, `data_archive` "NOAA NCEI" (so it links to the NCEI
  archive page; the FTP and "NOAA data distribution services" are
  mentioned in Notes). `precipitation_basis` "Gauge-based" was inferred
  (station network), `formal_cdr` and `email` left blank. 47 datasets now.
  The user checked it and said it looks good; committed on `develop`;
  the user pushes.

- Session 9 (2026-11-20): dataset about pages for GHCN-D (3 parts), GPCP
  Daily v3.3 (5) and PERSIANN-CDR v1r1 Daily (6), from
  `my_docs/.../dataset_answers/about_dataset_queries/`. Format agreed with
  the user (`notes/dataset-about-pages-plan.md`): summary page
  "<short name>: Web research", part pages "<short name>: <topic>",
  question + "Searched on", no R* query box, back links to dashboard and
  summary, previous/next links; parts in `-pt<N>` order. Rewrote the
  user's `query_questions.txt` lines as questions (user said save without
  review). Tool notes removed from the dataset pages and (user's answer to
  the session 6 question) from the archive/instrument pages too; a few
  sentences that discuss evidence quality still name WebFetch/subagent
  (listed in the howto). Commit `9e49fc1`. Then, at the user's request:
  section h2s on the dataset pages 1.5rem; part pages open with a
  "Question" h2 + paragraph and a "Searched on" h3; "Searched on"
  headings 1.1rem on the dataset pages. Then the archive and instrument
  pages got the same Question/Searched on format and sizes ("Question"
  h3 1.5rem + paragraph, "Searched on" h4 1.1rem, under the report's h2).
  Then a search box on the dataset research pages that searches only that
  dataset's parts (`app/dataset-search.js`; heading ids added to
  `markdown.js`); details in `notes/dataset-about-pages-howto.md`.
  The panel link "About dataset" is now "Dataset web research" (NA text
  too), to match the linked page's title. The user merges and pushes.

- Session 8 (2026-11-19): each panel now opens with "Dataset" + full name +
  "About dataset: NA" (becomes a link once a dataset has an `about_url`;
  the user is making dataset pages in another project). "Data archive(s)" is now its own
  table under the metadata grid: "Archive" (name linked to the archive's
  site from `archive_links.json`, blanks = `#`) and "About" ("About
  archive" link to its page, or NA). Panel "About archive" links
  now carry only that card as `open` (search/filters kept); stale open ids
  like `21` are dropped. CoCoRaHS `data_archive` → "NOAA NCEI; Colorado
  Climate Center" (its endpoint name still reads "NOAA / NCEI / Colorado
  Climate Center"). Commit `43f901f`; the user merged to `main` and
  pushed it.

- Session 7 (2026-11-18): the user renamed every dataset in
  `datasets.json` (e.g. "ERA5 — global" → "ERA5: fifth generation ECMWF
  reanalysis…", region prefixes dropped), plus "JRA-55: Japanese 55-year
  Reanalysis" done by Claude. Added GHCN-D from
  `my_docs/about_data/ghcn_dataset.json` (id `ghcn-d`, the source had a
  blank id; Gauge-based / Global land, card 011) and re-sorted; the
  renames moved Livneh up in the CONUS group and PERSIANN-CDR/TRMM down in
  the Satellite group. The blank-field label "Not stated" → "NA" in
  `app.js` (the user asked for it "in the JSON", but the text only lived
  in the code; offered to write "NA" into the JSON, which would need the
  category rule changed — no answer). The user merged and pushed
  through `f369813`.

- Session 6 (2026-11-18): added the "R* metadata" row with the NCEI link
  (`a814f56` also holds the next item), then the NOAA Satellites and NASA
  Satellites instrument pages from the A4 R* query (`a814f56`), then NOAA
  Rain Gauges (`16943a7`). User's decisions: no dataset list on
  instrument pages; query box uses their given text, not the whole A4
  query file; remove research-file references and relink the NASA → NOAA
  run link; one flat row of links. Left in the reports: "(read via
  WebFetch)" and "(subagent report)" notes (offered to remove; no answer).
  The user merged and pushed through `16943a7`.

- Session 5 (2026-11-18): merged the user's
  `my_docs/about_data/master_climate_inventory_subset.json` into
  `datasets.json` (details in `notes/dashboard-design-notes.md`): 9 matched
  datasets gained curator/doi/notes, 4 new datasets added, `email` key added
  but left blank (public site). User's corrections: DS-136 (GPCP) note now
  says "Global Precipitation Climatology Project"; DS-234 ("GPCC") dropped
  as a duplicate; "50°S-50°N land" removed from the CHIRPS notes (v3 covers
  60°S–60°N). Panel shows Curator, Contact email, DOI and Notes.
  Then sorted `datasets.json` by data-source tag, coverage tag, then name
  (`.work/sort_datasets.py`); archive-page links still open the right
  cards (they number from the JSON order). Then switched URLs from card
  numbers to dataset ids (`?open=chirps-v3,era5-global`,
  `#dataset-chirps-v3`) in app.js and archive.js, so links survive
  re-sorting; "Dataset 001" on the card is now only a display number.
  Tested open/reload/archive-link round trip in the browser. The browser
  pane kept a stale archive.js until a forced reload — remind the user to
  hard-reload (Cmd+Shift+R) after JS changes.
  Then CoCoRaHS, CMAP, WorldClim and TerraClimate period of record
  "-ongoing" → "-present" (user's request) so their tags read
  "<year>–present"; the period tag also treats "ongoing" as present.
  Commits `a733458`, `7e65c64`; the user merged to `main` and pushed.

- Session 4 (2026-11-17): new colors from the user — page #D5E3EF (tried
  #C3DFF0 first), cards #E4EBF0, hover/open header #CAD8E3; card label
  text darkened #4A6575 → #46606F to keep 4.5:1 on the new hover color.
  The user published sessions 3 and 4 to GitHub Pages. Note: the page color
  only shows on windows wider than 1200px (the navy panel fills narrower
  ones); offered to add a light-blue margin around the panel, no answer yet.
  The checkout was on `main` mid-session (the user switches to merge);
  check the branch before committing.

- Session 3 (2026-11-17): archive pages. Added `archive.html` for NOAA
  NCEI with the user's threat-assessment research (copied in by
  `scripts/import_archive_page.py`, "Saved in" paragraph and the two
  research-file bullets in Gaps removed), linked from the 8 NCEI dataset
  panels; tabs ready for more pages; data fetches no longer cached.
  Then: 40px left indent on the archive page, and its dataset links jump
  to that card on the dashboard (open, scrolled to the top). Then the
  research question and "Searched on" subquestions from
  `research-record.json` under the page title (import script `--record`),
  with the R* query statement (`rstar_query.md`, `--query`) above them;
  its "R* Query" heading is an 18px h3 like the others (h2 24px, body 15px).
  Checked `app/` is self-contained (fonts from Google Fonts kept).

- Session 2 (2026-11-17): restyled to `new_dashboard_layout_2026-11-17-6.46am.png`
  — pale page, whole dashboard on a navy (#1F3244) panel, search on navy, and
  filters + dataset index in one white panel (see "Layout and colors" in
  `notes/dashboard-design-notes.md`). Then the user's own card colors
  (#90A8BE page, #E3E8EC cards, #DAE4EC hover/open) and bright tag colors;
  multi-select filters; GitHub Pages workflow — site is live. Renamed
  `docs/` → `my_docs/` (untracked; old commits keep the files, user is fine
  with that). Switched the data from CSV to `app/data/datasets.json` and
  added a "Data access endpoints" table to each panel, using the links in
  `my_docs/about_data/Data archives by dataset.md`; all merged to `main`,
  pushed and live. The user once saw a stale stylesheet: after CSS/JS
  changes, remind them to hard-reload (Cmd+Shift+R).
- Session 1 (2026-11-17): built the first dashboard from the design files and
  the CSV; moved the data into `app/data/`; decided on plain HTML now with
  GitHub Pages later; added the skills and viewing sections to CLAUDE.md;
  first commits on `develop`.

## Next steps

0. **First:** read the user's replies in
   `notes/inventory-datasets-questions.md`. Make only the changes they
   answered, following "Current state & next step" in
   `notes/inventory-datasets-plan.md`. Then check them and commit.
1. Fill in the missing `precipitation_basis` values (from the user):
   CMAP, WorldClim, TerraClimate and CoCoRaHS are tagged "NA" until
   their `precipitation_basis` is filled in; then re-sort.
2. **The user checks the overview pages and metadata.** Open items in
   each master file's `review_notes`:
   - ASOS: the card's curator line names Kenneth Boutin from 2024
     documents, and the research has low confidence that this is still
     current (an undated LinkedIn snippet names someone else). Check it.
     The other ASOS notes explain which sources and links were used.
   - IMERG Late Run: no units given.
   - PERSIANN-CDR: bias adjustment said to use GPCP v2.2 (may be out of
     date; check the User Guide); two NCEI download links
     (`data.ncei.noaa.gov/cdr/persiann/files/` in the panel and
     `www.ncei.noaa.gov/data/precipitation-persiann/access/`): check which
     works.
   After editing a master file: `python3 scripts/import_dataset_overviews.py`.
3. Fill the NASA GES DISC and NASA PPS links (and the other blanks,
   including the 8 archive names added in session 15) in
   `app/data/archive_links.json`.
4. Possible: decide whether the panel should show more of the new metadata.
5. Most of the 44 datasets added in session 14 and all 21 added in session 15
   have no overview page (session 18 added six of them; see "Six scoring
   datasets imported"); each needs a master
   metadata JSON file to get an overview page (see the howto). To add a
   dataset: append its object to `datasets.json` with a unique `id`
   (lowercase letters, digits, hyphens), run `python3
   .work/sort_datasets.py`, and add any new archive name to
   `archive_links.json`. Set `coverage_group` for a regional dataset (see
   the design notes, which also cover blank values).
6. GPCP's overview still says "Our own web research (GPCP part 6)" in
   its instruments note. That page is gone; the text comes from the
   user's master file, so ask before rewording it.
7. Older open items (from the full list, shown again since session 14):
   USCRN's inferred "Gauge-based" and blank `formal_cdr`; blanks in
   TerraClimate, WorldClim, CMAP, CoCoRaHS. (The nClimGrid-Daily curator
   is blank in the backup, so the old question about it is closed.)
8. If instruments should list datasets, add an `instruments` field to
   `datasets.json` and show the list on the instrument pages.
9. Ask whether the user wants a light-blue margin around the blue panel
   so the #F2F9FD page color shows on laptop-width windows.
10. Get answers to the open questions above and adjust filters / card
    content.
11. Set up Playwright (Firefox/WebKit) to check pages and accessibility.
12. Archive pages: add more as research comes in (import script +
    `archives.json`); decide which other `research-record.json` fields to
    use.
13. Consider showing endpoint `role` (e.g. a "Mirror" label) in the panel.

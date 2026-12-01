# Questions about the new inventory datasets

_Created 2026-11-30. Write your answer under each question, in place of
`<reply>` or after it. Any question still showing only `<reply>` counts as
unanswered, and nothing changes for it. When you're ready, ask Claude to read
this file and make the changes._

More detail is in `notes/inventory-datasets-sources.md`. The "check" numbers
below match the numbered list there.

## 1. HOMPRA-Europe: change the frequency from daily to monthly?

- **On the card now (from your CSV):** Daily
- **What I found:** the DWD page says monthly totals, January 1951 to
  December 2015. The period and grid sizes match your CSV.
- **Suggested:** change it to "Monthly". (Check 1)
- **Source:** https://opendata.dwd.de/climate_environment/GPCC/html/gpcc_hompra_europe_v2_doi_download.html

<reply>

## 2. ANUSPLIN (Canada): which product should the card describe?

Several products share this name. The card has general CSV text, such as
"Varies by release", and no archive or link until you choose.

- **ANUSPLIN-AdjP (suggested):** adjusted precipitation from Environment and
  Climate Change Canada. Daily from 1900, pentad (5-day) from 1950 and
  monthly from 1872, on a 0.0833° (~10 km) grid over Canada. It's the only
  one I found with an official download record.
- **NRCANmet:** from Natural Resources Canada (NRCan), about 10 km. The two
  guides I read, both from outside NRCan, give different periods: 1950-2020
  and 1950-2017. One also lists a ~2 km grid. Access is mostly by
  contacting NRCan.
- **Keep it general:** leave the card text as it is. If so, say whether you
  want a link and which one.

If you choose AdjP, I'd add its archive, curator and link, and change the
name, period, resolution, frequency and update status to match. If you choose
NRCANmet, please also say which period to use. (Check 2)

- **AdjP source:** https://open.canada.ca/data/en/dataset/779ea77a-0ad1-42f2-853e-833e1cbb9a13

<reply>

## 3. E-OBS: update from v33.0e to v34.0e?

- **On the card now (from your CSV):** v33.0e, 1 Jan 1950 to 31 Dec 2025,
  continuing
- **What I found:** v34.0e came out in October 2026 and covers 1 Jan 1950 to
  30 Jun 2026.
- **Suggested:** update the version in the name, and the version and end
  date in the period. The dataset's `id` would stay the same so links to the
  card keep working. (Check 3)
- **Source:** https://surfobs.climate.copernicus.eu/dataaccess/access_eobs.php

<reply>

## 4. IMDAA: change the period to 1979-2020?

- **On the card now (from your CSV):** 1979-2018. The update status says
  "Static 40-year release; not a near-real-time continuation product."
- **What I found:** the NCMRWF data portal says 1979-2020.
- **Suggested:** change the period to "1979-2020", and "Static 40-year
  release" to "Static release", since the longer period is more than 40
  years. (Check 4)
- **Source:** https://rds.ncmrwf.gov.in/about

<reply>

## 5. South America daily precipitation: do you have a data link, and what period should the card show?

- **On the card now:** your CSV's period, "1940-near present". It also has
  the archive (NOAA PSL), the authors and a reference to the 2005 paper, but
  no data link.
- **What I found:** NOAA PSL's dataset page says "No Dataset". The dataset
  isn't in PSL's main list, and the data folder denies access. The 2005 paper
  covers 1940-2003. I couldn't confirm "near present": it appeared only in a
  search result for a PSL table that now gives a 404 error.
- **Please answer:** (a) a data link, or "no link"; and (b) keep "1940-near
  present", or the period to use instead. If you don't have a link, also say
  whether to keep the card.
- **Suggested:** if you have no link, keep the card without one, and leave
  the period as it is until you can confirm it. (Check 5)
- **Page that says "No Dataset":** https://psl.noaa.gov/data/gridded/data.south_america_precip.html

<reply>

## 6. Should "gauges + another input = Merged / blended" apply beyond CaPA?

You gave this rule when we discussed CaPA, so I used it only for CaPA. Some
other datasets also use gauges with another input but are tagged Satellite:

- **New:** ARC2 (satellite infrared + gauges) and TAMSAT (satellite infrared,
  calibrated to gauges)
- **Among the original 48:** CHIRPS and both GPCP datasets, for example.
  Others, such as PERSIANN-CDR, CMORPH and IMERG Final, use gauges to adjust
  or calibrate the satellite data.

Options:

- **A. CaPA only:** no changes.
- **B. New datasets too:** also change ARC2. Please say whether TAMSAT
  should change, since it uses gauges for calibration.
- **C. All datasets:** I'd list every dataset that might change for you to
  approve first, because this would change some of the original 48. Please
  say whether using gauges only to adjust or calibrate counts.

**Suggested:** A for now, so similar satellite datasets keep the same tag. If
you want the wider rule, choose C rather than B for the same reason.

<reply>

## 7. AGCD (Australia): what does the Bureau of Meteorology page say?

The Bureau's site blocked automated requests, so I couldn't check these CSV
details there:

- **Period:** 1900-present
- **Update status:** ongoing, with annual updates for archive products
- **Resolution:** 0.05° (~5 km)

The card's link and DOI go to a fixed copy at NCI Australia (AGCD v1.0.1). It
includes daily rainfall but ends on 31 Dec 2022. NCI lists its update
frequency as "As needed". The card's notes already say it covers 1900-2022.

Please check the Bureau's page. Are the three details right, or what should
change? If you know of a better link for current data, please add it.
(Check 7)

- **Bureau page:** https://www.bom.gov.au/climate/averages/climatology/gridded-data-info/gridded_datasets_summary.shtml
- **Link on the card:** https://doi.org/10.25914/hjqj-0x55

<reply>

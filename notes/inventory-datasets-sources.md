# Sources for the 21 inventory datasets

_Looked up 2026-11-30. The user approved adding these values the same day, and
they are on the dashboard, **except ANUSPLIN's, which are held back until the
user chooses a product (check 2)**. South America has no link (check 5). The
CSV facts below haven't been changed; they need the user's answers. This page
is written by `.work/inventory_sources.py`, so edit it there._

"Read" means the page was opened, by the page-reading tool or in the browser.
No data files were downloaded. "NA" means not found on the pages read.

## Please check: CSV facts and open points

1. **HOMPRA-Europe: CSV says Daily; DWD says monthly totals** (Jan 1951 - Dec
   2015). The period and the three grids match. Suggested: change to "Monthly".
2. **ANUSPLIN: choose a product.** Suggested: ANUSPLIN-AdjP, the only one with an
   official download record found: daily from 1900, pentad from 1950, monthly
   from 1872; 0.0833° (~10 km); Canada. NRCANmet (1950-2020 in one guide,
   1950-2017 in another) is mostly available by asking NRCan. Both guides are
   from outside NRCan. If you choose AdjP, the name, period, resolution,
   frequency and update status should be changed to match it.
3. **E-OBS: v34.0e is now the latest** (October 2026; 1950-01-01 to 2026-06-30).
   The CSV's v33.0e facts match the version table. Suggested: update to v34.0e.
4. **IMDAA: CSV says 1979-2018; the NCMRWF portal says 1979-2020.** Suggested:
   change the period to 1979-2020 and reword "Static 40-year release".
5. **South America: no working data link.** PSL's dataset page says "No Dataset",
   its main list doesn't include it, and the data folder denies access. The
   2005 paper covers 1940-2003. "1940-near present" also appears in a search
   result for a PSL table that now gives a 404 error, so it isn't confirmed.
   Do you have a link? Otherwise the card will show no link.
6. **APHRODITE access:** the project says passwords are no longer issued
   automatically. New users must email it. DIAS says downloads are unavailable.
   V1101 dates (1951-2007) match. The V1101 page gives MA's area as in the CSV.
   MA also has V1101EX_R1, V1801_R1 and V1901; the NCAR Climate Data Guide says
   these reach 2015, matching the CSV. No change suggested.
7. **AGCD:** the archived snapshot found ends in 2022 and is updated "as needed".
   The CSV's "present", annual updates and 0.05° weren't checked on an official
   page, because bom.gov.au refused automated requests. A search result
   summarizing a Bureau paper does give 0.05° and 1900-present. Please check
   the Bureau's page yourself.
8. **CARRA2:** pages disagree on when regular updates start (late 2026, by
   January 2027, or from 2027) and on the start of the record (Sep 1985 or
   1986). The CSV wording covers both starts. Its update status says late 2026,
   like the May 2026 news. CARRA1's details match. No change suggested.
9. **CaPA:** inputs confirmed as gauges, radar and a weather model (RDPA also
   uses satellite images), so Merged / blended fits. Grids are 10 km (RDPA)
   and 2.5 km (HRDPA). A re-analysis archive starts in Jan 2002 and the RDPA
   archive in Apr 2011. Suggested: keep "Early 2000s", or use "2002".
10. **ARC2: still updated.** The newest file is dated 2026-11-29 and the first
    1983-01-01. No change suggested.
11. **IMD:** the page says 1901-2024, but its year menu goes to 2025. No change
    suggested, as the CSV says "1901-present".
12. **BARRA2:** update frequency is monthly at NCI but yearly on AWS. No change
    suggested.

## Values

### 1. `canada-anusplin-canadian-gridded-climate-products`

- Archive: Government of Canada Open Government Portal
- Curator: Environment and Climate Change Canada
- DOI: NA
- Link (primary): ANUSPLIN-AdjP dataset record (adjusted precipitation): <https://open.canada.ca/data/en/dataset/779ea77a-0ad1-42f2-853e-833e1cbb9a13>
- Read: the link. **Only right if you choose the AdjP product; held back from `--apply` until you decide (check 2).**

### 2. `canada-capa-canadian-precipitation-analysis`

- Archive: MSC Open Data (ECCC)
- Curator: NA
- DOI: NA
- Link (primary): RDPA (10 km CaPA) data and documentation: <https://eccc-msc.github.io/open-data/msc-data/nwp_rdpa/readme_rdpa_en>
- Link (alternative): RDPA on MSC Datamart, with historical archive links: <https://eccc-msc.github.io/open-data/msc-data/nwp_rdpa/readme_rdpa-datamart_en>
- Link (alternative): HRDPA (2.5 km CaPA) data and documentation: <https://eccc-msc.github.io/open-data/msc-data/nwp_hrdpa/readme_hrdpa_en>
- Read: all three links

### 3. `europe-e-obs-v33-0e`

- Archive: C3S Climate Data Store
- Curator: NA
- DOI: 10.24381/cds.151d3ec6
- Link (primary): E-OBS on the Climate Data Store: <https://cds.climate.copernicus.eu/datasets/insitu-gridded-observations-europe>
- Link (alternative): E-OBS data access (Copernicus surface observations): <https://surfobs.climate.copernicus.eu/dataaccess/access_eobs.php>
- Read: both links

### 4. `europe-gpcc-hompra-europe-v2`

- Archive: DWD/GPCC
- Curator: GPCC, Deutscher Wetterdienst
- DOI: 10.5676/DWD_GPCC/HOMPRA_EU_M_V2_050
- Notes: The DOI is for the 0.5° monthly grid. 1.0°: 10.5676/DWD_GPCC/HOMPRA_EU_M_V2_100; 2.5°: 10.5676/DWD_GPCC/HOMPRA_EU_M_V2_250.
- Link (primary): DWD/GPCC HOMPRA-Europe v2 record and downloads: <https://opendata.dwd.de/climate_environment/GPCC/html/gpcc_hompra_europe_v2_doi_download.html>
- Read: the link

### 5. `asia-aphrodite-monsoon-asia-ma`

- Archive: APHRODITE project, Hirosaki University
- Curator: Akiyo Yatagai (APHRODITE project)
- DOI: NA
- Link (primary): APHRODITE products page (password needed; email the project for access): <http://aphrodite.st.hirosaki-u.ac.jp/products.html>
- Link (alternative): DIAS dataset record (download from DIAS currently unavailable): <https://search.diasjp.net/en/dataset/APHRO_MA>
- Read: both links; home page (access notice)

### 6. `asia-aphrodite-middle-east-me`

- Archive: APHRODITE project, Hirosaki University
- Curator: Akiyo Yatagai (APHRODITE project)
- DOI: NA
- Link (primary): APHRODITE products page (password needed; email the project for access): <http://aphrodite.st.hirosaki-u.ac.jp/products.html>
- Link (alternative): DIAS dataset record (download from DIAS currently unavailable): <https://search.diasjp.net/en/dataset/APHRO_ME>
- Read: both links; home page (access notice)

### 7. `northern-eurasia-aphrodite-russia-ru`

- Archive: APHRODITE project, Hirosaki University
- Curator: Akiyo Yatagai (APHRODITE project)
- DOI: NA
- Link (primary): APHRODITE products page (password needed; email the project for access): <http://aphrodite.st.hirosaki-u.ac.jp/products.html>
- Link (alternative): DIAS dataset record (download from DIAS currently unavailable): <https://search.diasjp.net/en/dataset/APHRO_RU>
- Read: both links; home page (access notice)

### 8. `india-imd-0-25-daily-gridded-rainfall`

- Archive: IMD Pune
- Curator: India Meteorological Department, Climate Prediction Group (Pune)
- DOI: NA
- Link (primary): IMD daily gridded rainfall - NetCDF: <https://imdpune.gov.in/cmpg/Griddata/Rainfall_25_NetCDF.html>
- Link (alternative): IMD daily gridded rainfall - binary: <https://imdpune.gov.in/cmpg/Griddata/Rainfall_25_Bin.html>
- Read: both links

### 9. `africa-tamsat-v3-1`

- Archive: TAMSAT, University of Reading
- Curator: NA
- DOI: NA
- Link (primary): TAMSAT data access: <https://research.reading.ac.uk/tamsat/data-access/>
- Link (alternative): TAMSAT rainfall file download: <https://data.tamsat.org.uk/data-download/rainfall/>
- Read: both links (the first redirects to ourresearch.reading.ac.uk). DOI 10.17864/1947.112 was left out: it is for v3.0

### 10. `africa-arc2`

- Archive: NOAA CPC
- Curator: NA
- DOI: NA
- Link (primary): NOAA CPC ARC2 data directory: <https://ftp.cpc.ncep.noaa.gov/fews/fewsdata/africa/arc2/>
- Link (alternative): ARC2 daily binary files: <https://ftp.cpc.ncep.noaa.gov/fews/fewsdata/africa/arc2/bin/>
- Read: both links and the readme

### 11. `australia-bureau-of-meteorology-daily-rainfall-grids-agcd-lineage`

- Archive: NCI Australia
- Curator: Australian Bureau of Meteorology
- DOI: 10.25914/hjqj-0x55
- Notes: The DOI is for the AGCD v1.0.1 snapshot (1900-2022), which includes daily rainfall. AGCD v2.0.0 (10.25914/6009600786063) is monthly rainfall only.
- Link (primary): NCI AGCD v1.0.1 dataset record (DOI): <https://doi.org/10.25914/hjqj-0x55>
- Read: both DOI records in the browser. bom.gov.au refused automated requests, so it wasn't read

### 12. `south-america-noaa-psl-south-america-daily-gridded-precipitation`

- Archive: NOAA PSL
- Curator: Brant Liebmann and Dave Allured
- DOI: NA
- Notes: Described in Liebmann and Allured (2005), doi:10.1175/BAMS-86-11-1567.
- Link: none found
- Read: paper PDF on psl.noaa.gov. **No working data link found (check 5).**

### 13. `cerra-europe`

- Archive: C3S Climate Data Store
- Curator: Swedish Meteorological and Hydrological Institute (SMHI)
- DOI: 10.24381/cds.622a565a
- Link (primary): CERRA single levels (includes precipitation): <https://cds.climate.copernicus.eu/datasets/reanalysis-cerra-single-levels>
- Read: the link; C3S CERRA page (producer)

### 14. `cerra-land-europe`

- Archive: C3S Climate Data Store
- Curator: Météo-France
- DOI: 10.24381/cds.a7f3cd0b
- Link (primary): CERRA-Land: <https://cds.climate.copernicus.eu/datasets/reanalysis-cerra-land>
- Read: the link; C3S CERRA page (producer)

### 15. `uerra-mescan-surfex-europe-legacy`

- Archive: C3S Climate Data Store
- Curator: NA
- DOI: 10.24381/cds.32b04ec5
- Link (primary): UERRA single levels (includes precipitation): <https://cds.climate.copernicus.eu/datasets/reanalysis-uerra-europe-single-levels>
- Read: the link

### 16. `cosmo-rea6-europe-legacy`

- Archive: DWD
- Curator: NA
- DOI: NA
- Link (primary): DWD open data: COSMO-REA6: <https://opendata.dwd.de/climate_environment/REA/COSMO_REA6/>
- Link (alternative): COSMO-REA6 information (University of Bonn site): <https://reanalysis.meteo.uni-bonn.de/?COSMO-REA6>
- Read: both links; TOT_PRECIP folders exist for hourly, daily and monthly

### 17. `carra1-european-arctic`

- Archive: C3S Climate Data Store
- Curator: NA
- DOI: 10.24381/cds.713858f6
- Link (primary): CARRA single levels (includes precipitation): <https://cds.climate.copernicus.eu/datasets/reanalysis-carra-single-levels>
- Read: the link; C3S Arctic service page

### 18. `carra2-pan-arctic`

- Archive: C3S Climate Data Store
- Curator: NA
- DOI: 10.24381/f5effe24
- Link (primary): CARRA2 pan-Arctic sub-daily data: <https://cds.climate.copernicus.eu/datasets/reanalysis-pan-carra>
- Read: the link; C3S Arctic service page and 27 May 2026 news

### 19. `asrv2-arctic-legacy`

- Archive: NCAR GDEX
- Curator: NA
- DOI: 10.5065/D6X9291B
- Link (primary): NSF NCAR GDEX dataset d631001: <https://gdex.ucar.edu/datasets/d631001/>
- Read: the link, in the browser (lists precipitation amount)

### 20. `barra2-australasia`

- Archive: NCI Australia
- Curator: Australian Bureau of Meteorology
- DOI: 10.25914/1x6g-2v48
- Link (primary): NCI BARRA2 dataset record (DOI): <https://doi.org/10.25914/1x6g-2v48>
- Link (alternative): BARRA2 - AWS Open Data Registry: <https://registry.opendata.aws/australian-bureau-of-meteorology-barra-2/>
- Read: both links (the DOI in the browser)

### 21. `imdaa-indian-monsoon-region`

- Archive: NCMRWF
- Curator: National Centre for Medium Range Weather Forecasting (NCMRWF)
- DOI: NA
- Link (primary): NCMRWF reanalysis data portal: <https://rds.ncmrwf.gov.in/>
- Read: home and About pages, in the browser; precipitation variable not checked

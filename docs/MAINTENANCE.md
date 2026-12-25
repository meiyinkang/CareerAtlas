# CareerAtlas 0.10.0
Static site by MeiYin Kang. Publish only dist or the Pages ZIP. No build service, account database, package installation, API key, third-party script or analytics is needed at runtime.

## Deploy
Use the Git integration settings in docs/PUBLISHING.md. Direct Upload is an alternative for separate standalone deployments. Keep transformations that rewrite JS, CSS or HTML disabled. Check https://developers.cloudflare.com/pages/get-started/direct-upload/ and https://developers.cloudflare.com/pages/configuration/headers/. On a different host configure equivalent HTTP response headers. A meta policy cannot enforce frame restrictions. Do not copy the repository, QA fixtures, previous versions or input snapshots to the web root.

## Maintain
From the unpacked source folder run these commands with Python 3 and Node.js. Do not pass -O to Python. Rebuild whenever the data, JavaScript or CSS changes. The build rewrites the integrity attributes and content version identifiers.

    python3 build.py
    python3 qa/verify.py
    python3 qa/serve.py --verify
    python3 qa/serve.py

Open http://127.0.0.1:8080/ for the local policy simulation. For the browser QA harness, stop the local server, start python3 qa/serve.py --test and open /check.html on the same origin. This test server omits HTTP headers so the local iframe can load. The app still has its HTML content security policy. The harness is excluded from dist. Run python3 qa/verify.py https://your-public-host.example after publication to compare exact bytes and headers against this release on a host you control. The check expects anonymous access, no redirects and an unchanged build.

## Sources
docs/REVIEW.md, DATA.md and dist/credits.txt describe the data. The normalized input snapshots are sufficient for rebuilding. Optional evidence scripts are for maintainers refreshing original source snapshots and need openpyxl. Run from an ignored raw/ folder directly inside the repository, pointing the scripts that take a destination at the absolute inputs folder. German figures in inputs/national.json are manually curated from the linked official occupation groups. Review the matching logic, licensing and reliability flags for each new vintage.

- bls, ms and robots are the BLS HTML table, Microsoft ai_applicability_scores.csv and Anthropic robot_exposure_occupations.csv listed in the credits.
- ilo.txt comes from pdftotext -layout on the ILO paper. Check any PDF extraction differences against the original appendix.
- e28 and lfsa_egai2d come from the Eurostat statistics API at https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ with earn_ses22_28?lang=en and lfsa_egai2d?lang=en respectively.
- 2022.zip and 2025.zip are oesm22nat.zip and oesm25nat.zip from https://www.bls.gov/oes/special-requests/ .
- Task%20Statements.xlsx and Related%20Occupations.xlsx are O*NET 31.1 Excel files from https://www.onetcenter.org/dl_files/database/db_31_1_excel/ . Percent sequences are literal local filename characters.
- Essential.xlsx, Transferable.xlsx and Task%20Statements.xlsx from O*NET 31.1 Essential Skills, Transferable Skills and Task Statements. See https://www.onetcenter.org/database.html
- full_labelset.tsv from https://github.com/openai/GPTs-are-GPTs/tree/main/data
- esco and occupationSkillRelations_en are the English occupation and relation CSVs. The relations snapshot came from https://github.com/karam-hatem22/esco-dataset . Verify the columns against the extraction script before a refresh.

## Market regression tests
In an isolated development copy after building, run python3 qa/preview.py and python3 -m http.server 8080 --bind 127.0.0.1 --directory dist. Open /market.html, /check.html and /mobile-test.html. The first page may take several seconds. Inspect the results at the top. Stop the server, run python3 qa/preview.py --clean and rerun qa/verify.py before packaging. The release verifier rejects extra files. Use the policy server separately because iframe tests deliberately require embedding.

The optional LinkedIn graphic generator uses Node, ImageMagick 7 and the Inter font paths in qa/graphic.mjs. Run node qa/graphic.mjs output.png. See docs/REVIEW.md for the US relative thresholds.

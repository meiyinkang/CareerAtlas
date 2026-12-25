# What you can and cannot infer

The December 2026 snapshot mixes reference years. [Coverage](COVERAGE.md) counts actual fields, groups and mappings. [Data credits](dist/credits.txt) list publishers and modifications. A blank is missing evidence, never zero employment or zero pay.

## United States

779 SOC occupations have BLS 2025 median annual pay and projected percentage change in employment over 2025–35. The middle half of pay comes from occupational percentiles. Separate May 2022 and 2025 wage and salary employment estimates are available for 726 matches after a relative standard error threshold of 10% at both ends. Method changes and sampling can affect differences. These are aggregate estimates, not the same people followed over time.

We rank Microsoft's AI applicability scores by the fraction of these occupations scoring strictly lower. Under 25% is low, from 25% to under 75% moderate, otherwise high. Ties stay together. The labels are ours. Copilot conversations capture a particular user base, time and tool. They do not measure all AI use or predict dismissal. A separate ILO comparison requires a suitable international match.

## European Union

427 ISCO groups use the same six ILO exposure bands in every country. They describe tasks generative AI could assist with. Do not equate these bands with the US ranking. Each employment change covers a two-digit field of workers aged 15–74 from 2022 to 2025. The Eurostat filter needs usable observations across all four years. Spain carries a definition caveat. No fields passed in Bulgaria, Denmark or France. This is a coverage gap, not evidence that employment was flat.

The fallback pay measure is the gross annual mean for a one-digit occupational group in Eurostat's 2022 earnings survey. Eight or nine broad groups serve hundreds of roles. National matches are additional references.

| Market | Matched categories | Distinct pay codes | What is measured |
|---|---:|---:|---|
| Spain | 366 | 14 | INE 2024 annual group mean, approximate mappings |
| Finland | 358 | 358 | Preliminary 2025 full-time monthly median × 12 |
| Czechia | 228 | 228 | ISPV 2025 wage sector monthly median × 12 |
| Sweden | 168 | 168 | 2025 monthly median × 12, including related roles |
| Germany | 5 | 5 | Selected 2025 full-time medians × 12, manually matched |

Local currency values ignore taxes and purchasing power. Annualizing may miss bonuses or extra pay periods. A country match does not establish city, seniority or specialization. A senior SOC analyst may see the wider network and database group. The German number does not isolate a senior SOC salary.

## Editorial choices

Cybersecurity, AI, software, data and IT get more search aliases and examples because of the author's background. The task planner reuses US task examples, including for matched EU jobs. Its 2023 human ratings predate current tools. Hours entered describe time spent on potentially affected tasks. Actual time saved is unknown. Suggested moves depend on mapped skills and do not assess credentials.

## Reproducibility

build.py combines normalized snapshots with the application. It does not retrieve the underlying publications. evidence/ contains partial refresh and audit scripts. The original source tables, manual judgments and every extraction step are not bundled. For a change, record the exact upstream table, release, grouping, filters, unit, rights and before/after coverage. Recheck examples in the post if projections or scores change.

# CareerAtlas 0.10.0 | Public-facing review
24 December 2026

**Decision** — Suitable for private portfolio review and staging. Check the real public host before a wide launch. The data snapshots are unchanged from v9. This revision changes how the evidence is selected, explained and shared.

## What a visitor could misunderstand

| Finding | Resolution |
|---|---|
| A US visitor could see European salary links and unrelated research. | Each market now has its own pay directory, methods, chart labels and career guidance. The footer retains global credits. US visitors can expand a separate international study comparison. The EU task planner labels its US reference. |
| The main US chart omitted 559 of 779 roles without a single international match. Its ratings differed from the research view. | All 779 are plotted against the Microsoft applicability measure. Low means fewer than 25% of listed jobs score lower. High means at least 75% score lower. The rest are moderate. Ties stay together. These are CareerAtlas labels. |
| Different time periods looked like equivalent forecasts. | US BLS projections cover 2025–35. Historical US survey changes and European field changes cover 2022–25. The latter describe the wider field. |
| An AI score could look like personal job loss odds. | AI and employment are separate. The EU uses six ILO exposure bands. A similar label in the US measures a different concept. Neither estimates personal layoff probability. |
| A search could silently select the wrong job or keep a previous comparison. | Ambiguous searches show choices. Added common names and checked senior SOC analyst, AI engineer and CISO mappings. Occupation groups still include multiple levels and specialties. |
| A national lookup could open on the wrong country or leave an old chart label in place. | Country, sources, research chart, pay and share links follow the selector. Restored the European pay comparison. |
| A shareable summary could lose the context around a salary or rating. | Revised cards, suggested text and US graphic. Private hours require explicit opt-in. |

## Evidence limits
US annual pay is a 2025 occupation median. The EU fallback is a broad 2022 Eurostat gross mean where available. National matches cover Spain (366), Finland (358), Czechia (228), Sweden (168) and Germany (5) out of 427 categories. These counts include shared pay groups. Spain uses group means. Other national amounts annualize monthly medians by multiplying by 12. See DATA.md for scope and dist/credits.txt for attribution. The EU chart spreads points horizontally within each category for readability. Positions inside a category carry no extra meaning.

## Checks performed
The browser harness passed 6,250 assertions across 779 US profiles, 427 EU profiles, both sets of source panels, searches and salary mappings for the EU aggregate and 27 countries. These are consistency checks against the included snapshots. They cannot establish that every occupational mapping is correct. The seven export checks covered PNG decoding at two sizes, offline report contents, consent and stale results. A 375 px preview and a German-to-US cybersecurity journey were inspected. The release verifier checked allowed files, integrity and source filters. Local header simulation passed on eleven paths.

## Before broad distribution
Run the included HTTPS verifier against the final public domain. Confirm signed-out deep links, social previews and reopening saved files on an actual phone and desktop. Spot-check the occupation groups used in any public post against the original tables. This review did not independently recertify every source figure, test every device, perform an external penetration test or verify production CDN behavior.

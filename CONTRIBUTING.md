# Improve one occupation

Start small. No coding is needed to open an issue. Please use public aggregate evidence only. Keep personal details, salaries tied to individuals and employer records out of the repository.

1. Find your country and job. Include the displayed occupation, title you searched, year and what you expected.
2. Link the original public table or professional reference. For statistics include a release date, unit, population, relevant code and reuse terms. Mark a personal observation as such.
3. Explain whether it is an exact match, a related occupation or a broad group. A missing value is preferable to a misleading match.

## Example of a useful issue

> I searched for a senior SOC analyst in Spain. I saw a salary for a much wider group. Is there a source that separates security analysts from other technical professions?

Include the occupation code if you see one. For this example, the starting point is [Spain’s INE table 28186](https://www.ine.es/jaxiT3/Tabla.htm?t=28186). A better source should state whether it measures base pay or total earnings, which employees it covers and how often the figures are updated.

If you only have a question, [open a feedback issue](https://github.com/meiyinkang/CareerAtlas/issues/new/choose). You do not need to find a replacement dataset first.

## Good first contributions

- Check one job outside tech, especially healthcare, education or trades. Describe one task AI helps with and one requiring human judgment.
- Trace a missing French, Danish or Bulgarian trend to Eurostat quality flags. Keep the existing filter unless a documented alternative is reviewed.
- Propose a public national source with finer pay groups for Spain or additional German occupations.
- Check keyboard navigation and a narrow screen. Include steps, expected behavior and browser version.

## For code changes

Fork, branch and keep one change per pull request. Edit application JS, CSS and HTML in dist/ directly. Edit normalized JSON in inputs/ and include a reproducible extraction note in evidence/ for data changes. Never edit generated JSON by hand. Preserve source-specific attribution and avoid adding new third-party dependencies. Use Python 3.11+ and Node 22+ for verification.

    python3 build.py
    python3 qa/coverage.py
    python3 qa/verify.py
    python3 qa/serve.py --verify

Inspect git diff, including regenerated files. Add a regression test for the original failure. For UI changes run the [browser checks](docs/MAINTENANCE.md) in both markets. Include evidence of any changed labels or units. A maintainer reviews accuracy, privacy, licensing and scope before merging.

Submit original code under MIT and identify the rights for any data separately. Be respectful, challenge evidence and avoid personal attacks. Maintainers may close abusive or privacy-invasive submissions. Report security issues through [the private process](SECURITY.md).
